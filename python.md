# Python Web Scraping

This list contains python libraries related to web scraping and data processing

## Contents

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
* [Account Management](#account-management)
* [Proxy Tools](#proxy-tools)
* [Proxy Server](#proxy-server)
* [Whois](#whois)
* [JavaScript Engine](#javascript-engine)
* [Geolocation](#geolocation)
* [Storage](#storage)
* [Data Structure Validation](#data-structure-validation)
* [Network Server Framework](#network-server-framework)
* [Other Python Lists](#other-python-lists)

## Network

### Network : HTTP Client

See also: [HTTP Client with Impersonation](#anti-detection--http-client-with-impersonation).

* [requests](https://github.com/kennethreitz/requests) - network library
* [pycurl](https://github.com/pycurl/pycurl) - network library (binding to [libcurl](http://curl.haxx.se/libcurl/))
* [urllib3](https://github.com/shazow/urllib3) - Python HTTP library with thread-safe connection pooling, file post support, sanity friendly, and more.
* [httplib2](https://github.com/httplib2/httplib2) - Small, fast HTTP client library. Features persistent connections, cache, and Google App Engine support.
* [Unirest for Python](https://github.com/Mashape/unirest-python) - Unirest is a set of lightweight HTTP libraries available in multiple languages
* [httpx](https://github.com/encode/httpx) - HTTPX is a fully featured HTTP client library for Python 3. It includes an integrated command line client, has support for both HTTP/1.1 and HTTP/2, and provides both sync and async APIs.
* [httpx2](https://github.com/pydantic/httpx2) - Fork of HTTPX; the same client, maintained by Pydantic.
* [niquests](https://github.com/jawah/niquests) - Requests-compatible HTTP client with HTTP/2, HTTP/3 and async support.
* [treq](https://github.com/dreid/treq) - requests like API (twisted based)
* [aiohttp](https://github.com/KeepSafe/aiohttp) - http client/server for asyncio (PEP-3156)
* [httpcore](https://github.com/encode/httpcore) - Low-level HTTP transport with sync and async connection pools, the layer HTTPX is built on.
* [MechanicalSoup](https://github.com/hickford/MechanicalSoup) - A Python library for automating interaction with websites.
* [mechanize](https://github.com/python-mechanize/mechanize) - Stateful programmatic web browsing.

### Network : HTTP/2
* [h2](https://github.com/python-hyper/h2) - Pure-Python HTTP/2 protocol implementation

### Network : TLS/SSL
* [pyOpenSSL](https://github.com/pyca/pyopenssl) - A Python wrapper around the OpenSSL library
* [tlslite-ng](https://github.com/tomato42/tlslite-ng) - TLS implementation in pure python
* [certifi](https://github.com/certifi/python-certifi) - Curated collection of root certificates for validating TLS connections.

### Network : SOCKS
* [PySocks](https://github.com/Anorov/PySocks) - Updated and actively maintained version of SocksiPy, with bug fixes and extra features. Acts as a drop-in replacement to the socket module.

### Network : Packets
* [dpkt](https://github.com/kbandla/dpkt) - fast, simple packet creation / parsing, with definitions for the basic TCP/IP protocols
* [scapy](https://github.com/secdev/scapy) - powerful Python-based interactive packet manipulation program and library
* [impacket](https://github.com/SecureAuthCorp/impacket/) - low-level programmatic access to the packets of network protocols

### Network : WebSocket
Libraries for working with WebSocket.

* [WebSocket-for-Python](https://github.com/Lawouach/WebSocket-for-Python) - WebSocket client and server library for Python 2 and 3 as well as PyPy.
* [websockets](https://github.com/python-websockets/websockets) - A library for building WebSocket servers and clients with a focus on correctness and simplicity.
* [autobahn-python](https://github.com/crossbario/autobahn-python) - WebSocket & WAMP for Python on Twisted and asyncio
* [websocket-client](https://github.com/websocket-client/websocket-client) - Low-level WebSocket client library with sync and async APIs.
* [python-socketio](https://github.com/miguelgrinberg/python-socketio) - Socket.IO client and server with sync and asyncio backends.
* [httpx-ws](https://github.com/frankie567/httpx-ws) - WebSocket support for HTTPX, adding ws:// and wss:// connections to its client.

### Network : DNS
* [dnspython](https://github.com/rthalley/dnspython) - a powerful DNS toolkit for python
* [pycares](https://github.com/saghul/pycares) -  interface to c-ares. c-ares is a C library that performs DNS requests and name resolutions asynchronously

### Network : SSH
* [paramiko](https://github.com/paramiko/paramiko) - Native Python SSHv2 protocol library.
* [netmiko](https://github.com/ktbyers/netmiko) - Simplifies Paramiko SSH connections to network devices across vendors.

### Network : SOAP
* [python-zeep](https://github.com/mvantellingen/python-zeep) - SOAP client that builds Python bindings from a WSDL definition.

## Web Scraping

### Web Scraping : Frameworks
* [scrapy](https://github.com/scrapy/scrapy) - web-scraping framework (twisted based).
* [pyspider](https://github.com/binux/pyspider) - A powerful spider system.
* [autoscraper](https://github.com/alirezamika/autoscraper) - A smart, automatic and lightweight web scraper
* [ruia](https://github.com/howie6879/ruia) - Async Python 3.6+ web scraping micro-framework based on asyncio
* [cola](https://github.com/chineking/cola) - A distributed crawling framework.
* [frontera](https://github.com/scrapinghub/frontera) - A scalable frontier for web crawlers
* [dude](https://github.com/roniemartinez/dude) - A simple framework for writing web scrapers using decorators.
* [ScrapeGraphAI](https://github.com/ScrapeGraphAI/Scrapegraph-ai) - Web scraping framework that uses AI for extracting data
* [Crawl4AI](https://github.com/unclecode/crawl4ai) - web crawler and scraper
* [spider-py](https://github.com/spider-rs/spider-py) - Python bindings to the Rust spider crawler, with concurrent crawling and optional headless Chrome
* [scrapling](https://github.com/D4Vinci/Scrapling) - An adaptive scraping framework whose selectors relocate elements after page changes, with stealth fetchers and spiders.
* [gain](https://github.com/elliotgao2/gain) - Async crawling framework built on asyncio.
* [feapder](https://github.com/Boris-code/feapder) - Crawler framework with scheduling, pipelines and distributed support.
* [grab](https://github.com/lorien/grab) - Web scraping framework with a network layer, lxml parsing and an async API.
* [OpenWPM](https://github.com/openwpm/OpenWPM) - Browser-based crawler for web privacy measurement, driven by a command-line tool.
* [icrawler](https://github.com/hellock/icrawler) - Multithreaded image crawler framework with built-in search-engine crawlers.
* [netweir](https://github.com/netweir/netweir) - Scrapy-style crawler with a Rust core, browser-grade TLS and HTTP/2 impersonation, and a real Chrome fallback.
* [ww-scraper](https://github.com/WWIntegrations/ww-scraper) - Scraper and crawler with ready scrapers for job postings, OpenStreetMap places, shop products and company contacts, plus datasets, queues and a local HTTP API; reads pages only where robots.txt allows.

### Web Scraping : Tools
* [portia](https://github.com/scrapinghub/portia) - Visual scraping for Scrapy.
* [restkit](https://github.com/benoitc/restkit) - HTTP resource kit for Python. It allows you to easily access to HTTP resource and build objects around it.
* [requests-html](https://github.com/kennethreitz/requests-html) - Pythonic HTML Parsing for Humans.
* [ScrapydWeb](https://github.com/my8100/scrapydweb) - A full-featured web UI for Scrapyd cluster management, which supports Scrapy Log Analysis & Visualization, Auto Packaging, Timer Tasks, Email Notice and so on.
* [Starbelly](https://github.com/HyperionGray/starbelly) - Starbelly is a user-friendly and highly configurable web crawler front end.
* [Gerapy](https://github.com/Gerapy/Gerapy) - Distributed Crawler Management Framework Based on Scrapy, Scrapyd, Django and Vue.js
* [crawler-buddy](https://github.com/rumca-js/crawler-buddy) - Crawling server, provides crawl information via JSON interface
* [python-proxy-headers](https://github.com/proxymesh/python-proxy-headers) - extensions for popular libraries to better handle proxy headers 
* [toapi](https://github.com/elliotgao2/toapi) - Turns a web page into a JSON API by parsing it with selectors.
* [vcrpy](https://github.com/kevin1024/vcrpy) - Records HTTP interactions to cassettes and replays them in tests.
* [tenacity](https://github.com/jd/tenacity) - Retry library with configurable backoff and stop policies.
* [mirage](https://github.com/millennialdreamer/mirage) - Anti-detection hardening and soft-ban early-warning radar for Python scrapers
* [CamouFlow](https://github.com/Tort1k558/Camouflow) - Windows desktop app that records scraping tasks by mouse, runs them across browser profiles and saves tables, with Python steps for the rest.

### Web Scraping : Path Discovery
* [dirsearch](https://github.com/maurosoria/dirsearch) - Web path scanner that enumerates directories and files on a target site.

## Anti-Detection

### Anti-Detection : Captcha Solving
* [unicaptcha](https://github.com/lorien/unicaptcha) - Universal Python interface to multiple captcha solving services
* [captcha_solver](https://github.com/lorien/captcha_solver) - Universal python API to captcha solving services
* [unicaps](https://github.com/sergey-scat/unicaps) - a unified Python API for CAPTCHA solving services
* [ddddocr](https://github.com/sml2h3/ddddocr) - OCR captcha recognition, including slide puzzles.
* [captcha-recognizer](https://github.com/chenwei-zhao/captcha-recognizer) - Recognises slider captchas locally and serves recognition over an API.
* [playwright-captcha](https://github.com/techinz/playwright-captcha) - Captcha solving for Playwright, covering Turnstile, IUAM and reCAPTCHA through clicks or a solving API.
* [cnn_for_captcha](https://github.com/anexplore/cnn_for_captcha) - Deep-learning recognition for image captchas: text, slider, rotation and object variants.

### Anti-Detection : Challenge Solving
* [cloudscraper](https://github.com/venomous/cloudscraper) - A Python module to bypass Cloudflare's anti-bot page.
* [FlareSolverr](https://github.com/FlareSolverr/FlareSolverr) - Proxy server that solves Cloudflare challenges on behalf of the client.
* [Turnstile-Solver](https://github.com/Theyka/Turnstile-Solver) - Solves Cloudflare Turnstile locally with a patched browser.
* [CF-Clearance-Scraper](https://github.com/Xewdy444/CF-Clearance-Scraper) - Scrapes the cf_clearance cookie from sites that issue Cloudflare challenges.
* [Turnstile-Solver-NEW](https://github.com/D3-vin/Turnstile-Solver-NEW) - Local REST API that drives a real browser through Turnstile and IUAM challenges, returning tokens and cf_clearance cookies.

### Anti-Detection : Stealth Browsers
* [CloakBrowser](https://github.com/CloakHQ/CloakBrowser) - Stealth Chromium with source-level fingerprint patches, shipped as a Playwright drop-in.
* [nodriver](https://github.com/ultrafunkamsterdam/nodriver) - Async Chrome automation over CDP without chromedriver, successor to undetected-chromedriver.
* [undetected-chromedriver](https://github.com/ultrafunkamsterdam/undetected-chromedriver) - Selenium ChromeDriver patched to avoid detection.
* [patchright-python](https://github.com/Kaliiiiiiiiii-Vinyzu/patchright-python) - Stealth fork of Playwright for Python with patched fingerprints.
* [zendriver](https://github.com/cdpdriver/zendriver) - Undetectable async browser automation over CDP, a fork of nodriver.
* [CloakBrowser-Manager](https://github.com/CloakHQ/CloakBrowser-Manager) - Web-based browser profile manager for CloakBrowser, with isolated profiles and unique fingerprints.

### Anti-Detection : HTTP Client with Impersonation
* [curl cffi](https://github.com/lexiforest/curl_cffi) - curl-impersonate fork via cffi
* [gakido](https://github.com/HappyHackingSpace/gakido) - The hungry ghost, HTTP client focused on browser impersonation; reproduces real browser TLS (JA3/JA4) and HTTP/2 fingerprints via an optional Go + uTLS backend. 96 browser profiles, sync and async.
* [primp](https://github.com/deedy5/primp) - Rust-backed HTTP client that impersonates browser TLS and HTTP/2 fingerprints.
* [tls-client](https://github.com/FlorianREGAZ/Python-Tls-Client) - Python bindings to a TLS client that mimics browser fingerprints.
* [wreq-python](https://github.com/0x676e67/wreq-python) - HTTP client that impersonates browser TLS and HTTP/2 fingerprints.
* [Stealth-Requests](https://github.com/jpjacobpadilla/Stealth-Requests) - Undetected web-scraping library with seamless HTML parsing.
* [mimicry](https://github.com/roachadam/mimicry) - Go HTTP client with a Python SDK (`mimicry-http`) that reproduces Chrome, Firefox and Safari TLS, HTTP/2, HTTP/3 and header order.

### Anti-Detection : Fingerprint Impersonation
* [browserforge](https://github.com/daijro/browserforge) - Generates browser headers and fingerprints that match real browsers.

## HTML/XML Parsing

### HTML/XML Parsing : General
* [lxml](https://github.com/lxml/lxml/) - effective HTML/XML processing library. Supports XPATH. Written in C.
* [cssselect](https://github.com/scrapy/cssselect) - working with DOM tree with CSS selectors
* [pyquery](https://github.com/gawel/pyquery) - working with DOM tree with jQuery-like selectors
* [BeautifulSoup](http://www.crummy.com/software/BeautifulSoup/bs4/doc/) - slow HTML/XMl processing library, written in pure python
* [html5lib](https://github.com/html5lib/html5lib-python) - builds DOM of HTML/XML document according to [WHATWG spec](http://www.whatwg.org/). That spec is used in all modern browsers.
* [brutefeedparser](https://github.com/rumca-js/brutefeedparser) - parsing of RSS/ATOM feeds.
* [MarkupSafe](https://github.com/mitsuhiko/markupsafe) - Implements a XML/HTML/XHTML Markup safe string for Python.
* [xmltodict](https://github.com/martinblech/xmltodict) - Working with XML feel like you are working with JSON.
* [xhtml2pdf](https://github.com/chrisglass/xhtml2pdf) - HTML/CSS to PDF converter.
* [untangle](https://github.com/stchris/untangle) - Converts XML documents to Python objects for easy access.
* [hodor](https://github.com/CompileInc/hodor) - Configuration driven wrapper around lxml and cssselect.
* [chopper](https://github.com/jurismarches/chopper) - Tool to extract a part from HTML page with corresponding CSS rules and preserving correct HTML.
* [selectolax](https://github.com/rushter/selectolax) - Python bindings to Modest engine (fast HTML5 parser with CSS selectors).
* [parsel](https://github.com/scrapy/parsel) - Lets you extract data from XML/HTML documents using XPath or CSS selectors.
* [html5-parser](https://github.com/kovidgoyal/html5-parser) - Fast C based HTML 5 parsing for python.
* [gazpacho](https://github.com/maxhumber/gazpacho/) - A simple, fast, and modern web scraping library. 
* [justhtml](https://github.com/EmilStenstrom/justhtml) - A pure Python HTML5 parser that sanitizes untrusted HTML by default.
* [soupsieve](https://github.com/facelessuser/soupsieve) - CSS selector engine used by BeautifulSoup, with a compiled-selector API.

### HTML/XML Parsing : Sanitizing
* [Bleach](https://github.com/mozilla/bleach) - cleaning of HTML (requires html5lib)
* [sanitize](https://github.com/Alir3z4/sanitize) - Bringing sanity to world of messed-up data.

### HTML/XML Parsing : Metadata
* [extruct](https://github.com/scrapinghub/extruct) - A library for extracting embedded metadata from HTML markup.

## Content Extraction
* [micawber](https://github.com/coleifer/micawber) - A small library for extracting rich content from URLs.
* [newspaper](https://github.com/codelucas/newspaper) - News extraction, article extraction and content curation in Python.
* [scrapely](https://github.com/scrapy/scrapely) - Library for extracting structured data from HTML pages. Given some example web pages and the data to be extracted, scrapely constructs a parser for all similar pages.
* [htmldate](https://github.com/adbar/htmldate) - Find creation date using common structural patterns or text-based heuristics.
* [lassie](https://github.com/michaelhelmick/lassie) - Web Content Retrieval for Humans.
* [html2text](https://github.com/Alir3z4/html2text) - Convert HTML to Markdown-formatted text.
* [libextract](https://github.com/datalib/libextract) - Extract data from websites.
* [python-readability](https://github.com/buriy/python-readability) - Fast Python port of arc90's readability tool.
* [sumy](https://github.com/miso-belica/sumy) - A module for automatic summarization of text documents and HTML pages.
* [Haul](https://github.com/vinta/Haul) - An Extensible Image Crawler.
* [WikiTeam](https://github.com/WikiTeam/wikiteam) - Tools for downloading and preserving wikis.
* [linkchecker](https://github.com/wummel/linkchecker) - check links in web documents or full websites
* [python-sitemap](https://github.com/c4software/python-sitemap) - Mini website crawler to make sitemap from a website.
* [trafilatura](https://github.com/adbar/trafilatura) - Gather text and metadata on the Web: Crawling, scraping, extraction, output as CSV, JSON, HTML, MD, TXT, XML.
* [advertools](https://github.com/eliasdabbas/advertools) - A customizable crawler to analyze SEO and content of pages and websites.
* [photon](https://github.com/s0md3v/Photon) - Incredibly fast crawler designed for OSINT
* [extractnet](https://github.com/currentsapi/extractnet) - Machine Learning based content and metadata extraction in Python 3
* [markdownify](https://github.com/matthewwithanm/python-markdownify) - Convert HTML to Markdown, with customizable tag handling.
* [resiliparse](https://github.com/chatnoir-eu/chatnoir-resiliparse) - Fast text and metadata extraction from HTML, with encoding and boilerplate handling.
* [jusText](https://github.com/miso-belica/jusText) - Boilerplate removal that keeps the main text of an HTML page.
* [goose3](https://github.com/goose3/goose3) - Article extraction: main text, images, videos and metadata.
* [newspaper4k](https://github.com/AndyTheFactory/newspaper4k) - Article scraping and curation, maintained fork of newspaper3k.
* [html-text](https://github.com/TeamHG-Memex/html-text) - Extracts text from HTML with the layout preserved.
* [dragnet](https://github.com/dragnet-org/dragnet) - Content extraction and boilerplate removal for article pages.
* [grab-site](https://github.com/ArchiveTeam/grab-site) - Archivist crawler that writes WARC files, with a crawl dashboard.
* [socid-extractor](https://github.com/soxoj/socid-extractor) - Extracts social identifiers from profile pages.
* [zimit](https://github.com/openzim/zimit) - Turns any website into a ZIM archive for offline reading.
* [Pinkerton](https://github.com/dsssssssm/Pinkerton) - Crawls a site's JavaScript files and searches them for secrets such as API keys.
* [TheScrapper](https://github.com/champmq/TheScrapper) - Scrapes emails, phone numbers and social media accounts from a website.

## Browser Automation

### Browser Automation : Drivers
* [selenium](http://selenium-python.readthedocs.io/) - automating real browsers (Chrome, Firefox, Opera, IE)
* [Spynner](https://github.com/makinacorpus/spynner) - wrapper of QtWebKit QtWebKit (requires PyQT)
* [Splinter](https://github.com/cobrateam/splinter) - universal API to browser emulators (selenium webdrivers, django client, zope)
* [Requestium](https://github.com/tryolabs/requestium) - Integration layer between Requests and Selenium for automation of web actions.
* [Splash](https://github.com/scrapinghub/splash) - Lightweight, scriptable browser as a service with an HTTP API.
* [pyppeteer](https://github.com/miyakogi/pyppeteer) - Headless chrome/chromium automation library (unofficial port of puppeteer)
* [Playwright](https://github.com/microsoft/playwright-python) - Playwright is a Python library to automate Chromium, Firefox and WebKit browsers with a single API
* [seleniumbase](https://github.com/seleniumbase/SeleniumBase) - Python framework for Web/UI testing + RPA. 🤖 🏰 Fast, easy, and reliable.
* [wavexis](https://github.com/MathiasPaulenko/wavexis) - async browser automation library with dual backend (CDP for Chrome/Edge, BiDi for Firefox). No driver needed for CDP. Stealth mode, network interception, a11y snapshots.
* [nokk](https://github.com/koloss777/nokk) - Headless browser engine with Chrome's TLS, HTTP/2 and JavaScript fingerprint that passes Cloudflare challenges without Chromium; Python and Node launchers, CDP for Playwright and Puppeteer
* [clearcote](https://github.com/clearcotelabs/clearcote-browser) - Playwright drop-in that launches a Chromium build with its fingerprint protection patched into the engine
* [rustwright](https://github.com/Skyvern-AI/rustwright) - Playwright-compatible API running on a Rust CDP engine.

### Browser Automation : Frameworks
* [botasaurus](https://github.com/omkarcloud/botasaurus) - all-in-one web scraping framework
* [crawlee](https://github.com/apify/crawlee-python) - A web scraping and browser automation library for Python to build reliable crawlers
* [DrissionPage](https://github.com/g1879/DrissionPage) - Controls a browser and HTTP sessions through one API, without a WebDriver.
* [pydoll](https://github.com/autoscrape-labs/pydoll) - Automates Chromium over the DevTools Protocol without a WebDriver.
* [helium](https://github.com/mherrmann/helium) - Thin wrapper that simplifies browser automation with Selenium.

### Browser Automation : Tools
* [xvfbwrapper](https://github.com/cgoldberg/xvfbwrapper) - Python wrapper for running a display inside X virtual framebuffer (Xvfb)
* [undetected-firefox](https://github.com/anxkhn/undetected-firefox) - Surgically patched, Marionette-driven Firefox for stealth browser automation with cross-platform libxul patching, geckodriver `--connect-existing`, and Selenium atom leak shielding.


## Text Processing

### Text Processing : Regular Expressions
* [rurex](https://github.com/lorien/rurex) - Python bindings to the Rust regex crate, with a re-compatible API and linear-time matching.
* [esmre](https://github.com/wharris/esmre) - Regular expression accelerator.
* [regex](https://github.com/mrabarnett/mrab-regex) - Alternative regular expression module, to replace re.
* [google-re2](https://github.com/google/re2) - Python bindings to RE2, a fast, safe, thread-friendly alternative to backtracking regular expression engines.
* [hyperscan](https://github.com/darvid/python-hyperscan) - CPython extension for the Hyperscan high-performance regular expression matching library.
* [rebulk](https://github.com/Toilal/rebulk) - Define patterns in bulk to perform advanced matching on text.

### Text Processing : Text Similarity
* [difflib](https://docs.python.org/3/library/difflib.html) - (Python standard library) Helpers for computing deltas.
* [Levenshtein](https://github.com/ztane/python-Levenshtein/) - Fast computation of Levenshtein distance and string similarity.
* [fuzzywuzzy](https://github.com/seatgeek/fuzzywuzzy) - Fuzzy String Matching.
* [rapidfuzz](https://github.com/rapidfuzz/RapidFuzz) - Rapid fuzzy string matching using various string metrics, with a C++ core.
* [pyahocorasick](https://github.com/WojciechMula/pyahocorasick) - Aho-Corasick automaton for matching many literal strings in one pass.
* [datasketch](https://github.com/ekzhu/datasketch) - MinHash and LSH sketches for near-duplicate detection and set similarity.

### Text Processing : Format Validation
* [python-email-validator](https://github.com/JoshData/python-email-validator) - Validates email addresses and checks whether the domain can receive mail.
* [validators](https://github.com/python-validators/validators) - Validation functions for emails, URLs, IP addresses and other formats.

### Text Processing : Normalization
* [pangu.py](https://github.com/vinta/pangu.py) - Spacing texts for CJK and alphanumerics.
* [ftfy](https://github.com/LuminosoInsight/python-ftfy) - Makes Unicode text less broken and more consistent automagically.
* [emoji](https://github.com/carpedm20/emoji) - Emoji handling for Python strings: detection, removal and aliases.
* [clean-text](https://github.com/jfilter/clean-text) - Cleans text: unicode normalisation, HTML unescaping and whitespace.

### Text Processing : Transliteration
* [unidecode](https://pypi.python.org/pypi/Unidecode) - ASCII transliterations of Unicode text.
* [OpenCC](https://github.com/BYVoid/OpenCC) - Traditional/Simplified Chinese conversion with regional variants and phrase-level rules.
* [pypinyin](https://github.com/mozillazg/python-pinyin) - Convert Chinese hanzi (漢字) to pinyin (拼音).
* [xpinyin](https://github.com/lxneng/xpinyin) - A library to translate Chinese hanzi (漢字) to pinyin (拼音).

### Text Processing : Character Encoding
* [uniout](https://github.com/moskytw/uniout) - Print readable chars instead of the escaped string.
* [chardet](https://github.com/chardet/chardet) - Python 2/3 compatible character encoding detector.
* [cchardet](https://github.com/PyYoshi/cChardet) - cChardet is high speed universal character encoding detector. - binding to uchardet.
* [charset-normalizer](https://github.com/jawah/charset_normalizer) - Universal character encoding detector, and a dependency of requests.

### Text Processing : Slugify
* [awesome-slugify](https://github.com/dimka665/awesome-slugify) - A Python slugify library that can preserve unicode.
* [python-slugify](https://github.com/un33k/python-slugify) - A Python slugify library that translates unicode to ASCII.
* [unicode-slugify](https://github.com/mozilla/unicode-slugify) - A slugifier that generates unicode slugs.
* [pytils](https://github.com/j2a/pytils) - Simple tools for processing strings in russian (including pytils.translit.slugify)

### Text Processing : General Parser
* [PLY](http://www.dabeaz.com/ply/) - Implementation of lex and yacc parsing tools for Python
* [pyparsing](https://github.com/pyparsing/pyparsing) - A general purpose framework for generating parsers.
* [parsy](https://github.com/python-parsy/parsy) - Easy, generic parser combinator library for creating parsers.

### Text Processing : Human Names
* [python-nameparser](https://github.com/derek73/python-nameparser) - Parsing human names into their individual components.

### Text Processing : Phone Number
* [phonenumbers](https://github.com/daviddrysdale/python-phonenumbers) - Parsing, formatting, storing and validating international phone numbers.

### Text Processing : User-Agent Strings
* [HTTP Agent Parser](https://github.com/shon/httpagentparser) - Python HTTP Agent Parser
* [uap-python](https://github.com/ua-parser/uap-python) - Python implementation of ua-parser
* [python-user-agents](https://github.com/selwin/python-user-agents) - Browser user agent parser.
* [fake-useragent](https://github.com/hellysmile/fake-useragent) - Python user agent string faker, based on world statistic of browsers
* [user_agent](https://github.com/lorien/user_agent) - Generator of User-Agent data

### Text Processing : robots.txt
* [reppy](https://github.com/seomoz/reppy) - Modern robots.txt Parser for Python

### Text Processing : Date and Time
* [dateparser](https://github.com/scrapinghub/dateparser) - python parser for human readable dates
* [ciso8601](https://github.com/closeio/ciso8601) - converts ISO 8601 or RFC 3339 date time strings into Python datetime objects

### Text Processing : Price and Currency
* [price-parser](https://github.com/scrapinghub/price-parser) - a small library for extracting price and currency from raw text strings.

## Natural Language Processing
Libraries for working with human languages.

* [NLTK](http://www.nltk.org/) - A leading platform for building Python programs to work with human language data.
* [spacy](https://github.com/explosion/spaCy) - Enables using State-of-the-Art Deep Learning models for common NLP tasks.
* [fastai](https://github.com/fastai/fastai) - Deep Learning library with free video tutorials + active forum community, downside of lib: GPU needed
* [gensim](https://github.com/RaRe-Technologies/gensim) -  library for topic modeling, document indexing and similarity retrieval with large corpora
* [Pattern](https://github.com/clips/pattern) - A web mining module for the Python. It has tools for natural language processing, machine learning, among others.
* [TextBlob](http://textblob.readthedocs.org/) - Providing a consistent API for diving into common NLP tasks. Stands on the giant shoulders of NLTK and Pattern.
* [jieba](https://github.com/fxsjy/jieba) - Chinese Words Segmentation Utilities.
* [SnowNLP](https://github.com/isnowfy/snownlp) - A library for processing Chinese text.
* [loso](https://github.com/victorlin/loso) - Another Chinese segmentation library.
* [genius](https://github.com/duanhongyi/genius) - A Chinese segment base on Conditional Random Field.
* [langid.py](https://github.com/saffsd/langid.py) - Stand-alone language identification system.
* [Korean](https://korean.readthedocs.org/) - A library for [Korean](http://en.wikipedia.org/wiki/Korean_language) morphology.
* [pymorphy2](https://github.com/kmike/pymorphy2) - Morphological analyzer (POS tagger + inflection engine) for Russian language.
* [PyPLN](https://github.com/NAMD/pypln.backend) - A distributed pipeline for natural language processing, made in Python. he goal of the project is to create an easy way to use NLTK for processing big corpora, with a Web interface.
* [langdetect](https://github.com/Mimino666/langdetect) - Port of Google's language-detection library to Python
* [stanza](https://github.com/stanfordnlp/stanza) - The Stanford NLP Group's official Python library, supporting 60+ languages.

## Structured Formats

### Structured Formats : Document Conversion
* [textract](https://github.com/deanmalmgren/textract) - Extract text from any document, Word, PowerPoint, PDFs, etc.
* [markitdown](https://github.com/microsoft/markitdown) - Python tool for converting files and office documents to Markdown.
* [docling](https://github.com/docling-project/docling) - Library for converting documents into structured data.
* [pypandoc](https://github.com/JessicaTegner/pypandoc) - A thin wrapper for pandoc, the universal document converter.

### Structured Formats : Tabular Data
* [tablib](https://github.com/jazzband/tablib) - A module for Tabular Datasets in XLS, CSV, JSON, YAML.
* [rows](https://github.com/turicas/rows) - A common, beautiful interface to tabular data, no matter the format (currently CSV, HTML, XLS, TXT -- more coming!)
* [frictionless](https://github.com/frictionlessdata/frictionless-py) - Data management framework that describes, extracts, validates and transforms tabular data.
* [petl](https://github.com/petl-developers/petl) - Extract, transform and load tables of data with a small functional API.

### Structured Formats : Office
* [python-docx](https://github.com/python-openxml/python-docx) - Reads, queries and modifies Microsoft Word 2007/2008 docx files.
* [xlwt](https://github.com/python-excel/xlwt) / [xlrd](https://github.com/python-excel/xlrd) - Writing and reading data and formatting information from Excel files.
* [XlsxWriter](https://github.com/jmcnamara/XlsxWriter) - A Python module for creating Excel .xlsx files.
* [xlwings](http://xlwings.org/) - A BSD-licensed library that makes it easy to call Python from Excel and vice versa.
* [openpyxl](https://foss.heptapod.net/openpyxl/openpyxl) - A library for reading and writing Excel 2010 xlsx/xlsm/xltx/xltm files.
* [Marmir](https://github.com/brianray/mm) - Takes Python data structures and turns them into spreadsheets.
* [python-pptx](https://github.com/scanny/python-pptx) - Python library for creating and updating PowerPoint (.pptx) files.
* [pyexcel-xlsx](https://github.com/pyexcel/pyexcel-xlsx) - Reads and writes xlsx files through the pyexcel API.

### Structured Formats : PDF
* [pdfminer.six](https://github.com/pdfminer/pdfminer.six) - A tool for extracting information from PDF documents.
* [pypdf](https://github.com/py-pdf/pypdf) - A library capable of splitting, merging and transforming PDF pages.
* [ReportLab](http://www.reportlab.com/opensource/) - Allowing Rapid creation of rich PDF documents.
* [pymupdf](https://github.com/pymupdf/PyMuPDF) - A fast MuPDF-based library for extracting, rendering, and editing PDFs and other documents.
* [weasyprint](https://github.com/Kozea/WeasyPrint) - A visual rendering engine for HTML and CSS that can export to PDF.
* [camelot](https://github.com/camelot-dev/camelot) - Extracts tabular data from PDFs with lattice and stream parsing modes.
* [pdfmux](https://github.com/NameetP/pdfmux) - Audits and extracts PDF content.
* [borb](https://github.com/borb-pdf/borb) - Library for reading, creating and manipulating PDF files.

### Structured Formats : Markdown
* [Python-Markdown](https://github.com/waylan/Python-Markdown) - A Python implementation of John Gruber’s Markdown.
* [Mistune](https://github.com/lepture/mistune) - Fastest and full featured pure Python parsers of Markdown.
* [markdown2](https://pypi.python.org/pypi/markdown2) - A fast and complete Python implementation of Markdown
* [mistletoe](https://github.com/miyuchina/mistletoe) - A fast, extensible and spec-compliant Markdown parser in pure Python
* [markdown-it-py](https://github.com/executablebooks/markdown-it-py) - Markdown parser with 100% CommonMark support, extensions, and syntax plugins.

### Structured Formats : YAML
* [PyYAML](https://github.com/yaml/pyyaml) - YAML implementations for Python.

### Structured Formats : TOML
* [tomllib](https://docs.python.org/3/library/tomllib.html) - (Python standard library) Parse TOML files.
* [rtoml](https://github.com/samuelcolvin/rtoml) - TOML parser and writer implemented in Rust.

### Structured Formats : RDF
* [rdflib](https://github.com/RDFLib/rdflib) - Library for working with RDF: parsing, querying and serialising.

### Structured Formats : HDF5
* [h5py](https://github.com/h5py/h5py) - Reads and writes HDF5 files through NumPy-like datasets.

### Structured Formats : JSON
* [jmespath](https://github.com/jmespath/jmespath.py) - JMESPath query language for JSON, for pulling fields out of API responses.
* [json_repair](https://github.com/mangiucugna/json_repair) - Repairs malformed JSON strings into parseable output.

### Structured Formats : MessagePack
* [msgpack](https://github.com/msgpack/msgpack-python) - MessagePack serializer implementation for Python

### Structured Formats : CSS
* [cssutils](https://pypi.python.org/pypi/cssutils/) - A CSS library for Python.

### Structured Formats : ATOM/RSS
* [feedparser](https://github.com/kurtmckee/feedparser) - Universal feed parser.

### Structured Formats : SQL
* [sqlparse](https://github.com/andialbrecht/sqlparse) - A non-validating SQL parser.
* [sqlglot](https://github.com/tobymao/sqlglot) - A no-dependency SQL parser, transpiler, optimizer, and engine.

### Structured Formats : HTTP
* [http-parser](https://github.com/benoitc/http-parser) - HTTP request/response parser for python in C
* [httptools](https://github.com/MagicStack/httptools) - a Python binding for nodejs HTTP parser

### Structured Formats : Microformats
* [opengraph](https://github.com/erikriver/opengraph) - A Python module to parse the Open Graph Protocol tags

### Structured Formats : Executable File
* [pefile](https://github.com/erocarrera/pefile) - A multi-platform module to parse and work with Portable Executable (aka PE) files.
* [pyelftools](https://github.com/eliben/pyelftools) - Parsing and analyzing ELF files and DWARF debugging information.

### Structured Formats : File Type Detection
* [python-magic](https://github.com/ahupp/python-magic) - Wrapper for libmagic that detects file types from content.

### Structured Formats : PSD
* [psd-tools](https://github.com/kmike/psd-tools) - reading Adobe Photoshop PSD files

### Structured Formats : Bookmarks File
* [bookmarks-parser](https://github.com/bookmarks-tools/bookmarks-parser) - Parses Firefox/Chrome HTML bookmarks files

### Structured Formats : JavaScript Object
* [chompjs](https://github.com/Nykakin/chompjs) - Parsing JavaScript objects into Python dictionaries

### Structured Formats : Email
* [flanker](https://github.com/mailgun/flanker) - A email address and Mime parsing library.
* [Talon](https://github.com/mailgun/talon) - Mailgun library to extract message quotations and signatures.

## Data Serialization
* [orjson](https://github.com/ijl/orjson) - Fast, correct Python JSON library supporting dataclasses and datetimes
* [ujson](https://github.com/ultrajson/ultrajson) - Ultra fast JSON decoder and encoder written in C with Python bindings
* [msgspec](https://github.com/jcrist/msgspec) - A fast serialization and validation library, with builtin support for JSON, MessagePack, YAML, and TOML
* [pydantic](https://github.com/pydantic/pydantic) - Data validation using Python type hints
* [cloudpickle](https://github.com/cloudpipe/cloudpickle) - Extended pickling support for Python objects
* [marshmallow](https://github.com/marshmallow-code/marshmallow) - A lightweight library for converting complex objects to and from simple Python datatypes.
* [dill](https://github.com/uqfoundation/dill) - Extends pickle to serialize almost any object, including closures and interpreter sessions.
* [jsonschema](https://github.com/python-jsonschema/jsonschema) - An implementation of [JSON Schema](https://json-schema.org/) for Python.
* [pysimdjson](https://github.com/TkTech/pysimdjson) - SIMD-accelerated JSON parsing through the simdjson library.
* [jsonpickle](https://github.com/jsonpickle/jsonpickle) - Serialises arbitrary Python object graphs to JSON and back.
* [simplejson](https://github.com/simplejson/simplejson) - Extensible JSON encoder and decoder with optional C speedups.
* [python-rapidjson](https://github.com/python-rapidjson/python-rapidjson) - Bindings to the rapidjson C++ parser.
* [hickle](https://github.com/telegraphic/hickle) - HDF5-based replacement for pickle.
* [srsly](https://github.com/explosion/srsly) - Serialization utilities for JSON, MessagePack and pickle.
* [flatbuffers](https://github.com/google/flatbuffers) - Memory-efficient serialization library from Google.

## Concurrency

*Libraries and tools for concurrent programming: threads, processes,
event loops.*

* [threading](http://docs.python.org/3/library/threading.html) - standard python library to run threads. Effective for I/O-bound tasks. Useless for CPU-bound tasks because of python GIL.
* [multiprocessing](http://docs.python.org/3/library/multiprocessing.html) - standard python library to run processes.
* [concurrent-futures](https://docs.python.org/3/library/concurrent.futures.html) - The concurrent.futures module provides a high-level interface for asynchronously executing callables.
* [asyncio](https://docs.python.org/3/library/asyncio.html) - (Python standard library in Python 3.4+) Asynchronous I/O, event loop, coroutines and tasks.
* [Twisted](https://github.com/twisted/twisted) - An event-driven networking engine.
* [Tornado](http://www.tornadoweb.org/) - A Web framework and asynchronous networking library.
* [pulsar](https://github.com/quantmind/pulsar) - Event-driven concurrent framework for Python.
* [diesel](https://github.com/jamwt/diesel) - Greenlet-based event I/O Framework for Python.
* [gevent](http://www.gevent.org/) - A coroutine-based Python networking library that uses [greenlet](https://github.com/python-greenlet/greenlet).
* [eventlet](http://eventlet.net/) - Asynchronous framework with WSGI support.
* [Tomorrow](https://github.com/madisonmay/Tomorrow) - Magic decorator syntax for asynchronous code.
* [grequests](https://github.com/kennethreitz/grequests) - Make asynchronous HTTP Requests easily.
* [anyio](https://github.com/agronholm/anyio) - A high-level async concurrency and networking framework that works on top of asyncio or trio.
* [uvloop](https://github.com/MagicStack/uvloop) - Ultra-fast asyncio event loop.
* [trio](https://github.com/python-trio/trio) - A friendly library for async concurrency and I/O.
* [asyncer](https://github.com/fastapi/asyncer) - Async helpers on top of anyio: asyncify, soonify and task groups.
* [aiomisc](https://github.com/aiokitchen/aiomisc) - Utilities for asyncio: worker pools, timeouts, signals and services.
* [aiofiles](https://github.com/Tinche/aiofiles) - File I/O with asyncio, moving blocking reads and writes off the event loop.
* [requests-futures](https://github.com/ross/requests-futures) - Threaded adapter that runs request sets through a thread pool and returns futures.

## URL and Network Address

### URL and Network Address : URL
* [furl](https://github.com/gruns/furl) - A small Python library that makes manipulating URLs simple.
* [purl](https://github.com/codeinthehole/purl) - A simple, immutable URL class with a clean API for interrogation and manipulation.
* [urllib.parse](https://docs.python.org/3/library/urllib.parse.html) - interface to break URL strings up in components (addressing scheme, network location, path etc.), to combine the components back into a URL string, and to convert a “relative URL” to an absolute URL.
* [courlan](https://github.com/adbar/courlan) - Clean, filter and sample URLs to optimize data collection: Deduplication, spam, content and language filters
* [yarl](https://github.com/aio-libs/yarl) - Yet another URL library.
* [uritemplate](https://github.com/python-hyper/uritemplate) - URI template expansion per RFC 6570, for building URLs from parameters.

### URL and Network Address : Network Address
* [netaddr](https://github.com/drkjam/netaddr) - A Python library for representing and manipulating network addresses.

### URL and Network Address : Domain Names
* [tldextract](https://github.com/john-kurkowski/tldextract) - Accurately separate the TLD from the registered domain and subdomains of a URL, using the Public Suffix List.
* [find_domains](https://github.com/rushter/find_domains) - a library to search for domain names in text data
* [idna](https://github.com/kjd/idna) - IDNA 2003 and 2008 implementation for internationalized domain names.

## Account Management
* [ninjemail](https://github.com/david96182/ninjemail) - Python library for automated email account creation for different providers.
* [maily-client](https://github.com/stormsia/maily) - Async Python client for temporary email with 40+ rotating domains, automatic OTP extraction, and multi-provider failover.

## Proxy Tools
* [scylla](https://github.com/imWildCat/scylla) - Intelligent proxy pool for Humans
* [ProxyBroker](https://github.com/constverum/Proxybroker) - Proxy [Finder | Checker | Server]. HTTP(S) & SOCKS
* [proxy_pool](https://github.com/jhao104/proxy_pool) - Proxy pool with validation, scoring and an API for crawlers.
* [sshtunnel](https://github.com/pahaz/sshtunnel) - SSH tunnels to a remote server, for routing traffic through it.
* [ProxyPool](https://github.com/Python3WebSpider/ProxyPool) - Proxy pool with fetchers, validators and an API server.
* [cloudproxy](https://github.com/claffin/cloudproxy) - Provisions cloud instances as rotating proxies for scrapers.
* [swiftshadow](https://github.com/sachin-sankar/swiftshadow) - Retrieves and rotates free public proxies, with country and protocol filters and a cached pool.
* [Proxy Workbench](https://github.com/DavidVoitenko/proxy-workbench) - Desktop app, CLI and local API that collects free proxies from public lists, checks each one against your target site and serves the working ones through a rotating local HTTP/SOCKS5 gateway.

## Proxy Server
* [shadowsocks](https://github.com/shadowsocks/shadowsocks) - A fast tunnel proxy that helps you bypass firewalls (TCP & UDP support, User management API, TCP Fast Open, Workers and graceful restart, Destination IP blacklist)
* [tproxy](https://github.com/benoitc/tproxy) - tproxy is a simple TCP routing proxy (layer 7) built on Gevent that lets you configure the routine logic in Python
* [ProxyForFree](https://github.com/vsmutok/ProxyForFree) - Python tool and FastAPI service to manage multiple local proxy servers routed through free OpenVPN configurations.
* [mitmproxy](https://github.com/mitmproxy/mitmproxy) - Interactive HTTPS proxy with a Python API, for inspecting and rewriting traffic.
* [proxy.py](https://github.com/abhinavsingh/proxy.py) - Lightweight proxy server written in Python, with pluggable HTTP, HTTPS and SOCKS handling.
* [ProxyCat](https://github.com/honmashironeko/ProxyCat) - Turns static proxy lists into a rotating tunnel pool behind one endpoint.
* [ssh-mitm](https://github.com/ssh-mitm/ssh-mitm) - SSH man-in-the-middle server for auditing SSH clients.
* [XX-Net](https://github.com/XX-net/XX-Net) - A proxy tool to bypass GFW.
* [TREVORproxy](https://github.com/blacklanternsecurity/TREVORproxy) - SOCKS proxy that randomises the source IP address.
* [websockify](https://github.com/novnc/websockify) - WebSocket-to-TCP bridge and proxy.

## Whois
* [python-whois](https://github.com/joepie91/python-whois) - A python module for retrieving and parsing WHOIS data

## JavaScript Engine
* [Js2Py](https://github.com/PiotrDabkowski/Js2Py) - JavaScript to Python Translator & JavaScript interpreter written in 100% pure Python
* [v8eval](https://github.com/sony/v8eval/) - Multi-language bindings to JavaScript engine V8

## Geolocation
* [geopy](https://github.com/geopy/geopy) - Geocoding clients for several providers, including Nominatim, Google and Bing.

## Storage
* [smart-open](https://github.com/piskvorky/smart_open) - Streams files from S3, GCS, HDFS, HTTP and other backends through one API.
* [fsspec](https://github.com/fsspec/filesystem_spec) - Common interface over local and remote filesystems: S3, GCS, HDFS, SFTP and more.

## Data Structure Validation
* [voluptuous](https://github.com/alecthomas/voluptuous) - Schema validation for Python data structures.
* [cerberus](https://github.com/pyeve/cerberus) - Lightweight schema validation for dictionaries.
* [schema](https://github.com/keleshev/schema) - Schema validation with a small declarative API.

## Network Server Framework
* TODO

## Other Python Lists
* [awesome-python](https://github.com/vinta/awesome-python) - general purpose curated list of awesome Python packages
