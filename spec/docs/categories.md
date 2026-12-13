# Categories

This document defines the canonical category tree shared by the resource
lists in this repository. `python.md` is the reference implementation;
other language lists align to it where applicable.

## Category Tree

Categories are listed in pipeline reading order; indentation marks
subcategories.

1. **Network** — making requests: fetching URLs over HTTP(S).
   - `Network : HTTP Client` — generic HTTP(S) request libraries.
   - `Network : HTTP/2` — HTTP/2 protocol implementations.
   - `Network : TLS/SSL` — TLS and SSL stacks and language bindings.
   - `Network : SOCKS` — SOCKS clients and socket-level shims.
   - `Network : Low Level` — sockets, protocol parsers and traffic analysis.
   - `Network : Packets` — packet crafting, parsing and sniffing libraries.
   - `Network : WebSocket` — WebSocket protocol client and server libraries.
   - `Network : DNS` — DNS resolution toolkits.
   - `Network : SSH` — SSH clients for shell sessions and device management.
   - `Network : SOAP` — SOAP and WSDL clients.
   - `Network : Other` — networking that is not a generic HTTP client:
     transport layers, adapters, protocol-specific clients.
2. **Web Scraping** — crawl orchestration.
   - `Web Scraping : Frameworks` — full featured crawling frameworks.
   - `Web Scraping : Tools` — management UI, schedulers, crawler utilities.
   - `Web Scraping : Path Discovery` — enumerating paths, endpoints and
     directories before a crawl.
3. **Anti-Detection** — getting past the checks that block automated clients.
   - `Anti-Detection : Captcha Solving` — universal multi-backend clients and
     local recognisers for captchas.
   - `Anti-Detection : Challenge Solving` — local solvers for JavaScript and
     WAF challenges such as Cloudflare's.
   - `Anti-Detection : Stealth Browsers` — browser builds and drivers patched
     to look like ordinary visitors.
   - `Anti-Detection : HTTP Client with Impersonation` — HTTP clients that
     emulate or replay browser TLS, HTTP/2 and header fingerprints.
   - `Anti-Detection : Fingerprint Impersonation` — generators of browser
     headers and fingerprints, not request clients.
4. **HTML/XML Parsing** — parsing and querying markup documents.
   - `HTML/XML Parsing : General`
   - `HTML/XML Parsing : Sanitizing`
   - `HTML/XML Parsing : Metadata`
5. **Content Extraction** — pulling article text, metadata, and media out of
   already fetched pages; media downloaders live here too.
6. **Browser Automation** — real browsers driven by code.
   - `Browser Automation : Drivers` — bindings speaking browser protocols.
   - `Browser Automation : Frameworks` — high level automation frameworks.
   - `Browser Automation : Tools` — helpers such as virtual displays.
7. **Text Processing** — plain-text manipulation subcategories: General,
   Regular Expressions, Text Similarity, Format Validation, Normalization,
   Transliteration, Character Encoding, Slugify, General Parser, Human Names,
   Phone Number, User-Agent Strings, robots.txt, Date and Time, Price and
   Currency.
8. **Natural Language Processing** — tokenization, morphology, language
   detection; usually flat.
9. **Structured Formats** — parsers and writers for external documents and
   niche file formats: Document Conversion, Tabular Data, Office, PDF,
   Markdown, YAML, TOML, RDF, HDF5, JSON, CSS, ATOM/RSS, SQL, Protobuf,
   MessagePack, BSON, CBOR, Microformats, Executable File, Image Files,
   File Type Detection, MIME Types, Geospatial Data, Calendar and Contact
   Data, Bookmarks File, Email, and more.
10. **Data Serialization** — encoding your own objects to wire formats: JSON
   codecs, schema-validation libraries, extended pickling.
11. **Concurrency** — event loops, greenlets, thread and process pools.
12. **URL and Network Address** — URL and address manipulation.
    - `URL and Network Address : URL`
    - `URL and Network Address : Network Address`
    - `URL and Network Address : Domain Names`
13. **Account Management** — automated creation and operation of remote
    accounts.
14. Standing single purpose categories: Proxy Tools, Proxy Server, Whois,
    JavaScript Engine, Geolocation, Storage, Data Structure Validation,
    Network Server Framework.
15. **Other Lists** — links to sibling curated lists for the same language.

New categories are added by updating this document first, so the tree stays
consistent across languages.

## Placement Rules

- File a project by its primary purpose, not by implementation technology.
- `Structured Formats` covers parsing external documents; `Data
  Serialization` covers encoding your own application objects.
- Extracting content from fetched pages belongs to `Content Extraction`,
  even when implemented with an HTML parser.
- Asynchronous HTTP clients go to `Network : HTTP Client`; event loop and
  coroutine machinery goes to `Concurrency`.
- Anything networking that is not a generic HTTP client goes to
  `Network : Other`.
- Stateful session and form-automation libraries that wrap a client count as
  `Network : HTTP Client`.
- SSH clients go to `Network : SSH`, not to `Network : Low Level`.
- Packet-level libraries go to `Network : Packets`; plain sockets stay in
  `Network : Low Level`.
- HTTP/2 implementations go to `Network : HTTP/2`; generic clients stay in
  `Network : HTTP Client`.
- TLS stacks, bindings and CA bundles go to `Network : TLS/SSL`.
- SOCKS clients and socket shims go to `Network : SOCKS`.
- Frameworks that provide the skeleton of a network server (proxy, HTTP
  server or daemon) go to `Network Server Framework`; protocol implementations
  stay in `Network : Low Level` and `Network : HTTP/2`, runtimes stay in
  `Concurrency`.
- SOAP and WSDL clients go to `Network : SOAP`, not `Network : Other`.
- `Text Processing : Date and Time` holds libraries whose primary purpose is
  parsing date and time strings; libraries that only construct, format,
  compare or do arithmetic on dates are not listed.
- `Storage` covers remote storage access: S3, GCS, Azure, HDFS, SFTP and HTTP
  object stores. Local databases, embedded key-value engines, on-disk caches
  and JSON-file stores are not listed.
- `Image Files` holds image container metadata, dimensions and header
  inspection. Disk images, container images and image editors are not listed.
- `MIME Types` holds parsers and serializers for media type strings and their
  parameters. Header values are not transports, so they do not go under
  `Network`; byte-level sniffing stays in `File Type Detection`.
- `Geospatial Data` holds parsers, serializers and processors for formats that
  carry coordinates: GeoJSON, WKT, TopoJSON, KML, GPX. `Geolocation` resolves
  addresses and IPs to places, so geometry never goes there and location
  lookup never goes here. Byte-level sniffing stays in `File Type Detection`.
- `Calendar and Contact Data` holds parsers and serializers for calendars and
  contact cards: iCalendar and jCal (RFC 5545, RFC 7265), vCard and jCard
  (RFC 6350, RFC 7095). HTML-embedded h-event and h-card stay in
  `Microformats`; a vCard attachment is still `Email` when the message is what
  is parsed.
- MessagePack, BSON and CBOR libraries go to `Structured Formats :
  MessagePack`, `Structured Formats : BSON` and `Structured Formats : CBOR`;
  libraries that support them alongside other formats stay in
  `Data Serialization`.
- Captcha solving services belong to `Web Scraping : Captcha Solving`.
- HTTP clients that emulate browser fingerprints go to
  `Anti-Detection : HTTP Client with Impersonation`; header and fingerprint
  generators stay in `Fingerprint Impersonation`.
- Every project appears exactly once: if two categories fit, pick the one
  matching the dominant use case and mention the secondary role in the
  entry description.
- A project built for one specific website, or a small named set of websites,
  is filed in `site-specific-scrapers.md` and nowhere else. The canonical
  category tree does not apply to that file; it groups entries into per-site
  sections, with `## Other Sites` as the catch-all.