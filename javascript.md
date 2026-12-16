# JavaScript Web Scraping

This list contains JavaScript libraries related to web scraping and data processing. The content of that list is focused on libs that could be run in nodejs (without real web-browser).

* [JavaScript Web Scraping](#javascript-web-scraping)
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
   * [Geolocation](#geolocation)
   * [Storage](#storage)
   * [Data Structure Validation](#data-structure-validation)
   * [Other JavaScript Lists](#other-javascript-lists)

## Network

### Network : HTTP Client

See also: [HTTP Client with Impersonation](#anti-detection--http-client-with-impersonation).

* [request](https://github.com/request/request) - Simplified HTTP request client.
* [socks5-http-client](https://github.com/mattcg/socks5-http-client) - SOCKS v5 HTTP client implementation in JavaScript for Node.js
* [rest](https://github.com/cujojs/rest) - RESTful HTTP client for JavaScript
* [wreck](https://github.com/hapijs/wreck) - HTTP Client Utilities
* [got](https://github.com/sindresorhus/got) - Simplified HTTP requests
* [node-fetch](https://github.com/bitinn/node-fetch) - A light-weight module that brings window.fetch to Node.js
* [bent](https://github.com/mikeal/bent) - Functional HTTP client for Node.js w/ async/await
* [axios](https://github.com/axios/axios) - Promise based HTTP client for the browser and node.js
* [superagent](https://github.com/visionmedia/superagent) - Ajax for Node.js and browsers (JS HTTP client)
* [urllib](https://github.com/node-modules/urllib) - Request HTTP(s) URLs in a complex world
* [needle](https://github.com/tomas/needle) - Nimble, streamable HTTP client for Node.js. With proxy, iconv, cookie, deflate & multipart support
* [undici](https://github.com/nodejs/undici) - An HTTP/1.1 client written from scratch for Node.js.
* [ky](https://github.com/sindresorhus/ky) - Tiny and elegant HTTP client based on the Fetch API.

### Network : HTTP/2
* [http2-wrapper](https://github.com/szmarczak/http2-wrapper) - Use HTTP/2 the same way as HTTP/1.

### Network : TLS/SSL
* [forge](https://github.com/digitalbazaar/forge) - A native implementation of TLS in JavaScript.

### Network : SOCKS
* [socks](https://github.com/JoshGlazebrook/socks) - Fully featured SOCKS proxy client supporting SOCKSv4, v4a and v5.

### Network : WebSocket
* [websocket.io](https://github.com/LearnBoost/websocket.io) - WebSocket.IO is an abstraction of the websocket server previously used by Socket.IO. It has the broadest support for websocket protocol/specifications and an API that allows for interoperability with higher-level frameworks such as Engine, Socket.IO's realtime core.
* [WebScoket-Node](https://github.com/theturtle32/WebSocket-Node) - A WebSocket Implementation for Node.JS (Draft -08 through the final RFC 6455)
* [ws](https://github.com/websockets/ws) - Simple to use, fast and thoroughly tested WebSocket client and server.

### Network : DNS
* [multicast-dns](https://github.com/mafintosh/multicast-dns) - Low level multicast-dns implementation in pure javascript
* [node-dns](https://github.com/tjfontaine/node-dns) - Replacement dns module in pure javascript for node.js
* [dns-packet](https://github.com/mafintosh/dns-packet) - An abstract-encoding compliant module for encoding and decoding DNS packets.

### Network : SSH
* [ssh2](https://github.com/mscdex/ssh2) - SSH2 client and server modules in pure JavaScript.

### Network : SOAP
* [node-soap](https://github.com/vpulim/node-soap) - A SOAP client and server for Node.js.

### Network : Other
* [tough-cookie](https://github.com/salesforce/tough-cookie) - RFC6265 cookies and a cookie jar for Node.js.

## Web Scraping

### Web Scraping : Frameworks
* [apify-eu-b2b-mcp](https://github.com/oriancy/apify-eu-b2b-mcp) - Zero-dependency MIT Node.js CLI and MCP server bridging 6 pure-HTTP Pay-Per-Event Apify Actors (EU KYB, BOAMP/TED public tenders, OFAC/EU/UN sanctions, SEC Form D, FR RGE BTP, EU TARIC duties).
* [webparsy](https://github.com/joseconstela/webparsy) - NodeJS lib and cli for scraping websites using Puppeteer and YAML
* [node-crawler](https://github.com/sylvinus/node-crawler) - Web Crawler/Spider for NodeJS + server-side jQuery
* [node-simplecrawler](https://github.com/cgiffard/node-simplecrawler) - Flexible event driven crawler for node
* [Crawlee](https://github.com/apify/crawlee) - Node.js and TypeScript library that crawls with Cheerio, JSDOM, Playwright and Puppeteer while enhancing them with anti-blocking features, queue, storages and more.
* [Ayakashi](https://github.com/ayakashi-io/ayakashi) - The next generation web scraping framework. Features all the necessary tools to create reliable and maintainable scraping and automation systems.
* [pjscrape](https://github.com/nrabinowitz/pjscrape) - A web-scraping framework written in Javascript, using PhantomJS and jQuery
* [spider-nodejs](https://github.com/spider-rs/spider-nodejs) - Node.js bindings to the Rust spider crawler for crawling sites and collecting pages concurrently

### Web Scraping : Tools
* [EasySpider](https://github.com/NaiboWang/EasySpider) - A visual no-code web crawler and spider.

## Anti-Detection

### Anti-Detection : Challenge Solving
* [pupflare](https://github.com/unixfox/pupflare) - A webpage proxy that requests through Chromium to pass Cloudflare challenges.

### Anti-Detection : Stealth Browsers
* [rebrowser-patches](https://github.com/rebrowser/rebrowser-patches) - Collection of patches for puppeteer and playwright to avoid automation leaks.
* [OpenBrowser](https://github.com/sheying2013/OpenBrowser) - Local fingerprint browser with multi-profile isolation, proxy and fingerprint control.
* [patchright](https://github.com/Kaliiiiiiiiii-Vinyzu/patchright) - Undetected version of the Playwright testing and automation framework.

### Anti-Detection : HTTP Client with Impersonation
* [node-wreq](https://github.com/StopMakingThatBigFace/node-wreq) - Node.js (ESM/CJS) HTTP client with native TLS/HTTP2 browser impersonation, JA3/JA4 control and WebSocket support.
* [browsersmith](https://github.com/jverneuer/browsersmith) - Browser-identical HTTP client for Node.js: byte-accurate TLS (JA3/JA4), HTTP/2 and header-order fingerprints of Chrome, Firefox and Safari, with SOCKS5 proxy and cookie support
* [got-scraping](https://github.com/apify/got-scraping) - HTTP client made for scraping, based on got.
* [CycleTLS](https://github.com/Danny-Dasilva/CycleTLS) - Spoof TLS and JA3 fingerprints from Go and JavaScript.

### Anti-Detection : Fingerprint Impersonation
* [fingerprint-suite](https://github.com/apify/fingerprint-suite) - Browser fingerprinting tools for anonymizing scrapers.

## HTML/XML Parsing

### HTML/XML Parsing : General
* [parse5](https://github.com/inikulin/parse5) - WHATWG HTML5 specification-compliant, fast and ready for production HTML parsing/serialization toolset for Node and io.js
* [htmlparser2](https://github.com/fb55/htmlparser2) - forgiving html and xml parser
* [sax-js](https://github.com/isaacs/sax-js) - A sax style parser for JS
* [cheerio](https://github.com/cheeriojs/cheerio) - Fast, flexible, and lean implementation of core jQuery designed specifically for the server
* [jsdom](https://github.com/jsdom/jsdom) - A JavaScript implementation of various web standards, for use with Node.js.
* [node-html-parser](https://github.com/taoqf/node-html-parser) - A very fast HTML parser generating a simplified DOM.
* [css-select](https://github.com/fb55/css-select) - A CSS selector compiler and engine.
* [xml2js](https://github.com/Leonidas-from-XIV/node-xml2js) - XML to JavaScript object converter.
* [fast-xml-parser](https://github.com/NaturalIntelligence/fast-xml-parser) - Validate, parse and build XML rapidly.
* [linkedom](https://github.com/WebReflection/linkedom) - A triple-linked-list based DOM implementation.
* [happy-dom](https://github.com/capricorn86/happy-dom) - A JavaScript implementation of a web browser without its graphical interface.
* [xpath](https://github.com/goto100/xpath) - DOM 3 XPath implementation and helper for Node.js.
* [domutils](https://github.com/fb55/domutils) - Utilities for working with htmlparser2's DOM.

### HTML/XML Parsing : Sanitizing
* [js-xss](https://github.com/leizongmin/js-xss) - Sanitize untrusted HTML (to prevent XSS) with a configuration specified by a Whitelist.
* [DOMPurify](https://github.com/cure53/DOMPurify) - A DOM-only, super-fast, tolerant XSS sanitizer.

### HTML/XML Parsing : Metadata
* [openGraphScraper](https://github.com/jshemas/openGraphScraper) - Node.js scraper for Open Graph and other page metadata.
* [metascraper](https://github.com/microlinkhq/metascraper) - Scrape metadata from any URL using Open Graph, JSON-LD and other formats.
* [surgeon](https://github.com/gajus/surgeon) - Declarative DOM extraction expression evaluator

## Content Extraction

*Libraries for extracting web contents.*

* [node-read](https://github.com/bndr/node-read) - Get Readable Content from any page. Based on Arc90's readability project using cheerio engine.
* [ImageResolver](https://github.com/mauricesvay/ImageResolver) - Does its best to determine the main image on a URL without loading all images.
* [magpie-html](https://github.com/Anonyfox/magpie-html) - Extracts article text, page metadata and RSS/Atom/JSON feeds from HTML, in Node.js and the browser.
* [linkpeek](https://github.com/thegruber/linkpeek) - Extracts Open Graph, Twitter Card and JSON-LD link-preview metadata from a URL by streaming only the document head.
* [website-scraper](https://github.com/website-scraper/node-website-scraper) - Download a website to a local directory, including CSS, images and JavaScript.
* [single-file-cli](https://github.com/gildas-lormeau/single-file-cli) - CLI tool for saving a faithful copy of a complete web page in a single HTML file.
* [readability](https://github.com/mozilla/readability) - A standalone version of the readability library.
* [article-extractor](https://github.com/extractus/article-extractor) - Extracts article content from a given URL.
* [html-to-text](https://github.com/html-to-text/node-html-to-text) - Advanced HTML to text converter.

## Browser Automation

* [phantomjs](https://github.com/ariya/phantomjs) - Scriptable Headless WebKit.
* [slimerjs](https://github.com/laurentj/slimerjs) - A PhantomJS-like tool running Gecko.
* [casperjs](https://github.com/n1k0/casperjs) - Navigation scripting & testing utility for PhantomJS and SlimerJS.
* [zombie](https://github.com/assaf/zombie) - Insanely fast, full-stack, headless browser testing using node.js.
* [headless-chrome-crawler](https://github.com/yujiosaka/headless-chrome-crawler) - Distributed crawler powered by Headless Chrome
* [puppeteer-recorder](https://github.com/checkly/puppeteer-recorder) - Puppeteer recorder is a Chrome extension that records your browser interactions and generates a Puppeteer script.
* [wendigo](https://github.com/angrykoala/wendigo) - Test-oriented headless browser, built on top of Puppeteer.
* [Figranium](https://github.com/figranium/browsers) - Dockerized browser automation platform built on Playwright that lets you visually build and run browser tasks using modular action blocks and execute them via API

### Browser Automation : Drivers
* [puppeteer](https://github.com/GoogleChrome/puppeteer) - Puppeteer is a Node library which provides a high-level API to control headless Chrome or Chromium over the DevTools Protocol. It can also be configured to use full (non-headless) Chrome or Chromium.
* [Playwright](https://github.com/microsoft/playwright) - Node.js library to automate Chromium, Firefox and WebKit with a single API
* [chrome-remote-interface](https://github.com/cyrus-and/chrome-remote-interface) - Chrome Debugging Protocol interface for Node.js.

### Browser Automation : Tools
* [browserless](https://github.com/microlinkhq/browserless) - The headless Chrome/Chromium driver on top of Puppeteer.
* [ghost-cursor](https://github.com/Xetera/ghost-cursor) - Generate human-like mouse movements with Puppeteer or Playwright.
* [chrome-launcher](https://github.com/GoogleChrome/chrome-launcher) - Launch Google Chrome with ease from Node.

## Text Processing

*Libraries for parsing and manipulating plain texts.*

### Text Processing : General
* [string.js](https://github.com/jprichardson/string.js) - Extra JavaScript string methods.
* [accounting.js](https://github.com/openexchangerates/accounting.js) - A lightweight JavaScript library for number, money and currency formatting - fully localisable, zero dependencies.

### Text Processing : Regular Expressions
* [re2](https://github.com/uhop/node-re2) - Bindings for RE2, a fast and safe alternative to the backtracking RegExp engine.
* [regexp-tree](https://github.com/DmitrySoshnikov/regexp-tree) - Regular expressions processor in JavaScript.

### Text Processing : Format Validation
* [validator.js](https://github.com/validatorjs/validator.js) - String validation and sanitization.

### Text Processing : Text Similarity
* [leven](https://github.com/sindresorhus/leven) - Measure the difference between two strings with the fastest Levenshtein distance algorithm.
* [fast-levenshtein](https://github.com/hiddentao/fast-levenshtein) - Efficient Levenshtein distance implementation.
* [Fuse](https://github.com/krisk/Fuse) - Lightweight fuzzy-search in JavaScript.

### Text Processing : Transliteration
* [transliteration](https://github.com/dzcpy/transliteration) - UTF-8 to ASCII transliteration and slugify module.

### Text Processing : Character Encoding
* [iconv-lite](https://github.com/ashtuchkin/iconv-lite) - Convert character encodings in pure JavaScript.
* [encoding.js](https://github.com/polygonplanet/encoding.js) - Convert and detect character encodings in JavaScript.

### Text Processing : Slugify
* [slugify](https://github.com/simov/slugify) - Slugifies a string.

### Text Processing : General Parser
* [chevrotain](https://github.com/Chevrotain/chevrotain) - Parser building toolkit for JavaScript.

### Text Processing : Human Names
* [humanparser](https://github.com/ralyodio/humanparser) - Parse a human name string into salutation, first name, last name and suffix.

### Text Processing : Phone Number
* [libphonenumber-js](https://github.com/catamphetamine/libphonenumber-js) - A simpler and smaller rewrite of Google's libphonenumber.

### Text Processing : Date and Time
* [chrono-node](https://github.com/wanasit/chrono) - A natural language date parser in JavaScript.

### Text Processing : HTML Entities
* [he](https://github.com/mathiasbynens/he) - A robust HTML entity encoder/decoder written in JavaScript.
* [entities](https://github.com/fb55/entities) - Encode and decode HTML and XML entities.

### Text Processing : Money
* [money.js](https://github.com/openexchangerates/money.js) - Simple and tiny JavaScript library for realtime currency conversion and exchange rate calculation, from any currency, to any currency.

### Text Processing : Color
* [chroma.js](https://github.com/gka/chroma.js) - JavaScript library for all kinds of color manipulations.
* [color](https://github.com/harthur/color) - JavaScript color conversion and manipulation library.
* [TinyColor](https://github.com/bgrins/TinyColor) - Fast, small color manipulation and conversion for JavaScript.

### Text Processing : User Agent
* [UAParser.js](https://github.com/faisalman/ua-parser-js) - Lightweight JavaScript-based User-Agent string parser. Supports browser & node.js environment. 
* [isbot](https://github.com/omrilotan/isbot) - Detect bots, crawlers and spiders by user agent.

### Text Processing : robots.txt
* [robots-parser](https://github.com/samclarke/robots-parser) - Node.js robots.txt parser with support for wildcards and crawl-delay.

### Text Processing : Semantic Version
* [node-semver](https://github.com/npm/node-semver) - The semver parser for node

## Natural Language Processing

*Libraries for working with human languages.*

### Natural Language Processing : General
* [natural](https://github.com/NaturalNode/natural) - general natural language facilities for node
* [compromise](https://github.com/spencermountain/compromise) - Modest natural-language processing.
* [Hanzi](https://github.com/nieldlr/Hanzi) - HanziJS is a Chinese character and NLP module for Chinese language processing for Node.js
* [salient](https://github.com/nyxtom/salient) - Machine Learning, Natural Language Processing and Sentiment Analysis Toolkit for Node.js
* [node-summary](https://github.com/jbrooksuk/node-summary) - Node module that summarizes text using a naive summarization algorithm
* [talisman](https://github.com/Yomguithereal/talisman) - Fuzzy matching, information retrieval and NLP building blocks for JavaScript.

### Natural Language Processing : Stemmer
* [snowball-js](https://github.com/fortnightlabs/snowball-js) - javascript implementation of the popular snowball word stemming nlp algorithm
* [porter-stemmer](https://github.com/jedp/porter-stemmer) - Martin Porter's stemmer for node.js
* [Porter-Stemmer](https://github.com/kristopolous/Porter-Stemmer) - A Javascript Implementation of the Porter Stemmer
* [lunr-languages](https://github.com/MihaiValentin/lunr-languages) - a collection of languages stemmers and stopwords for Lunr Javascript library

### Natural Language Processing : Language Detection
* [franc](https://github.com/wooorm/franc) - Natural language detection
* [guessLanguage.js](https://github.com/richtr/guessLanguage.js) - A natural language detection library based on trigram statistical analysis for Node.js

## Structured Formats

*Libraries for parsing and manipulating specific text formats.*

### Structured Formats : General
* [jBinary](https://github.com/jDataView/jBinary) - High-level I/O (loading, parsing, manipulating, serializing, saving) for binary files with declarative syntax for describing file types and data structures.
* [binary-parser](https://github.com/Keichi/binary-parser) - A blazing-fast declarative parser builder for binary data.

### Structured Formats : Document Conversion
* [turndown](https://github.com/mixmark-io/turndown) - An HTML to Markdown converter written in JavaScript.

### Structured Formats : Office
* [js-xlsx](https://git.sheetjs.com/sheetjs/sheetjs) - XLSX / XLSM / XLSB / XLS / SpreadsheetML (Excel Spreadsheet) / ODS parser and writer
* [mammoth](https://github.com/mwilliamson/mammoth.js) - Convert Word documents to HTML.
* [docx](https://github.com/dolanmiu/docx) - Easily generate and modify .docx files with JavaScript.

### Structured Formats : PDF
* [pdf.js](https://github.com/mozilla/pdf.js) - PDF reader in JavaScript, with text extraction in Node.
* [unpdf](https://github.com/unjs/unpdf) - PDF extraction and rendering across all JavaScript runtimes.

### Structured Formats : CSV
* [BabyParse](https://github.com/Rich-Harris/BabyParse) - Fast and reliable CSV parser based on Papa Parse. Papa Parse is for the browser, Baby Parse is for Node.js.
* [supacsv](https://github.com/CyrusNuevoDia/supacsv) - Fast CSV and TSV library for JavaScript.
* [PapaParse](https://github.com/mholt/PapaParse) - Fast and powerful CSV parser for the browser and Node.js.
* [node-csv](https://github.com/adaltas/node-csv) - Full featured CSV parser with a simple API.
* [fast-csv](https://github.com/C2FO/fast-csv) - CSV parser and formatter for node.

### Structured Formats : Markdown
* [markdown-it](https://github.com/markdown-it/markdown-it) - Markdown parser, done right. 100% CommonMark support, extensions, syntax plugins & high speed
* [remark](https://github.com/remarkjs/remark) - Markdown processor powered by plugins.

### Structured Formats : YAML
* [JS-YAML](https://github.com/nodeca/js-yaml) - JavaScript YAML parser and dumper. Very fast.

### Structured Formats : TOML
* [smol-toml](https://github.com/squirrelchat/smol-toml) - A small, fast and correct TOML 1.1 parser and serializer.

### Structured Formats : RDF
* [N3.js](https://github.com/rdfjs/N3.js) - Lightning fast, spec-compatible, streaming RDF for JavaScript.

### Structured Formats : HDF5
* [h5wasm](https://github.com/usnistgov/h5wasm) - A WebAssembly HDF5 reader/writer library.

### Structured Formats : JSON
* [json3](https://github.com/bestiejs/json3) - A modern JSON implementation compatible with nearly all JavaScript platforms.
* [JSONPath](https://github.com/JSONPath-Plus/JSONPath) - Query JSON with JSONPath.
* [jsonata](https://github.com/jsonata-js/jsonata) - JSON query and transformation language.

### Structured Formats : Image Files
* [exif-js](https://github.com/exif-js/exif-js) - JavaScript library for reading EXIF image metadata
* [ExifReader](https://github.com/mattiasw/ExifReader) - A JavaScript EXIF info parser.
* [image-size](https://codeberg.org/image-size/image-size) - Node.js module for detecting image dimensions from a file or buffer.

### Structured Formats : CSS
* [parse-css](https://github.com/tabatkins/parse-css) - Standards-based CSS Parser
* [parser-lib CSS parser](https://github.com/CSSLint/parser-lib) - The ParserLib CSS parser is a CSS3 SAX-inspired parser written in JavaScript. By default, the parser only deals with standard CSS syntax and doesn't do validation (checking of property names and values).

### Structured Formats : Atom/RSS
* [node-feedparser](https://github.com/danmactough/node-feedparser) - Robust RSS, Atom, and RDF feed parsing in Node.js
* [rss-parser](https://github.com/rbren/rss-parser) - A lightweight RSS parser for Node and the browser.

### Structured Formats : SQL
* [SQL Parser](https://github.com/forward/sql-parser) - SQL Parser is a lexer, grammar and parser for SQL written in JS. Currently it is only capable of parsing fairly basic SELECT queries.

### Structured Formats : Protobuf
* [protobuf.js](https://github.com/protobufjs/protobuf.js) - High-performance Protocol Buffers for JavaScript.

### Structured Formats : MessagePack
* [msgpackr](https://github.com/kriszyp/msgpackr) - Ultra-fast MessagePack implementation with extensions.
* [msgpack-javascript](https://github.com/msgpack/msgpack-javascript) - MessagePack for JavaScript, published as @msgpack/msgpack.

### Structured Formats : BSON
* [js-bson](https://github.com/mongodb/js-bson) - BSON parser for node and browser.

### Structured Formats : CBOR
* [cbor-x](https://github.com/kriszyp/cbor-x) - Ultra-fast CBOR encoder/decoder with extensions.

### Structured Formats : Microformats
* [microformats-parser](https://github.com/microformats/microformats-parser) - A JavaScript microformats parser for the browser.

### Structured Formats : File Type Detection
* [file-type](https://github.com/sindresorhus/file-type) - Detect the file type of a file, stream, or data.
* [magic-bytes](https://github.com/LarsKoelpin/magic-bytes) - Detect file types from their magic bytes.

### Structured Formats : MIME Types
* [whatwg-mimetype](https://github.com/jsdom/whatwg-mimetype) - Parses and serializes MIME type strings.

### Structured Formats : Geospatial Data
* [turf](https://github.com/Turfjs/turf) - A modular geospatial engine written in JavaScript.

### Structured Formats : Calendar and Contact Data
* [ical.js](https://github.com/kewisch/ical.js) - Parser for iCalendar (RFC 5545) and vCard (RFC 6350).

### Structured Formats : Torrent
* [parse-torrent](https://github.com/feross/parse-torrent) - Parse a torrent identifier (magnet uri, .torrent file, info hash)

### Structured Formats : Netscape Bookmarks
* [node-bookmarks-parser](https://github.com/calibr/node-bookmarks-parser) - Parses Firefox/Chrome HTML bookmarks files

### Structured Formats : Email
* [mailparser](https://github.com/andris9/mailparser) - Decode mime formatted e-mails
* [postal-mime](https://github.com/postalsys/postal-mime) - Email parser for browser and serverless environments.

## Data Serialization
* [superjson](https://github.com/blitz-js/superjson) - Safely serialize JavaScript expressions to a superset of JSON.
* [devalue](https://github.com/Rich-Harris/devalue) - Serialize values that JSON.stringify cannot handle.
* [serialize-javascript](https://github.com/yahoo/serialize-javascript) - Serialize JavaScript to a superset of JSON.

## Concurrency

* [nexpect](https://github.com/nodejitsu/nexpect) - spawn and control child processes in node.js with ease
* [respawn](https://github.com/mafintosh/respawn) - Spawn a process and restart it if it crashes
* [node-webworker](https://github.com/pgriess/node-webworker) - A WebWorkers implementation for NodeJS
* [socket.io](https://github.com/socketio/socket.io) - Realtime application framework (Node.JS server)
* [engine.io](https://github.com/socketio/engine.io) - Engine.IO is the implementation of transport-based cross-browser/cross-device bi-directional communication layer for Socket.IO
* [async](https://github.com/caolan/async) - Async utilities for node and the browser
* [p-limit](https://github.com/sindresorhus/p-limit) - Run multiple promise-returning and async functions with limited concurrency.
* [p-queue](https://github.com/sindresorhus/p-queue) - Promise queue with concurrency control.
* [piscina](https://github.com/piscinajs/piscina) - A fast, efficient Node.js worker thread pool implementation.
* [workerpool](https://github.com/josdejong/workerpool) - Offload tasks to a pool of workers on node.js and in the browser.

## URL and Network Address

*Libraries for parsing/modifying URLs and network addresses.*

### URL and Network Address : URL
* [query-string](https://github.com/sindresorhus/query-string) - Parse and stringify URL query strings.
* [URI.js](https://github.com/medialize/URI.js/) - Javascript URL mutation library.
* [jsurl](https://github.com/Mikhus/jsurl) - Lightweight URL manipulation with JavaScript.
* [arg.js](https://github.com/stretchr/arg.js) - Lightweight URL argument and parameter parser

### URL and Network Address : Network Address
* [node-ip](https://github.com/indutny/node-ip) - IP address tools for node.js
* [ip-address](https://github.com/beaugunderson/ip-address) - A library for parsing and manipulating IPv6 (and v4) addresses in JavaScript
* [ipaddr.js](https://github.com/whitequark/ipaddr.js) - IP address manipulation library in JavaScript.

### URL and Network Address : Domain Names
* [tldts](https://github.com/remusao/tldts) - Extract domains, subdomains and public suffixes from URLs and hostnames.

## Proxy Tools
* [proxy-scraper](https://github.com/sunny9577/proxy-scraper) - A proxy scraper that collects and publishes public proxy lists.
* [proxy-agents](https://github.com/TooTallNate/proxy-agents) - Node.js HTTP proxy agents monorepo.

## Proxy Server

* [toxy](https://github.com/h2non/toxy) - Hackable HTTP proxy to simulate server failure scenarios and unexpected network conditions
* [proxy-chain](https://github.com/apifytech/proxy-chain) - Node.js implementation of a proxy server (think Squid) with support for SSL, authentication and upstream proxy chaining
* [proxlane](https://github.com/proxlane/proxlane) - Self-hosted gateway in front of scraping APIs (ScraperAPI, ScrapingBee, Scrapfly, Bright Data) with automatic failover and block-page detection
* [http-proxy-middleware](https://github.com/chimurai/http-proxy-middleware) - One-liner Node.js http-proxy middleware.
* [whistle](https://github.com/avwo/whistle) - HTTP, HTTP/2, HTTPS and WebSocket debugging proxy.

## Whois
* [node-whois](https://github.com/FurqanSoftware/node-whois) - A simple WHOIS client for NodeJS.

## Geolocation
* [geoip-lite](https://github.com/geoip-lite/node-geoip) - Native Node.js implementation of MaxMind's GeoIP API.

## Storage
* [minio-js](https://github.com/minio/minio-js) - MinIO client SDK for JavaScript, S3-compatible object storage.

## Data Structure Validation
* [ajv](https://github.com/ajv-validator/ajv) - The fastest JSON schema validator.
* [joi](https://github.com/hapijs/joi) - The most powerful data validation library for JS.

## Other JavaScript Lists

* [awesome-javascript](https://github.com/sorrycc/awesome-javascript) - general purpose curated list of awesome JavaScript packages
