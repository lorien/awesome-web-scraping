# Rust Web Scraping

This list contains Rust crates related to web scraping and data processing

* [Rust Web Scraping](#rust-web-scraping)
   * [Network](#network)
   * [Web Scraping](#web-scraping)
   * [Anti-Detection](#anti-detection)
   * [HTML/XML Parsing](#htmlxml-parsing)
   * [Content Extraction](#content-extraction)
   * [Browser Automation](#browser-automation)
   * [Text Processing](#text-processing)
   * [Natural Language Processing](#natural-language-processing)
   * [Structured Formats](#structured-formats)
   * [Data Serialization](#data-serialization)
   * [Concurrency](#concurrency)
   * [URL and Network Address](#url-and-network-address)
   * [Proxy Tools](#proxy-tools)
   * [Proxy Server](#proxy-server)
   * [Whois](#whois)
   * [JavaScript Engine](#javascript-engine)
   * [Geolocation](#geolocation)
   * [Storage](#storage)
   * [Data Structure Validation](#data-structure-validation)
   * [Network Server Framework](#network-server-framework)

## Network

### Network : HTTP Client

See also: [HTTP Client with Impersonation](#anti-detection--http-client-with-impersonation).

* [reqwest](https://github.com/seanmonstar/reqwest) - An easy and powerful Rust HTTP Client.
* [ureq](https://github.com/algesten/ureq) - A simple, safe HTTP client.
* [isahc](https://github.com/sagebind/isahc) - The practical HTTP client that is fun to use.
* [attohttpc](https://github.com/sbstp/attohttpc) - Rust lightweight HTTP 1.1 client.
* [minreq](https://github.com/neonmoe/minreq) - Simple, minimal-dependency HTTP client.
* [netty](https://github.com/0x676e67/netty) - Async network clients, down to the wire.
* [leyline-http](https://github.com/manaforged/leyline-http) - Leyline is a fast async HTTP/1.1, HTTP/2, and HTTP/3 client for Rust.
* [curl](https://github.com/alexcrichton/curl-rust) - Rust bindings to libcurl.

### Network : HTTP/2

* [h2](https://github.com/hyperium/h2) - HTTP 2.0 client & server implementation for Rust.

### Network : TLS/SSL

* [rustls](https://github.com/rustls/rustls) - A modern TLS library in Rust.

### Network : SOCKS

* [tokio-socks](https://github.com/sticnarf/tokio-socks) - Asynchronous SOCKS proxy support for Rust.

### Network : Low Level

* [httparse](https://github.com/seanmonstar/httparse) - A push parser for the HTTP 1.x protocol in Rust.
* [huginn-net](https://github.com/biandratti/huginn-net) - Multi-protocol passive fingerprinting library: TCP/HTTP (p0f-style) and TLS (JA4-style).
* [pingly](https://github.com/0x676e67/pingly) - Analysis server for TLS and HTTP/1/2/3.

### Network : WebSocket

* [tungstenite](https://github.com/snapview/tungstenite-rs) - Lightweight stream-based WebSocket implementation.
* [tokio-tungstenite](https://github.com/snapview/tokio-tungstenite) - Future-based Tungstenite for Tokio.

### Network : DNS

* [hickory-dns](https://github.com/hickory-dns/hickory-dns) - A Rust based DNS client, server, and resolver.

### Network : Other

* [hyper](https://github.com/hyperium/hyper) - An HTTP library for Rust.
* [reqwest-middleware](https://github.com/TrueLayer/reqwest-middleware) - Wrapper around reqwest to allow for client middleware chains.
* [cookie_store](https://github.com/pfernie/cookie_store) - An implementation of RFC6265.
* [cookie](https://github.com/rwf2/cookie-rs) - HTTP cookie parsing and cookie jar management for Rust.
* [http](https://github.com/hyperium/http) - Rust HTTP types.
* [hyper-util](https://github.com/hyperium/hyper-util) - Common utilities used with hyper.

## Web Scraping

### Web Scraping : Frameworks

* [spider](https://github.com/spider-rs/spider) - Web crawler and scraper in Rust.
* [crabler](https://github.com/Gonzih/crabler) - Web Crawler for Crabs.
* [crawler-rs](https://github.com/raydroplet/crawler-rs) - Asynchronous web crawler built in Rust, featuring dynamic graph visualization.
* [spire](https://github.com/spire-rs/spire) - The flexible crawler and scraper framework for Rust: route pages to typed handlers.
* [crawlberg](https://github.com/xberg-io/crawlberg) - Turn any website into clean, structured data: Markdown, metadata and links.
* [stygian](https://github.com/greysquirr3l/stygian) - Graph-based web scraping engine with an anti-detection browser.

### Web Scraping : Tools

* [spyweb](https://github.com/spyweb-app/spyweb) - Tiny web monitoring, scraping and browser automation engine with Lua scripting.

## Anti-Detection

### Anti-Detection : Challenge Solving

* [cloudflare-solver](https://github.com/B00H0O/cloudflare-solver) - Solve Cloudflare Turnstile and IUAM challenges with headless Chrome and raw CDP.

### Anti-Detection : HTTP Client with Impersonation
* [wreq](https://github.com/0x676e67/wreq) - An ergonomic, privacy-aware Rust HTTP Client.
* [primp](https://github.com/deedy5/primp) - HTTP client that can impersonate web browsers.

### Anti-Detection : Stealth Browsers

* [zendriver-rs](https://github.com/TurtIeSocks/zendriver-rs) - Async-first, undetectable browser automation in Rust via the Chrome DevTools Protocol.
* [eoka](https://github.com/shrimp-software/eoka) - Stealth browser automation for Rust.
* [drission-rs](https://github.com/MageGojo/drission-rs) - Rust anti-detection browser automation with built-in captcha OCR and slider gap detection.

## HTML/XML Parsing

### HTML/XML Parsing : General

* [html5ever](https://github.com/servo/html5ever) - High-performance browser-grade HTML5 parser.
* [scraper](https://github.com/rust-scraper/scraper) - HTML parsing and querying with CSS selectors.
* [lol-html](https://github.com/cloudflare/lol-html) - Low output latency streaming HTML parser/rewriter with CSS selector-based API.
* [quick-xml](https://github.com/tafia/quick-xml) - Rust high performance xml reader and writer.
* [roxmltree](https://github.com/RazrFalcon/roxmltree) - Represent an XML document as a read-only tree.
* [html5gum](https://github.com/untitaker/html5gum) - A WHATWG-compliant HTML5 tokenizer and tag soup parser.
* [dom_query](https://github.com/niklak/dom_query) - A Flexible Rust Crate for DOM Querying and Manipulation.
* [scrape-rs](https://github.com/bug-ops/scrape-rs) - High-performance HTML parsing library. Rust core with native bindings.
* [Skyscraper](https://github.com/James-LG/Skyscraper) - Rust library for scraping HTML using XPath expressions.
* [markupever](https://github.com/awolverp/markupever) - The fast, most optimal, and correct HTML & XML parsing library.
* [domq](https://github.com/iamsaquib8/domq) - A tiny, zero-dependency, never-panicking HTML parser with CSS selectors.
* [kuchikikiki](https://github.com/xtexx/kuchikikiki) - HTML tree-manipulation library for Rust.
* [xee](https://github.com/Paligo/xee) - XPath and XSLT engine for Rust.

### HTML/XML Parsing : Sanitizing

* [ammonia](https://github.com/rust-ammonia/ammonia) - Repair and secure untrusted HTML.

### HTML/XML Parsing : Metadata

* [webpage](https://github.com/orottier/webpage-rs) - Small Rust library to fetch info about a web page: title, description, favicon and language.

## Content Extraction

* [siteone-crawler](https://github.com/janreges/siteone-crawler) - SiteOne Crawler is a cross-platform website crawler and analyzer for SEO, security, accessibility and performance.
* [dom_smoothie](https://github.com/niklak/dom_smoothie) - A Rust crate for extracting readable content from web pages.
* [CETD content extration](https://github.com/oiwn/dom-content-extraction) - DOM Based Content Extraction via Text Density.
* [rust-html2text](https://github.com/jugglerchris/rust-html2text) - Rust library to render HTML as text.
* [readabilityrs](https://github.com/theiskaa/readabilityrs) - Rust port of Mozilla's standalone readability library.
* [readability](https://github.com/spider-rs/readability) - The readability library for Rust.
* [dom-content-extraction](https://github.com/oiwn/dom-content-extraction) - DOM based content extraction via text density.

## Browser Automation

### Browser Automation : Drivers

* [fantoccini](https://github.com/jonhoo/fantoccini) - A high-level API for programmatically interacting with web pages through WebDriver.
* [rust-headless-chrome](https://github.com/rust-headless-chrome/rust-headless-chrome) - A high-level API to control headless Chrome or Chromium over the DevTools Protocol.
* [chromiumoxide](https://github.com/mattsse/chromiumoxide) - Chrome Devtools Protocol rust API.
* [thirtyfour](https://github.com/stevepryde/thirtyfour) - Selenium WebDriver client for Rust, for automated testing of websites.
* [playwright-rust](https://github.com/padamson/playwright-rust) - Rust language bindings for Microsoft Playwright.
* [chromey](https://github.com/spider-rs/chromey) - Fast Chrome DevTools Protocol automation for Rust. Does the job Puppeteer does.
* [webdriverbidi](https://github.com/TahaHachana/webdriverbidi) - WebDriver BiDi client implementation in Rust.

### Browser Automation : Frameworks

* [bao](https://github.com/putao520/bao) - A Rust-native programmable browser runtime built on Servo and SpiderMonkey.
* [diting](https://github.com/yinnho/diting) - Single-binary Rust + V8 web & information engine for AI agents (zero Chromium): tiered Markdown extraction, CDP/Playwright, native WebMCP, stealth TLS, and interactive sessions.

### Browser Automation : Tools

* [headless-browser](https://github.com/spider-rs/headless-browser) - Headless browser, a reliable high performance setup for cloud providers like Fargate and CloudRun.

## Text Processing

### Text Processing : Regular Expressions

* [regex](https://github.com/rust-lang/regex) - An implementation of regular expressions for Rust, with linear time matching.

### Text Processing : Text Similarity

* [strsim](https://github.com/rapidfuzz/strsim-rs) - Rust implementations of string similarity metrics.
* [aho-corasick](https://github.com/BurntSushi/aho-corasick) - A fast implementation of Aho-Corasick in Rust.

### Text Processing : Format Validation

* [email_address](https://github.com/johnstonskj/rust-email_address) - A Rust crate providing an implementation of an RFC-compliant EmailAddress type.

### Text Processing : Normalization

* [unicode-normalization](https://github.com/unicode-rs/unicode-normalization) - Unicode Normalization forms according to UAX#15 rules.

### Text Processing : Transliteration

* [deunicode](https://github.com/kornelski/deunicode) - Convert unicode text to ASCII equivalents.

### Text Processing : General Parser

* [nom](https://github.com/rust-bakery/nom) - Rust parser combinator framework.

### Text Processing : Character Encoding

* [encoding_rs](https://github.com/hsivonen/encoding_rs) - A Gecko-oriented implementation of the Encoding Standard in Rust.
* [chardetng](https://github.com/hsivonen/chardetng) - A character encoding detector for legacy Web content.

### Text Processing : Phone Number

* [phonenumber](https://github.com/whisperfish/rust-phonenumber) - Library for parsing, formatting and validating international phone numbers.

### Text Processing : Human Names

* [human-name](https://github.com/djudd/human-name) - A Rust library for parsing and comparing human names.

### Text Processing : User-Agent Strings

* [woothee](https://github.com/woothee/woothee-rust) - Rust user-agent strings parser.

### Text Processing : Price and Currency

* [rusty-money](https://github.com/varunsrin/rusty_money) - Money library for Rust: parse, format and calculate with currencies.

## Natural Language Processing

* [whatlang](https://github.com/greyblake/whatlang-rs) - Natural language detection library for Rust.
* [lingua](https://github.com/pemistahl/lingua-rs) - The most accurate natural language detection library for Rust.

## Structured Formats

### Structured Formats : General

* [warc](https://github.com/jedireza/warc) - A Rust library for reading and writing WARC files.

### Structured Formats : Document Conversion

* [html2md](https://gitlab.com/Kanedias/html2md) - Convert HTML to Markdown.
* [supermarkdown](https://github.com/readerhq/supermarkdown) - High-performance HTML to Markdown converter with full GitHub Flavored Markdown support.

### Structured Formats : Tabular Data

* [csv](https://github.com/BurntSushi/rust-csv) - A CSV parser for Rust, with Serde support.

### Structured Formats : Office

* [calamine](https://github.com/tafia/calamine) - A pure Rust Excel/OpenDocument SpreadSheets file reader.

### Structured Formats : PDF

* [pdf_oxide](https://github.com/yfedoseev/pdf_oxide) - The fastest PDF library for Python and Rust. Text extraction.
* [pdf-inspector](https://github.com/firecrawl/pdf-inspector) - Fast Rust library for PDF inspection, classification, and text extraction.
* [pdfsink-rs](https://github.com/clark-labs-inc/pdfsink-rs) - Fast pure-Rust PDF extraction library and CLI.

### Structured Formats : Markdown

* [comrak](https://github.com/kivikakk/comrak) - CommonMark + GFM compatible Markdown parser and renderer.

### Structured Formats : YAML

* [yaml-rust2](https://github.com/Ethiraric/yaml-rust2) - A pure Rust YAML implementation.

### Structured Formats : TOML

* [toml](https://github.com/toml-rs/toml) - Rust TOML parser.

### Structured Formats : RDF

* [oxrdfio](https://github.com/oxigraph/oxigraph/tree/main/lib/oxrdfio) - Parser and serializer for various RDF formats.
* [oxttl](https://github.com/oxigraph/oxigraph/tree/main/lib/oxttl) - Parser and serializer for the Turtle family of RDF formats.
* [oxrdfxml](https://github.com/oxigraph/oxigraph/tree/main/lib/oxrdfxml) - Parser and serializer for the RDF/XML format.

### Structured Formats : HDF5

* [hdf5](https://github.com/metno/hdf5-rust) - HDF5 for Rust.

### Structured Formats : JSON

* [jsonpath-rust](https://github.com/besok/jsonpath-rust) - Support for json-path in Rust.

### Structured Formats : CSS

* [cssparser](https://github.com/servo/rust-cssparser) - Rust implementation of CSS Syntax Level 3.

### Structured Formats : ATOM/RSS

* [feed-rs](https://github.com/feed-rs/feed-rs) - A simple feed parser (RSS, Atom, JSON Feed).
* [rss](https://github.com/rust-syndication/rss) - Library for serializing the RSS web content syndication format.

### Structured Formats : SQL

* [sqlparser](https://github.com/apache/datafusion-sqlparser-rs) - Extensible SQL Lexer and Parser for Rust.

### Structured Formats : Protobuf

* [prost](https://github.com/tokio-rs/prost) - Protocol Buffers implementation for the Rust language.

### Structured Formats : MessagePack

* [rmp-serde](https://github.com/3Hren/msgpack-rust) - MessagePack implementation for Rust.

### Structured Formats : Microformats

* [microformats](https://gitlab.com/labecasse/microformats-parser) - Microformats2 parser.

### Structured Formats : File Type Detection

* [infer](https://github.com/bojand/infer) - Small crate to infer file and MIME type by checking the magic number.

### Structured Formats : Executable File

* [object](https://github.com/gimli-rs/object) - A unified interface for reading and writing object files.
* [goblin](https://github.com/m4b/goblin) - An impish, cross-platform binary parsing crate.

### Structured Formats : Email

* [mailparse](https://github.com/staktrace/mailparse) - Rust library to parse mail files.

## Data Serialization

* [serde_json](https://github.com/serde-rs/json) - Strongly typed JSON library for Rust.
* [postcard](https://github.com/jamesmunns/postcard) - A no_std + serde compatible message library for Rust.
* [ron](https://github.com/ron-rs/ron) - Rusty Object Notation.

## Concurrency

* [tokio](https://github.com/tokio-rs/tokio) - A runtime for writing reliable asynchronous applications with Rust.
* [governor](https://github.com/boinkor-net/governor) - A rate-limiting library for Rust.
* [rayon](https://github.com/rayon-rs/rayon) - Rayon: a data parallelism library for Rust.
* [crossbeam](https://github.com/crossbeam-rs/crossbeam) - Tools for concurrent programming in Rust.

## URL and Network Address

### URL and Network Address : URL

* [url](https://github.com/servo/rust-url) - URL parser for Rust.

### URL and Network Address : Network Address

* [ipnet](https://github.com/krisprice/ipnet) - IpNet, Ipv4Net, and Ipv6Net types and methods for Rust.

### URL and Network Address : Domain Names

* [psl](https://github.com/addr-rs/psl) - A native Rust library for Mozilla's Public Suffix List.

## Proxy Tools

* [proxy-scraper-checker](https://github.com/monosans/proxy-scraper-checker) - Fast proxy scraper and checker written in Rust. Collects HTTP, SOCKS4 and SOCKS5 proxies and verifies them.

## Proxy Server

* [hudsucker](https://github.com/omjadas/hudsucker) - Intercepting HTTP/S proxy.
* [shoes](https://github.com/cfal/shoes) - A multi-protocol proxy server written in Rust (HTTP, SOCKS5, Vmess, Vless, Shadowsocks, Trojan).
* [vproxy](https://github.com/0x676e67/vproxy) - A high-performance HTTP/HTTPS/SOCKS5/MASQUE proxy server.
* [mitm-proxy-ja3-ja4](https://github.com/3Radiance/mitm-proxy-ja3-ja4) - Configurable Rust HTTP MITM proxy with TLS, HTTP/2 and TCP fingerprint spoofing.

## Whois

* [whois-rust](https://github.com/magiclen/whois-rust) - A WHOIS client library for Rust.

## JavaScript Engine

* [boa](https://github.com/boa-dev/boa) - Boa is an embeddable Javascript engine written in Rust.
* [rusty_v8](https://github.com/denoland/rusty_v8) - Rust bindings for the V8 JavaScript engine.
* [rquickjs](https://github.com/DelSkayn/rquickjs) - High level bindings to the quickjs javascript engine.

## Geolocation

* [geocoding](https://github.com/georust/geocoding) - Geocoding library for Rust.
* [open-geocode](https://github.com/open-geocode-rs/open-geocode) - Fast, lightweight, self-hosted geocoding engine in pure Rust.
* [rrgeo](https://github.com/gx0r/rrgeo) - A blazing fast, offline, reverse geocoder.

## Storage

* [opendal](https://github.com/apache/opendal) - Apache OpenDAL: One Layer, All Storage.
* [object_store](https://github.com/apache/arrow-rs-object-store) - Abstraction over object storage backends such as S3, GCS and Azure.

## Data Structure Validation

* [validator](https://github.com/Keats/validator) - Simple validation for Rust structs.
* [garde](https://github.com/jprochazk/garde) - A powerful validation library for Rust.
* [serde_valid](https://github.com/ya7010/serde_valid) - JSON Schema based validation tool using serde.

## Network Server Framework

* [pingora](https://github.com/cloudflare/pingora) - A library for building fast, reliable and evolvable network services and proxies.
* [tower](https://github.com/tower-rs/tower) - async fn(Request) -> Result<Response, Error>.
* [tower-http](https://github.com/tower-rs/tower-http) - HTTP specific Tower utilities.
