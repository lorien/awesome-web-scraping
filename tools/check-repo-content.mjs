import { gh, ghAll, collectTargetRepos } from "./lib/gh.mjs"

const owner = process.env.GITHUB_REPOSITORY_OWNER
const name = process.env.GITHUB_REPOSITORY_NAME
const pr = process.env.PR_NUMBER
const apiKey = process.env.LLM_API_KEY
const model = process.env.LLM_MODEL ?? "glm-4.5-flash"
const endpoint =
  process.env.LLM_ENDPOINT ?? "https://api.z.ai/api/paas/v4/chat/completions"
const maxTokensRaw = Number.parseInt(process.env.LLM_MAX_TOKENS ?? "", 10)
const maxTokens = Number.isInteger(maxTokensRaw) && maxTokensRaw > 0 ? maxTokensRaw : 100

const args = process.argv.slice(2)
const dryRun = args.includes("--dry-run")
const reposArg = args.find((a) => a.startsWith("--repos="))
const reposOverride = reposArg ? reposArg.split("=")[1].split(",").filter(Boolean) : null

if (!owner || !name || !pr) {
  if (!reposOverride) {
    console.error("missing env: GITHUB_REPOSITORY_OWNER, GITHUB_REPOSITORY_NAME, PR_NUMBER (or pass --repos=owner/repo,...)")
    process.exit(1)
  }
}

if (!apiKey) {
  console.log("LLM_API_KEY not set; skipping AI-content check")
  process.exit(0)
}

const MARKER = "<!-- repo-content-check -->"
const ACCESS_MARKER = "<!-- repo-content-check-credentials -->"
const ACCESS_NOTE =
  "Note: the automated AI-project check could not run because its API access is not working. A repository maintainer needs to fix it; this pull request is not blocked."
const README_CAP = 4000

async function repoInfo(repo) {
  let meta
  try {
    meta = await gh(`/repos/${repo}`)
  } catch (e) {
    console.log(`skip ${repo}: ${e.message.split("\n")[0]}`)
    return null
  }
  let readme = ""
  try {
    readme = await gh(`/repos/${repo}/readme`, { raw: true })
  } catch {
    readme = ""
  }
  return {
    repo,
    description: meta.description ?? "",
    topics: (meta.topics ?? []).join(", "),
    readme: readme.slice(0, README_CAP),
  }
}

async function classify(info, line) {
  const prompt = `You curate "awesome-web-scraping", an awesome list of web-scraping software. The list rejects projects whose main purpose and audience are AI agents or agentic automation; an optional MCP or LLM feature does not count. A contributor proposed a GitHub repo. Decide whether the project's primary purpose and audience are AI agents or agentic automation, rather than a scraping tool that offers an MCP server or LLM integration as a side feature. Reply with exactly one word: "yes" or "no".

Proposed list entry: ${line || "(none)"}
Repo description: ${info.description || "(none)"}
Repo topics: ${info.topics || "(none)"}
Repo README (first ${README_CAP} chars):
${info.readme || "(none)"}

Answer:`

  const body = {
    model,
    messages: [{ role: "user", content: prompt }],
    temperature: 0,
    max_tokens: maxTokens,
    thinking: { type: "disabled" },
  }
  let res
  for (let attempt = 1; ; attempt++) {
    res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
        "User-Agent": "awesome-web-scraping-check/1.0",
      },
      body: JSON.stringify(body),
    })
    if (res.ok || attempt >= 4) break
    await new Promise((r) => setTimeout(r, 15000 * attempt))
  }
  if (!res.ok) {
    const text = await res.text()
    const error = new Error(`LLM API -> ${res.status}: ${text.slice(0, 300)}`)
    error.access = [401, 402, 403, 429].includes(res.status)
    throw error
  }
  const data = await res.json()
  const answer = (data?.choices?.[0]?.message?.content ?? "")
    .trim()
    .toLowerCase()
  if (/^yes\b/.test(answer)) return true
  if (/^no\b/.test(answer)) return false
  throw new Error(`unexpected answer: ${JSON.stringify(answer.slice(0, 40))}`)
}

async function upsertComment(marked, body, label) {
  if (marked) {
    if (marked.body === body) {
      console.log(`${label} already up to date`)
      return
    }
    await gh(`/repos/${owner}/${name}/issues/comments/${marked.id}`, {
      method: "PATCH",
      body: { body },
    })
    console.log(`updated ${label}`)
    return
  }
  await gh(`/repos/${owner}/${name}/issues/${pr}/comments`, {
    method: "POST",
    body: { body },
  })
  console.log(`posted ${label}`)
}

async function main() {
  let repos = reposOverride
  if (!repos) {
    repos = await collectTargetRepos(owner, name, pr)
  }

  const flagged = []
  let attempted = 0
  let failed = 0
  let accessFailed = 0
  for (const repo of repos) {
    const info = await repoInfo(repo)
    if (!info) continue
    attempted++
    let verdict
    try {
      verdict = await classify(info, "")
    } catch (e) {
      failed++
      if (e.access) accessFailed++
      console.log(`skip ${repo}: ${e.message.split("\n")[0]}`)
      continue
    }
    console.log(`${repo}: ${verdict ? "yes (AI)" : "no"}`)
    if (verdict) flagged.push(info)
  }

  const accessBroken =
    attempted > 0 && failed === attempted && accessFailed === failed

  if (dryRun) {
    if (accessBroken) {
      console.log(
        `dry run: API access failed for all ${attempted} repo(s); would post the access note`,
      )
      return
    }
    console.log(`dry run: ${flagged.length} flagged repo(s); no comments posted`)
    return
  }

  const comments = await ghAll(`/repos/${owner}/${name}/issues/${pr}/comments`)
  const marked = comments.find((c) => c.body.includes(MARKER))
  const markedAccess = comments.find((c) => c.body.includes(ACCESS_MARKER))

  if (accessBroken) {
    await upsertComment(markedAccess, `${ACCESS_MARKER}\n${ACCESS_NOTE}`, "access note")
    return
  }

  if (attempted > failed && markedAccess) {
    await gh(`/repos/${owner}/${name}/issues/comments/${markedAccess.id}`, {
      method: "DELETE",
    })
    console.log("removed stale access note")
  }

  const allFailed = attempted > 0 && failed === attempted

  if (flagged.length === 0) {
    if (allFailed) {
      console.log("check incomplete; leaving the AI-project comment untouched")
      return
    }
    if (marked) {
      await gh(`/repos/${owner}/${name}/issues/comments/${marked.id}`, { method: "DELETE" })
      console.log("no AI projects; removed stale comment")
    } else {
      console.log("no AI-related projects found")
    }
    return
  }

  const lines = [
    MARKER,
    "Note: the following proposed projects are mainly built for AI agents or agentic automation. Such projects are not accepted in this awesome list (see Restricted Content in `CONTRIBUTING.md`).",
    "",
    ...flagged.map((f) => `- [${f.repo}](https://github.com/${f.repo}) - ${f.description}`),
  ]
  const body = lines.join("\n")
  await upsertComment(marked, body, "comment")
}

main().catch((e) => {
  console.error(e.message)
  process.exit(1)
})