# Rust Web Scraping

This list contains Rust crates related to web scraping and data processing

* [Rust Web Scraping](#rust-web-scraping)
   * [Network](#network)
   * [Web Scraping](#web-scraping)
   * [HTML/XML Parsing](#htmlxml-parsing)
   * [Content Extraction](#content-extraction)
   * [Browser Automation](#browser-automation)
   * [Text Processing](#text-processing)
   * [Structured Formats](#structured-formats)
   * [Data Serialization](#data-serialization)
   * [Concurrency](#concurrency)
   * [URL and Network Address](#url-and-network-address)
   * [Proxy Server](#proxy-server)

## Network

### Network : General

* [reqwest](https://github.com/seanmonstar/reqwest) - An easy and powerful Rust HTTP Client.
* [hyper](https://github.com/hyperium/hyper) - An HTTP library for Rust.
* [ureq](https://github.com/algesten/ureq) - A simple, safe HTTP client.
* [isahc](https://github.com/sagebind/isahc) - The practical HTTP client that is fun to use.
* [attohttpc](https://github.com/sbstp/attohttpc) - Rust lightweight HTTP 1.1 client.
* [minreq](https://github.com/neonmoe/minreq) - Simple, minimal-dependency HTTP client.
* [wreq](https://github.com/0x676e67/wreq) - An ergonomic, privacy-aware Rust HTTP Client.
* [rquest](https://github.com/0x676e67/rquest) - Async network clients, down to the wire.
* [reqwest-middleware](https://github.com/TrueLayer/reqwest-middleware) - Wrapper around reqwest to allow for client middleware chains.

### Network : Low Level

* [h2](https://github.com/hyperium/h2) - HTTP 2.0 client & server implementation for Rust.
* [httparse](https://github.com/seanmonstar/httparse) - A push parser for the HTTP 1.x protocol in Rust.

## Web Scraping

### Web Scraping : Frameworks

* [spider](https://github.com/spider-rs/spider) - Web crawler and scraper in Rust.
* [crabler](https://github.com/Gonzih/crabler) - Web Crawler for Crabs.
* [crawler-rs](https://github.com/raydroplet/crawler-rs) - Asynchronous web crawler built in Rust, featuring dynamic graph visualization.

## HTML/XML Parsing

### HTML/XML Parsing : General

* [html5ever](https://github.com/servo/html5ever) - High-performance browser-grade HTML5 parser.
* [scraper](https://github.com/rust-scraper/scraper) - HTML parsing and querying with CSS selectors.
* [lol-html](https://github.com/cloudflare/lol-html) - Low output latency streaming HTML parser/rewriter with CSS selector-based API.
* [quick-xml](https://github.com/tafia/quick-xml) - Rust high performance xml reader and writer.
* [roxmltree](https://github.com/RazrFalcon/roxmltree) - Represent an XML document as a read-only tree.
* [html5gum](https://github.com/untitaker/html5gum) - A WHATWG-compliant HTML5 tokenizer and tag soup parser.
* [dom_query](https://github.com/niklak/dom_query) - A Flexible Rust Crate for DOM Querying and Manipulation.

## Content Extraction

* [siteone-crawler](https://github.com/janreges/siteone-crawler) - SiteOne Crawler is a cross-platform website crawler and analyzer for SEO, security, accessibility and performance.
* [dom_smoothie](https://github.com/niklak/dom_smoothie) - A Rust crate for extracting readable content from web pages.
* [rust-html2text](https://github.com/jugglerchris/rust-html2text) - Rust library to render HTML as text.
* [readabilityrs](https://github.com/theiskaa/readabilityrs) - Rust port of Mozilla's standalone readability library.

## Browser Automation

### Browser Automation : Drivers

* [fantoccini](https://github.com/jonhoo/fantoccini) - A high-level API for programmatically interacting with web pages through WebDriver.
* [rust-headless-chrome](https://github.com/rust-headless-chrome/rust-headless-chrome) - A high-level API to control headless Chrome or Chromium over the DevTools Protocol.
* [chromiumoxide](https://github.com/mattsse/chromiumoxide) - Chrome Devtools Protocol rust API.
* [thirtyfour](https://github.com/stevepryde/thirtyfour) - Selenium WebDriver client for Rust, for automated testing of websites.
* [playwright-rust](https://github.com/padamson/playwright-rust) - Rust language bindings for Microsoft Playwright.

## Text Processing

### Text Processing : Regular Expressions

* [regex](https://github.com/rust-lang/regex) - An implementation of regular expressions for Rust, with linear time matching.

### Text Processing : Character Encoding

* [encoding_rs](https://github.com/hsivonen/encoding_rs) - A Gecko-oriented implementation of the Encoding Standard in Rust.

## Structured Formats

### Structured Formats : Tabular Data

* [csv](https://github.com/BurntSushi/rust-csv) - A CSV parser for Rust, with Serde support.

### Structured Formats : Office

* [calamine](https://github.com/tafia/calamine) - A pure Rust Excel/OpenDocument SpreadSheets file reader.

### Structured Formats : ATOM/RSS

* [feed-rs](https://github.com/feed-rs/feed-rs) - A simple feed parser (RSS, Atom, JSON Feed).

### Structured Formats : JSON

* [jsonpath-rust](https://github.com/besok/jsonpath-rust) - Support for json-path in Rust.

## Data Serialization

* [serde_json](https://github.com/serde-rs/json) - Strongly typed JSON library for Rust.

## Concurrency

* [tokio](https://github.com/tokio-rs/tokio) - A runtime for writing reliable asynchronous applications with Rust.

## URL and Network Address

### URL and Network Address : URL

* [url](https://github.com/servo/rust-url) - URL parser for Rust.

## Proxy Server

* [hudsucker](https://github.com/omjadas/hudsucker) - Intercepting HTTP/S proxy.
* [shoes](https://github.com/cfal/shoes) - A multi-protocol proxy server written in Rust (HTTP, SOCKS5, Vmess, Vless, Shadowsocks, Trojan).
* [vproxy](https://github.com/0x676e67/vproxy) - A high-performance HTTP/HTTPS/SOCKS5/MASQUE proxy server.
