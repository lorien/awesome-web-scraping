# Topic Sweeps

Ledger of GitHub topic searches already processed, so that a topic is not
scanned twice for the same language. A topic and language pair appears once;
to refresh it later, replace its line with a new date and outcome.

Each line records the filters, how many repositories were scanned, and how
many were new to this repository after deduplication and the content filters
(freshness, age, archived, forks, AI projects).

## Topic Set

The same topics are swept for every language. The ten used so far, in the order
they were run:

* `web-scraping`, `scraper`, `scraping`, `crawler` — the general scraping
  vocabulary.
* `data-extraction`, `html-parsing` — parsing and extraction libraries.
* `captcha`, `anti-bot` — the Anti-Detection category.
* `browser-automation` — browser drivers and automation frameworks.
* `proxy` — proxy pools and servers.

Two more were considered and left for a second pass, because they mostly return
the same repositories as `crawler` and `browser-automation`:

* `web-crawler`
* `headless-browser`

## Languages

Every language gets its own `##` section below, and its own set of pairs. A
topic is processed once per language: `topic:web-scraping` with
`language:python` says nothing about `language:php`, so a new language starts
with all ten topics unprocessed and the same topic set applies.

Add a `## <Language>` heading when a language is first swept, and append one
line per topic beneath it. A language may also be run in several passes, each
recording only the topics it covered.

## Python

* `topic:web-scraping`, `language:python` — 2026-12-05: 100 of
  205 matching repositories scanned.
* `topic:scraper`, `language:python` — 2026-12-05: 100 of
  196 matching repositories scanned.
* `topic:scraping`, `language:python` — 2026-12-05: 100 of
  141 matching repositories scanned.
* `topic:crawler`, `language:python` — 2026-12-05: 100 of
  165 matching repositories scanned.
* `topic:data-extraction`, `language:python` — 2026-12-05: 38 of
  38 matching repositories scanned.
* `topic:html-parsing`, `language:python` — 2026-12-05: 7 of
  7 matching repositories scanned.
* `topic:captcha`, `language:python` — 2026-12-05: 51 of
  51 matching repositories scanned.
* `topic:anti-bot`, `language:python` — 2026-12-05: 19 of
  19 matching repositories scanned.
* `topic:browser-automation`, `language:python` — 2026-12-05: 100 of
  100 matching repositories scanned.
* `topic:proxy`, `language:python` — 2026-12-05: 100 of
  192 matching repositories scanned.

The Python sweep covered ten topics in one pass: 347 repositories were new
after filtering, 38 were shortlisted and 309 rejected with reasons.

The first run selected on `pushed_at`; it was rechecked against the last
commit on the default branch on 2026-12-05. That removed pdf.tocgen
from the Python list and flashtext from the review queue.

## Rust

* `topic:web-scraping`, `language:rust` — 2026-12-07: 100 of
  262 matching repositories scanned.
* `topic:scraper`, `language:rust` — 2026-12-07: 100 of
  117 matching repositories scanned.
* `topic:scraping`, `language:rust` — 2026-12-07: 67 of
  67 matching repositories scanned.
* `topic:crawler`, `language:rust` — 2026-12-07: 100 of
  127 matching repositories scanned.
* `topic:data-extraction`, `language:rust` — 2026-12-07: 36 of
  36 matching repositories scanned.
* `topic:html-parsing`, `language:rust` — 2026-12-07: 4 of
  4 matching repositories scanned.
* `topic:captcha`, `language:rust` — 2026-12-07: 40 of
  40 matching repositories scanned.
* `topic:anti-bot`, `language:rust` — 2026-12-07: 41 of
  41 matching repositories scanned.
* `topic:browser-automation`, `language:rust` — 2026-12-07: 100 of
  227 matching repositories scanned.
* `topic:proxy`, `language:rust` — 2026-12-07: 100 of
  1124 matching repositories scanned.

The Rust sweep covered the ten topics on 2026-12-07: 559 unique repositories
remained after deduplication and 289 passed the fork, archived and age
filters. The topic tags miss the library layer, so six keyword searches
(`language:rust` with http client, html parser, web crawler, headless browser,
tls fingerprint and robots.txt) were merged in, raising the pool to 798
repositories. Batch 1 shortlisted 15 and merged 14; batch 2, reviewed on
2026-12-08, shortlisted 15 and merged all 15; batch 3, reviewed on
2026-12-08, shortlisted 15 and merged 13; batch 4, reviewed on 2026-12-08,
shortlisted 15 and merged all 15; batch 5, reviewed on 2026-12-08, drained
the leftover pool and merged all 15. Nothing from the sweep is left queued:
the 278 repositories that passed the automated filters but were never
shortlisted are proxy servers, VPN tools, miners and desktop apps.

Batch 6, reviewed on 2026-12-08, came from targeted searches instead, filling
the empty Structured Formats subsections and the Proxy Tools category: 12
merged and 1 rejected. `strsim` and `warc` were added on review instruction
even though their last commits fall outside the one-year cutoff.

Batch 7, reviewed on 2026-12-08, targeted the subsections still empty: 13
merged and 4 rejected. `deunicode` was added outside the cutoff on review
instruction; `feroxbuster` moved to `cli.md` as a new Content Discovery
section, because it is a command-line application rather than a crate.

Batch 8, reviewed on 2026-12-08, filled the Network subsections the list never
had (WebSocket, DNS, SOCKS, TLS/SSL) and the Network Server Framework
category: 9 merged and `rust_decimal` removed on review instruction.

Batch 9, reviewed on 2026-12-08, filled Data Serialization, Protobuf,
Executable File, Document Conversion, Microformats, Phone Number and Human
Names: 12 merged and 3 rejected. `human-name` was added outside the cutoff on
review instruction, and Protobuf was added to the canon's Structured Formats
list, where ruby.md already used it.

Batch 10, reviewed on 2026-12-08, merged 10 and rejected 8. The rejects leave
six canon subsections without a maintained Rust project: Captcha Solving,
Challenge Solving, Path Discovery, Slugify, robots.txt and Bookmarks File.

Batch 11, reviewed on 2026-12-08, came from the two topics the first sweep
skipped (web-crawler, headless-browser) and deeper result pages: 11 merged and
4 rejected. `crawlberg` and `stygian` were admitted on review instruction
despite their MCP crates, `simdxml` was rejected on instruction, and `netweir`
moved to `python.md` because the product is a PyPI package.

## JavaScript

* `topic:web-scraping`, `language:javascript` — 2026-12-08: 50 of
  1858 matching repositories scanned.
* `topic:scraper`, `language:javascript` — 2026-12-08: 50 of
  668 matching repositories scanned.
* `topic:scraping`, `language:javascript` — 2026-12-08: 50 of
  247 matching repositories scanned.
* `topic:crawler`, `language:javascript` — 2026-12-08: 50 of
  267 matching repositories scanned.
* `topic:data-extraction`, `language:javascript` — 2026-12-08: 50 of
  359 matching repositories scanned.
* `topic:html-parsing`, `language:javascript` — 2026-12-08: 13 of
  13 matching repositories scanned.
* `topic:captcha`, `language:javascript` — 2026-12-08: 50 of
  151 matching repositories scanned.
* `topic:anti-bot`, `language:javascript` — 2026-12-08: 50 of
  83 matching repositories scanned.
* `topic:browser-automation`, `language:javascript` — 2026-12-08: 50 of
  1632 matching repositories scanned.
* `topic:proxy`, `language:javascript` — 2026-12-08: 50 of
  1319 matching repositories scanned.

The JavaScript sweep ran the ten topics with `pushed:>=2025-12-08` on
2026-12-08: 256 unique repositories remained after deduplication and the
fork, archived and age filters. Batch 1 merged 10 entries, moved 2 to
`site-specific-scrapers.md` and rejected 3.

Batch 2, reviewed on 2026-12-08, merged 10, rejected 2, fixed one stale URL
and held one candidate: HTTP/2, TLS/SSL, Metadata, PDF and Protobuf
subsections were opened, plus MessagePack, Proxy Tools and Stealth Browsers.

Batch 3, reviewed on 2026-12-08, merged 10, rejected 3 and fixed the SheetJS
URL: File Type Detection, TOML, BSON, CBOR, Microformats, RDF, robots.txt,
Slugify and Browser Automation : Drivers were opened, plus p-limit.

Batch 4, reviewed on 2026-12-08, merged 10, rejected 3 and fixed the
validator.js URL: Document Conversion, HDF5 and Text Similarity were opened,
jsdom, turndown, PapaParse, remark, article-extractor, talisman,
http-proxy-middleware and patchright joined.

Batch 5, reviewed on 2026-12-08, merged 10 and rejected 8: Phone Number, Human
Names, General Parser, Transliteration, Whois and Challenge Solving were
opened, alongside node-html-parser, msgpack-javascript, p-queue and
proxy-agents.

Batch 6, reviewed on 2026-12-08, merged 8 and rejected 7: undici, css-select,
xml2js, fast-xml-parser, DOMPurify, JSONPath, node-csv and ExifReader joined;
dinero.js and keyv were rejected on review, so Storage stays empty.

Batch 7, reviewed on 2026-12-08, merged 8 and rejected 7: entities,
html-to-text, piscina, workerpool, chrono-node, superjson, joi and metascraper
joined. date-fns and dayjs were rejected under the new Date and Time rule (only
parsers qualify) and lowdb under the Storage rule (remote backends only).

Batch 8, reviewed on 2026-12-08, merged 8 and rejected 4: ky, tough-cookie,
got-scraping, ghost-cursor, tldts, ipaddr.js, minio-js and fast-csv joined.
Network : Other, Domain Names and Storage were opened; Path Discovery, Low
Level, Packets, Normalization and Executable File have no maintained
JavaScript project.

Batch 9, reviewed on 2026-12-08, merged 7 and rejected 7: devalue, dns-packet,
chrome-launcher, fast-levenshtein, isbot, mammoth and unpdf joined; GeoIP2-node
was removed on review. The remaining empty subsections have no maintained
JavaScript project.

Batch 10, reviewed on 2026-12-08, merged 8 and rejected 2: linkedom, happy-dom,
xpath, domutils, jsonata, Fuse, binary-parser and serialize-javascript joined,
and the nlp_compromise entry moved to its renamed compromise URL. jmespath.js
is stale and saxes is archived. The pool is now exhausted.

Batch 11, reviewed on 2026-12-08, merged 6 and rejected 3: rss-parser,
postal-mime, magic-bytes, whatwg-mimetype, docx and CycleTLS joined, and the
CSV entry moved to the renamed supacsv. Node CSV and piscina were already
listed. pdf-lib, exceljs and unorm are stale. Structured Formats : MIME Types
was opened for header-value parsers.

Batch 12, reviewed on 2026-12-08, merged 6 and rejected 2: iconv-lite,
encoding.js, ssh2, node-soap, turf and ical.js joined. Character Encoding, SSH,
SOAP, Geospatial Data and Calendar and Contact Data were empty before this
batch; the last two entered the canon first. sanitize-html is archived and
libphonenumber-js was already listed.

Batch 13, reviewed on 2026-12-08, merged 3, moved 1 and rejected 5:
fingerprint-suite, re2 and regexp-tree joined, validator.js moved to Format
Validation, and html-to-text took its current repository URL. Regular
Expressions and Fingerprint Impersonation opened as sections. article-extractor
was already listed; node_pcap, franc, tinyld and currency.js are stale.

## Running a sweep

- Query: `topic:<topic> language:<language> pushed:>=<date> stars:>=50`,
  sorted by stars, one page of 100.
- Filters: not archived, not a fork, created at least two months ago, absent
  from the lists, absent from earlier reject logs, no AI or agent automation.
- Currency is judged by the last commit on the default branch, which must be
  no older than one year: on 2026-12-08 the cutoff is 2025-12-08.
  `pushed_at` is not reliable: it moves with any branch push, and differs
  from the default-branch commit by up to years (flashtext: pushed 2025-04,
  last commit 2022-05). Use the `pushed:` search qualifier only as a first
  pass, then check `/repos/:owner/:repo/commits`.
- Append a line per topic and language above, and keep the shortlist and
  reject files outside the repository until entries are accepted.
- Relevance follows the placement rules in `categories.md`; two of them reject
  whole classes of projects (Date and Time, Storage) rather than mis-filing
  them.

## Review Format

Candidates are reviewed in batches kept outside the repository, one file per
batch: `var/<language>-<n>.md` with `-1`, `-2` and so on, without zero padding.

A batch file opens with a title naming the batch and the date, then a `#`
comment block recording the sweep, the filters and the currency rule in force.

Candidates sit under `## Proposed additions`, one entry per line in the shape
of the final list entry. The lines below carry `# meta:` with the star count
and the last commit on the default branch, `# category:` naming the target
section, and an optional `# note:` when a decision is still open.

Rejected candidates sit under `## Proposed rejects` in the same shape, with
`# meta:`, a `# category:` naming where the entry would go if it were
promoted, and a `# reject reason:` instead of `# note:`. A `^^` under a reject
promotes it to that category.

A batch may also carry optional sections: `## Fixed links` for entries whose
URL has gone stale, `## Moved to <file>` for entries that belong in another
list such as `site-specific-scrapers.md`, and `## Held for a later batch` for
candidates verified but not shortlisted. They use the same comment lines,
with `# note:` saying why the entry is there.

The reviewer writes decisions as `^^` comments on the line after the line they
address. Processing a batch applies each comment to the line above it, deletes
the comment line, moves entries between the two sections, and rewrites the
comment block when the rules changed. The batch file is edited in place; it is
never renumbered or split.
