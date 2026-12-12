# Plan

Open tasks and deferred items for this repository. Each entry is either an
explicitly planned feature or a decision flagged during earlier work.

## Tooling

- Add a CI workflow that runs `npm run check` on pull requests. The checks
  currently run only through the pre-commit hook.
- Link checking via `npm run check:links` stays manual-only by decision; it
  is not wired into CI.
- The repo content check answers a total access failure (401/402/403/429) with
  a generic comment, but a total or partial non-access failure (5xx, network, a
  provider 400 for the `thinking` field, an unparseable answer) leaves the
  existing AI-project comment untouched and posts nothing.
- The helpers in `tools/` have no automated tests; `npm run check` covers
  markdown only. The empty-body handling in `tools/lib/gh.mjs` (204 and other
  bodyless responses) is verified by hand with a stubbed `fetch`.

## Content Decisions

- The 2026-12-08 audit of `Date and Time` and `Storage` against the placement
  rules in `spec/docs/categories.md` removed `dateutil` (python), `moment` and
  `date` (javascript) and `jiff` (rust), and moved golang `when` into a new
  `Text Processing : Date and Time` section. `Storage` needed no changes:
  `smart-open`, `fsspec`, `opendal` and `object_store` all cover remote
  backends.
- Expand the `Proxy Tools` category definition in `spec/docs/categories.md`
  and its canon entry.
- Fix the `Text Processing : Unites of measure` heading typo in `php.md`
  (should read "Units of measure").
- `youtube-dl` was replaced by `yt-dlp` in `site-specific-scrapers.md`; the
  upstream project is unmaintained.
- `node-ytdl-core` was replaced by the DisTube fork (`distubejs/ytdl-core`) in
  `site-specific-scrapers.md`; the original repo carries a deprecation notice
  and its npm package has been frozen since 2023.
- `site-specific-scrapers.md` is split by subject: `## Video Platforms`,
  `## Social Media and Messengers`, `## Search Engines and Maps`, `## Media and
  Entertainment`, `## Developer and Productivity`, `## Finance and Markets`,
  `## E-commerce and App Stores`, and the catch-all `## Other Sites` (13
  entries). Carve a new section out of `## Other Sites` when a subject reaches
  about three entries; the two-entry candidates are jobs and careers, gaming,
  government and public records, and reference and research.
- The repo age minimum is two months and the CI check closes a PR that adds a
  younger repo. The rule applies to new contributions only; shipped entries
  are not re-validated, so `axmaier/tme-s` (54 days) and
  `lx1112/career-site-jobs-crawler` (33 days) remain listed. Audit them if the
  rule should apply retroactively.
- Add a check that flags a site-specific project added to a language list
  instead of `site-specific-scrapers.md`; currently only manual review catches
  it.
- Decide whether the `More Awesome Lists` section of `README.md`
  (HeadlessBrowsers, DNS over HTTPS, Pastebins, Tunneling, Web Archiving, Data
  Engineering, Playwright) follows the same AI/MCP and currency rules as list
  entries. Today only manual review checks them; `dhamaniasad/HeadlessBrowsers`
  has no commit since 2025-10-12, and `mxschmitt/awesome-playwright` links
  MCP/LLM tooling.

## Documents Not Aligned Yet

- `cli.md` and `manuals.md` were not part of the canonical tree alignment and
  still use pre-canon structures. Decide whether they should align to
  `spec/docs/categories.md`.
- Probe: temporary entry to verify the PR workflows start after the
  provider-neutral change.
