import type { BlogPost } from "@/types";

const IANA = "https://www.iana.org/domains/example";
const WIKIPEDIA = "https://en.wikipedia.org/wiki/Example.com";
const ROBOTS_INTRO = "https://developers.google.com/search/docs/crawling-indexing/robots/intro";
const ROBOTS_META = "https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag";
const SITEMAPS = "https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap";
const CWV = "https://developers.google.com/search/docs/appearance/core-web-vitals";
const ALMANAC_SEO = "https://almanac.httparchive.org/en/2025/seo";
const ALMANAC_PERF = "https://almanac.httparchive.org/en/2025/performance";
const ALMANAC_WEIGHT = "https://almanac.httparchive.org/en/2025/page-weight";
const MOBILE_FIRST = "https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing";
const MFT_RETIRED = "https://searchengineland.com/google-officially-drops-mobile-usability-report-mobile-friendly-test-tool-and-mobile-friendly-test-api-435377";
const STARTER = "https://developers.google.com/search/docs/fundamentals/seo-starter-guide";
const DEVELOPERS = "https://developers.google.com/search/docs/fundamentals/get-started-developers";
const JS_SEO = "https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics";
const STRUCTURED = "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data";
const CANONICAL = "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls";
const RANKFIX = "https://rankfix.vrumo.in/";
const RANKFIX_CHECK = "https://rankfix.vrumo.in/#free-check";

const IMG = "/images/blog/technical-seo-audit-guide";

export const technicalSeoAuditGuide: BlogPost = {
  slug: "technical-seo-audit-guide",
  title: "Technical SEO audit of example.com: 16 areas, explained with data",
  seoTitle: "Technical SEO Audit Guide: 16 Checks With 2025 Data",
  excerpt: "See how to audit crawling, indexing, Core Web Vitals and on-page SEO, with benchmarks, charts and a 30-day fix plan.",
  category: "Technical SEO",
  date: "2026-12-25",
  readingMinutes: 16,
  author: "Paras Sangwan",
  authorType: "Person",
  art: "steps",
  coverImage: {
    src: "/images/blog/covers/technical-seo-audit-guide.svg",
    alt: "Technical SEO audit of example.com across 16 areas, with audit check status",
    width: 1600,
    height: 900,
  },
  deck: "A technical SEO audit checks whether search engines can find, crawl, render and index your pages. This one covers 16 areas using www.example.com. That is a reserved demonstration domain, so its results are **not a business benchmark** and no health score is given.",
  tags: ["Technical SEO", "SEO Audit", "Core Web Vitals", "Crawlability", "Indexing"],
  citation: true,
  note: "Data note: example.com is a reserved documentation domain, so this article uses it to show the audit method, not to score a business. Benchmarks in the charts are web-wide figures from the HTTP Archive Web Almanac 2025; example.com itself was not measured. Robots.txt, sitemap, schema and hreflang snippets are illustrative examples, not verified live files.",
  summary: [
    "A page must be crawled, rendered and indexed before it can rank. Each audit area checks one link in that chain.",
    "example.com is a demonstration domain: only one of 21 scorecard checks could be confirmed, so no health score is given.",
    "Core Web Vitals targets: LCP 2.5 s or less, INP 200 ms or less, CLS 0.1 or less, at the 75th percentile. Only 48% of mobile sites passed all three in 2025.",
    "Fix access and indexing first (P0), then speed and structure, then schema and monitoring, over a 30-day plan.",
  ],
  content: [
    {
      toc: "Executive summary",
      heading: "1. Executive summary",
      paragraphs: [
        "This report is a complete technical SEO assessment framework for https://www.example.com/. It covers the factors that influence how search engines discover, crawl, index and render a website, whether its pages are eligible to rank, and how it performs in organic search. Every section explains what to check, what a healthy result looks like and what the current evidence shows.",
      ],
      callout: {
        title: "Important audit limitation",
        text: "example.com is a reserved demonstration domain, not a normal commercial website. It should not be treated as a live production site with real business content. The findings below separate observations about this domain from technical checks that need a real production website.",
      },
      table: {
        caption: "The 16 technical SEO areas this audit covers",
        head: ["#", "Technical SEO area", "Coverage"],
        rows: [
          ["1", "Website accessibility and crawlability", "DNS, HTTP, status codes"],
          ["2", "Robots.txt analysis", "Crawler directives"],
          ["3", "XML sitemap analysis", "Sitemap discovery and validation"],
          ["4", "Indexability", "Meta robots, canonicalization"],
          ["5", "Website architecture", "URL structure and hierarchy"],
          ["6", "On-page technical SEO", "Titles, headings, metadata"],
          ["7", "Core Web Vitals", "LCP, INP, CLS"],
          ["8", "Page speed", "Loading and resource optimization"],
          ["9", "Mobile SEO", "Responsive design and usability"],
          ["10", "JavaScript SEO", "Rendering and crawlability"],
          ["11", "Structured data", "Schema.org and rich results"],
          ["12", "HTTPS and security", "SSL, redirects, headers"],
          ["13", "International SEO", "Hreflang and localization"],
          ["14", "Image SEO", "Alt text and image delivery"],
          ["15", "Internal linking", "Link equity and crawl depth"],
          ["16", "Monitoring and reporting", "Search Console and analytics"],
        ],
      },
    },
    {
      toc: "Domain overview",
      heading: "2. Domain and website overview",
      paragraphs: [
        "**Website:** www.example.com. **Identity:** Example Domain. **Purpose:** documentation and demonstration. **Content type:** a minimal informational HTML page. Commercial functionality is not established, and content depth is extremely limited.",
        `The site states that it is meant for documentation examples, is not a service, and should not be relied on for testing or monitoring. [IANA describes](${IANA}) the web service as best effort and not designed to support production applications. [Wikipedia reports](${WIKIPEDIA}) that since October 2026 the page has shown static text in six languages, so language markup is worth rechecking.`,
      ],
      table: {
        caption: "What the domain exposes",
        head: ["Audit element", "Observation"],
        rows: [
          ["Domain accessibility", "Publicly accessible"],
          ["Main content", "Minimal demonstration content"],
          ["Content architecture", "No substantial site architecture exposed"],
          ["Commercial landing pages", "Not established"],
          ["Blog or resource section", "Not established"],
          ["Product or service pages", "Not established"],
          ["Conversion architecture", "Not established"],
          ["SEO potential", "Not meaningful as a commercial benchmark"],
        ],
      },
      after: [
        "**Key conclusion:** this domain is suitable for demonstrating an SEO audit, but not for measuring the SEO performance of a real business.",
      ],
    },
    {
      toc: "Crawlability",
      heading: "3. Website crawlability and accessibility",
      paragraphs: [
        "Crawlability decides whether search engine bots can discover and retrieve your pages and resources. If a bot cannot reach a page, no amount of content work will help it rank.",
      ],
      image: {
        src: `${IMG}/crawl-to-rank.svg`,
        alt: "Four stages of search: crawl, render, index and rank",
        caption: "A page must be crawled and indexed before it can rank.",
        width: 1600,
        height: 460,
        expandable: true,
      },
      table: {
        caption: "Crawlability audit checklist",
        head: ["Technical factor", "What to inspect", "Recommended condition"],
        rows: [
          ["DNS resolution", "A, AAAA and CNAME records", "Valid"],
          ["HTTP accessibility", "Server response", "HTTP 200 for valid pages"],
          ["Redirect handling", "HTTP to HTTPS", "One-hop redirect"],
          ["WWW consistency", "www and non-www", "One preferred version"],
          ["Broken URLs", "4xx responses", "No unintended errors"],
          ["Server errors", "5xx responses", "No recurring errors"],
          ["Crawl restrictions", "Bot access", "Important pages accessible"],
          ["Resource accessibility", "CSS, JavaScript and images", "Important resources crawlable"],
        ],
      },
    },
    {
      paragraphs: [],
      subsections: [
        {
          heading: "Recommended tests",
          paragraphs: [],
          list: [
            "Check DNS configuration and domain resolution.",
            "Check the homepage response code.",
            "Test the HTTP and HTTPS versions.",
            "Test the www and non-www versions.",
            "Identify redirect chains.",
            "Check for inaccessible resources.",
            "Review server logs for Googlebot activity.",
          ],
        },
      ],
      after: [
        `**Recommended tools:** an HTTP status checker, Google Search Console and Screaming Frog SEO Spider. For a quick look at one URL’s status code, canonical and robots tags, try our [free page check in RankFix](${RANKFIX_CHECK}).`,
        "**Finding:** the source audit found the homepage accessible to its crawler. A full assessment of HTTP headers, DNS, redirect chains and server logs has not been performed. **Further validation is required.**",
      ],
    },
    {
      toc: "Robots.txt",
      heading: "4. Robots.txt analysis",
      paragraphs: [
        `Robots.txt controls which URL paths crawlers may request. **It is not a way to remove pages from the index.** Google says it [is not a mechanism for keeping a page out of results](${ROBOTS_INTRO}).`,
        "Expected location: https://www.example.com/robots.txt. A basic configuration for a normal public website could look like this:",
      ],
      code: {
        caption: "robots.txt (illustrative only: real rules must reflect the site’s own architecture)",
        text: "User-agent: *\nDisallow: /admin/\nDisallow: /private/\nDisallow: /checkout/\n\nSitemap: https://www.example.com/sitemap.xml",
      },
      subsections: [
        {
          heading: "Robots.txt audit checks",
          paragraphs: [],
          list: [
            "Verify that robots.txt returns HTTP 200.",
            "Confirm that important landing pages are not blocked.",
            "Confirm that CSS and JavaScript needed for rendering are accessible.",
            "Check for accidental sitewide disallow rules.",
            "Check for conflicting directives.",
            "Verify the sitemap reference.",
            "Check that staging environments are not unintentionally exposed.",
          ],
        },
      ],
      callout: {
        title: "Important",
        text: `Do not block a URL in robots.txt if search engines need to crawl it to [discover a noindex rule](${ROBOTS_META}). In the [2025 Web Almanac](${ALMANAC_SEO}), robots.txt returned 200 on 84.9% of sites and 404 on about 13%.`,
      },
    },
    {
      toc: "XML sitemap",
      heading: "5. XML sitemap analysis",
      paragraphs: [
        "Expected location: https://www.example.com/sitemap.xml. A sitemap helps search engines discover your canonical URLs, but it does not guarantee indexing.",
      ],
      code: {
        caption: "sitemap.xml (example URLs, not verified live pages)",
        text: '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>https://www.example.com/</loc></url>\n  <url><loc>https://www.example.com/about/</loc></url>\n  <url><loc>https://www.example.com/services/</loc></url>\n  <url><loc>https://www.example.com/contact/</loc></url>\n</urlset>',
      },
      table: {
        caption: "Sitemap checks",
        head: ["Sitemap check", "Expected result"],
        rows: [
          ["Sitemap availability", "HTTP 200"],
          ["XML validity", "Valid XML"],
          ["URL format", "Absolute URLs"],
          ["Canonical consistency", "Canonical URLs only"],
          ["Redirecting URLs", "Excluded"],
          ["404 URLs", "Excluded"],
          ["Noindex URLs", "Excluded"],
          ["Duplicate URLs", "Excluded"],
          ["Last modification date", "Accurate where supplied"],
          ["Search Console submission", "Completed"],
        ],
      },
      after: [
        `Google allows [up to 50,000 URLs or 50 MB uncompressed per sitemap file](${SITEMAPS}). Larger sites should use a sitemap index with several files.`,
        "**Recommendation:** generate sitemaps automatically through your CMS or application and submit them in Google Search Console.",
      ],
    },
    {
      toc: "Indexability",
      heading: "6. Indexability analysis",
      paragraphs: [
        "Indexability decides whether a search engine can include a page in its results.",
      ],
      subsections: [
        {
          heading: "Meta robots",
          paragraphs: ["An indexable page may declare the following, although index and follow are the default and need not be stated:"],
          code: { text: '<meta name="robots" content="index, follow">' },
        },
        {
          heading: "Canonical tags",
          paragraphs: ["Every indexable page should name the URL that represents its preferred version."],
          code: { text: '<link rel="canonical" href="https://www.example.com/">' },
        },
        {
          heading: "X-Robots-Tag",
          paragraphs: ["HTTP headers can also control indexing. Check HTML and response headers for an accidental rule such as this:"],
          code: { text: "X-Robots-Tag: noindex" },
        },
        {
          heading: "Indexability audit checklist",
          paragraphs: [],
          list: [
            "Important pages return HTTP 200.",
            "Important pages are not marked noindex.",
            "Canonical URLs point to the correct versions.",
            "Canonical URLs do not redirect.",
            "Canonical URLs are included in XML sitemaps.",
            "Internal links point to canonical URLs.",
            "Duplicate URL variants are consolidated.",
            "Important content is accessible without login.",
            "Search Console indexing reports have been reviewed.",
          ],
        },
      ],
      after: [
        "**Finding:** the reviewed homepage content is accessible, but its full indexability setup cannot be established from a limited page observation.",
        "On a real site, the Page indexing report shows which pages Google left out and why. Our guide on how to [fix Google Search Console indexing issues](/blog/google-search-console-indexing-issues) walks through each status.",
      ],
    },
    {
      toc: "URL structure",
      heading: "7. URL structure and website architecture",
      paragraphs: [
        "A logical architecture helps search engines understand how pages relate to each other.",
      ],
      table: {
        caption: "Recommended URLs for a conventional business website",
        head: ["Page type", "Recommended URL"],
        rows: [
          ["Homepage", "/"],
          ["About", "/about/"],
          ["Services", "/services/"],
          ["Individual service", "/services/service-name/"],
          ["Blog", "/blog/"],
          ["Blog article", "/blog/article-name/"],
          ["Contact", "/contact/"],
          ["FAQs", "/faqs/"],
        ],
      },
    },
    {
      paragraphs: [],
      subsections: [
        {
          heading: "URL optimization recommendations",
          paragraphs: [],
          list: [
            "Use descriptive URLs.",
            "Use lowercase characters consistently.",
            "Separate words with hyphens.",
            "Avoid unnecessary URL parameters.",
            "Avoid excessive URL depth.",
            "Prevent duplicate trailing-slash versions.",
            "Avoid unnecessary URL changes.",
            "Redirect permanently moved pages with 301 redirects.",
            "Avoid redirect chains and loops.",
            "Keep URL structures consistent across the site.",
          ],
        },
        {
          heading: "Recommended website hierarchy",
          paragraphs: ["This illustrates a conventional business website, not example.com:"],
          code: {
            text: "Homepage /\n├── Services  →  individual service pages\n├── About     →  team and company pages\n└── Blog      →  blog articles",
          },
        },
      ],
      after: ["Google recommends descriptive URLs and logically grouped content."],
    },
    {
      toc: "On-page technical SEO",
      heading: "8. On-page technical SEO",
      paragraphs: [
        "These HTML elements help search engines understand each individual page.",
      ],
      subsections: [
        {
          heading: "Title tag",
          paragraphs: ["Give every indexable page a unique title that describes it accurately. Place the primary topic naturally, avoid keyword stuffing and do not repeat generic titles across pages."],
          code: { text: "<title>Primary Topic | Brand Name</title>" },
        },
        {
          heading: "Meta description",
          paragraphs: ["Write a unique description for each page. Explain the page’s value in natural language, and avoid repetitive keyword lists or misleading claims."],
          code: { text: '<meta name="description" content="A concise and accurate description of the page.">' },
        },
        {
          heading: "Heading hierarchy",
          paragraphs: ["Use one clear primary heading. Let headings express a real content hierarchy, describe their sections, and never serve only as visual styling."],
          code: { text: "<h1>Main Page Topic</h1>\n  <h2>Primary Section</h2>\n    <h3>Supporting Topic</h3>\n  <h2>Secondary Section</h2>" },
        },
      ],
      table: {
        caption: "Additional HTML elements",
        head: ["Element", "SEO requirement"],
        rows: [
          ["HTML lang", "Correct language"],
          ["Viewport", "Mobile-friendly configuration"],
          ["Title", "Unique and descriptive"],
          ["Meta description", "Relevant"],
          ["H1", "Clear page subject"],
          ["Canonical", "Correct preferred URL"],
          ["Open Graph", "Accurate social metadata"],
          ["Image alt", "Descriptive where appropriate"],
          ["Internal anchors", "Descriptive link text"],
          ["Semantic HTML", "Appropriate HTML5 elements"],
        ],
      },
    },
    {
      toc: "Tag adoption",
      heading: "About a third of mobile pages lack a canonical or meta description",
      paragraphs: [],
      chart: {
        caption: "Share of mobile pages with each element, 2025",
        source: "Source: HTTP Archive Web Almanac 2025, SEO chapter. Web-wide figures; example.com was not measured.",
        max: 100,
        legend: [
          { label: "Widely adopted", tone: "muted" },
          { label: "Missing on about a third of pages", tone: "lime" },
        ],
        bars: [
          { label: "Title tag", value: 98.5, tone: "muted" },
          { label: "Viewport meta tag", value: 95.2, tone: "muted" },
          { label: "HTTPS", value: 91.5, tone: "muted" },
          { label: "H1 heading", value: 70, tone: "muted" },
          { label: "Meta description", value: 67.2, tone: "lime" },
          { label: "Canonical tag", value: 67, tone: "lime" },
        ],
      },
      after: [
        `The [Web Almanac SEO chapter](${ALMANAC_SEO}) gives these web-wide adoption rates. A tag being present does not make it accurate or unique.`,
        "**Finding:** the reviewed domain does not expose enough content to assess commercial metadata quality, heading hierarchy, uniqueness or keyword targeting.",
      ],
    },
    {
      toc: "Core Web Vitals",
      heading: "9. Core Web Vitals and page experience",
      paragraphs: [
        `Core Web Vitals measure real-world loading performance, responsiveness and visual stability. Google’s [Core Web Vitals](${CWV}) measure real-user experience. Judge each at the 75th percentile of visits, separately for mobile and desktop.`,
      ],
      table: {
        caption: "Core Web Vitals thresholds",
        head: ["Metric", "Good score", "First fixes"],
        rows: [
          ["LCP, Largest Contentful Paint", "2.5 s or less", "Compress hero images, speed up the server, cut render-blocking CSS"],
          ["INP, Interaction to Next Paint", "200 ms or less", "Reduce JavaScript, defer third-party scripts"],
          ["CLS, Cumulative Layout Shift", "0.1 or less", "Set image dimensions, reserve space, tune font loading"],
        ],
      },
    },
    {
      paragraphs: [],
      chart: {
        caption: "Fewer than half of mobile sites pass all three Core Web Vitals",
        source: "Share of sites rated good, 2025. Source: HTTP Archive Web Almanac 2025, Performance chapter.",
        max: 100,
        legend: [
          { label: "Mobile", tone: "lime" },
          { label: "Desktop", tone: "muted" },
        ],
        bars: [
          { group: "LCP (loading)", label: "Mobile", value: 62, tone: "lime" },
          { group: "LCP (loading)", label: "Desktop", value: 74, tone: "muted" },
          { group: "INP (response)", label: "Mobile", value: 77, tone: "lime" },
          { group: "INP (response)", label: "Desktop", value: 97, tone: "muted" },
          { group: "CLS (stability)", label: "Mobile", value: 81, tone: "lime" },
          { group: "CLS (stability)", label: "Desktop", value: 72, tone: "muted" },
          { group: "All three", label: "Mobile", value: 48, tone: "lime" },
          { group: "All three", label: "Desktop", value: 56, tone: "muted" },
        ],
      },
      after: [
        `The [2025 Web Almanac](${ALMANAC_PERF}) shows mobile passing rose from 36% in 2023 to 44% in 2024 and 48% in 2025. These are web-wide figures; example.com was not measured.`,
      ],
    },
    {
      toc: "CWV fixes",
      heading: "Recommended Core Web Vitals optimization actions",
      paragraphs: [],
      table: {
        caption: "Common causes and fixes by metric",
        head: ["Potential issue", "Metric", "Recommended fix"],
        rows: [
          ["Large hero images", "LCP", "Compress and optimize images"],
          ["Slow server response", "LCP", "Improve hosting and caching"],
          ["Render-blocking CSS", "LCP", "Optimize critical CSS"],
          ["Excessive JavaScript", "INP", "Reduce main-thread work"],
          ["Heavy third-party scripts", "INP", "Defer unnecessary scripts"],
          ["Images without dimensions", "CLS", "Specify width and height"],
          ["Late-loading fonts", "CLS", "Optimize font loading"],
          ["Dynamic content shifts", "CLS", "Reserve layout space"],
        ],
      },
      after: [
        "**Measurement tools:** Google PageSpeed Insights, web performance measurement tools and the Core Web Vitals report in Search Console.",
        "**Audit status:** actual LCP, INP and CLS values are unavailable from the limited domain inspection. No performance score should be assumed.",
      ],
    },
    {
      toc: "Page speed",
      heading: "10. Page speed optimization",
      paragraphs: [
        "Page speed shapes user experience and can affect search performance. The checklist below covers the whole delivery chain, from markup to network.",
      ],
      table: {
        caption: "Page speed checklist",
        head: ["Component", "Optimization"],
        rows: [
          ["HTML", "Minification"],
          ["CSS", "Minification and unused CSS removal"],
          ["JavaScript", "Minification and code splitting"],
          ["Images", "WebP or AVIF"],
          ["Fonts", "WOFF2 and efficient loading"],
          ["Browser caching", "Appropriate cache-control headers"],
          ["Server caching", "Full-page and object caching"],
          ["CDN", "Edge delivery"],
          ["Compression", "Brotli or Gzip"],
          ["Third-party scripts", "Remove unnecessary dependencies"],
          ["Database", "Query optimization"],
          ["HTTP protocol", "HTTP/2 or HTTP/3 where supported"],
        ],
      },
    },
    {
      paragraphs: [],
      chart: {
        caption: "Heavier mobile pages pass Core Web Vitals less often",
        source: "Mobile home pages passing all three, by page weight, 2025. Source: HTTP Archive Web Almanac 2025, Page Weight chapter.",
        max: 60,
        bars: [
          { label: "Up to 1 MB", value: 57, tone: "lime" },
          { label: "1 to 2 MB", value: 52, tone: "muted" },
          { label: "2 to 3 MB", value: 45, tone: "muted" },
          { label: "3 to 4 MB", value: 38, tone: "muted" },
          { label: "4 to 5 MB", value: 34, tone: "muted" },
          { label: "5 MB or more", value: 30, tone: "muted" },
        ],
      },
      after: [
        `The chart shows why page weight deserves attention. Source for page weight: [Web Almanac, Page Weight](${ALMANAC_WEIGHT}).`,
      ],
    },
    {
      paragraphs: [],
      subsections: [
        {
          heading: "Recommended technical targets",
          paragraphs: ["These are project targets rather than guaranteed ranking requirements."],
          list: [
            "Keep initial page payloads lean.",
            "Prioritize above-the-fold content.",
            "Avoid unnecessary third-party scripts.",
            "Lazy-load images below the fold.",
            "Preload only genuinely critical resources.",
            "Avoid an excessive DOM size.",
            "Minimize server response delays.",
            "Use a CDN for geographically spread audiences.",
          ],
        },
        {
          heading: "Suggested implementation",
          paragraphs: ["Apply high fetch priority only to the actual LCP image, not to every image."],
          code: {
            text: '<img src="/images/banner.webp" width="1200" height="600"\n     alt="Descriptive image text" fetchpriority="high">',
          },
        },
      ],
    },
    {
      toc: "Mobile SEO",
      heading: "11. Mobile SEO and responsive design",
      paragraphs: [
        `Google primarily [uses the mobile version of content](${MOBILE_FIRST}) for indexing and ranking, so the phone experience is the one that counts.`,
      ],
      subsections: [
        {
          heading: "Mobile SEO checklist",
          paragraphs: [],
          list: [
            "Responsive website layout.",
            "Correct viewport configuration.",
            "Readable font sizes.",
            "No unwanted horizontal scrolling.",
            "Properly sized touch targets.",
            "Mobile navigation works correctly.",
            "Content parity between mobile and desktop.",
            "Important links remain accessible.",
            "Images resize correctly.",
            "Forms work on mobile devices.",
            "Structured data is consistent.",
            "Metadata is equivalent across versions.",
          ],
        },
        {
          heading: "Viewport configuration",
          paragraphs: [],
          code: { text: '<meta name="viewport" content="width=device-width, initial-scale=1">' },
        },
      ],
      after: [
        `**Mobile testing:** use PageSpeed Insights, Lighthouse and Chrome DevTools responsive testing. Google [retired its Mobile-Friendly Test](${MFT_RETIRED}) in December 2023, so do not plan around it.`,
        "**Finding:** mobile rendering, layout, navigation and usability have not been independently tested.",
      ],
    },
    {
      toc: "JavaScript SEO",
      heading: "12. JavaScript SEO and rendering",
      paragraphs: [
        "JavaScript-heavy websites can run into indexing problems when important content is not available to crawlers. Google processes JavaScript pages in three stages: crawling, rendering and indexing.",
      ],
      subsections: [
        {
          heading: "Common JavaScript SEO problems",
          paragraphs: [],
          list: [
            "Important text appears only after a user interacts.",
            "Client-side rendering delays content.",
            "JavaScript errors stop the page from rendering.",
            "Internal links are built as non-crawlable controls.",
            "Canonical tags change inconsistently after rendering.",
            "Metadata is missing from the initial HTML.",
            "Lazy-loaded content is inaccessible.",
            "Important resources are blocked by robots.txt.",
          ],
        },
        {
          heading: "Recommended implementation",
          paragraphs: [
            "For content-focused websites, consider server-side rendering or static generation, and use crawlable links. Do not rely only on JavaScript click handlers to move between indexable pages.",
          ],
          code: { text: '<a href="/services/">Explore our services</a>' },
        },
        {
          heading: "Testing process",
          paragraphs: [],
          list: [
            "Compare the raw HTML with the rendered HTML.",
            "Inspect pages with URL Inspection in Search Console.",
            "Review JavaScript console errors.",
            "Check screenshots of the rendered page.",
            "Validate internal link destinations.",
            "Confirm that canonical tags are consistent.",
          ],
        },
      ],
    },
    {
      toc: "Structured data",
      heading: "13. Structured data and schema markup",
      paragraphs: [
        "Structured data helps search engines understand the meaning and context of page content.",
      ],
      table: {
        caption: "Schema types by page",
        head: ["Website page", "Potential schema"],
        rows: [
          ["Homepage", "Organization"],
          ["Business information", "Organization or LocalBusiness"],
          ["Navigation", "BreadcrumbList"],
          ["Blog articles", "Article or BlogPosting"],
          ["Products", "Product"],
          ["Product availability", "Offer"],
          ["Video pages", "VideoObject"],
          ["Events", "Event"],
          ["Software products", "SoftwareApplication"],
        ],
      },
      after: [
        "Use only types that accurately represent visible content and follow the guidelines for each search feature.",
      ],
    },
    {
      paragraphs: [],
      subsections: [
        {
          heading: "Example Organization markup",
          paragraphs: [],
          code: {
            caption: "JSON-LD (illustrative example, not verified business information)",
            text: '{\n  "@context": "https://schema.org",\n  "@type": "Organization",\n  "name": "Example Company",\n  "url": "https://www.example.com/",\n  "logo": "https://www.example.com/logo.png"\n}',
          },
        },
        {
          heading: "Schema validation checklist",
          paragraphs: [],
          list: [
            "Correct JSON-LD syntax.",
            "Correct schema types.",
            "Valid required properties.",
            "Accurate business details.",
            "No misleading structured data.",
            "Markup matches visible page content.",
            "Correct canonical URLs.",
            "No duplicate or conflicting markup.",
            "Validation with Google’s Rich Results Test.",
          ],
        },
      ],
      callout: {
        title: "Tools",
        text: "Google Rich Results Test and the Schema.org Validator.",
      },
    },
    {
      toc: "HTTPS and security",
      heading: "14. HTTPS and website security",
      paragraphs: ["Security protects visitors and maintains their trust."],
      table: {
        caption: "HTTPS and security checks",
        head: ["Technical factor", "Recommended implementation"],
        rows: [
          ["SSL certificate", "Valid and unexpired"],
          ["HTTPS", "Enabled sitewide"],
          ["HTTP redirect", "Permanent redirect to HTTPS"],
          ["Mixed content", "None"],
          ["HSTS", "Appropriate configuration"],
          ["TLS", "Modern, secure configuration"],
          ["Security headers", "Properly configured"],
          ["Sensitive directories", "Access restricted"],
          ["CMS software", "Updated"],
          ["Backups", "Regular and tested"],
        ],
      },
    },
    {
      paragraphs: [],
      subsections: [
        {
          heading: "Example security headers",
          paragraphs: ["Add policies such as Content-Security-Policy carefully and test them, because a wrong rule can break the site."],
          code: {
            text: "Strict-Transport-Security: max-age=31536000\nX-Content-Type-Options: nosniff\nReferrer-Policy: strict-origin-when-cross-origin",
          },
        },
      ],
      callout: {
        title: "Important",
        text: "Security headers do not replace secure development, authentication, patching and access control.",
      },
    },
    {
      toc: "International SEO",
      heading: "15. International SEO and hreflang",
      paragraphs: [
        "International SEO applies to websites that target several countries or languages. A site serving one language and market may not need hreflang at all.",
      ],
      code: {
        caption: "hreflang annotations (illustrative)",
        text: '<link rel="alternate" hreflang="en" href="https://www.example.com/">\n<link rel="alternate" hreflang="en-in" href="https://www.example.com/in/">\n<link rel="alternate" hreflang="en-gb" href="https://www.example.com/uk/">\n<link rel="alternate" hreflang="x-default" href="https://www.example.com/">',
      },
      subsections: [
        {
          heading: "International SEO checklist",
          paragraphs: [],
          list: [
            "Correct language and region codes.",
            "Reciprocal hreflang annotations.",
            "Self-referencing hreflang.",
            "Correct canonical URLs.",
            "Consistent language-specific content.",
            "Country-specific currency and pricing where relevant.",
            "No accidental language redirects.",
            "Correct sitemap annotations if you use them.",
          ],
        },
      ],
    },
    {
      toc: "Image SEO",
      heading: "16. Image SEO optimization",
      paragraphs: ["Images can add organic search visibility and improve the user experience."],
      table: {
        caption: "Image SEO checks",
        head: ["Factor", "Recommendation"],
        rows: [
          ["File names", "Descriptive"],
          ["Alt text", "Meaningful and accurate"],
          ["Format", "WebP or AVIF where suitable"],
          ["Compression", "Optimized"],
          ["Dimensions", "Correctly sized"],
          ["Lazy loading", "Below-the-fold images only"],
          ["LCP images", "Prioritized appropriately"],
          ["Image URLs", "Stable"],
          ["Responsive images", "Use srcset and sizes"],
          ["Image sitemap", "Consider for large image libraries"],
        ],
      },
    },
    {
      paragraphs: [],
      subsections: [
        {
          heading: "Example image markup",
          paragraphs: ["Avoid keyword-stuffed alt text. Decorative images should generally use an empty alt attribute."],
          code: {
            text: '<img src="/images/technical-seo-audit.webp"\n     alt="Technical SEO website audit dashboard"\n     width="800" height="450" loading="lazy">',
          },
        },
      ],
    },
    {
      toc: "Internal linking",
      heading: "17. Internal linking and crawl depth",
      paragraphs: ["Internal links help search engines discover pages and understand how they relate."],
      subsections: [
        {
          heading: "Recommended linking structure",
          paragraphs: [],
          list: [
            "The homepage links to important categories.",
            "Category pages link to relevant subcategories.",
            "Articles link to relevant service pages.",
            "Related articles link to each other.",
            "Breadcrumbs connect parent and child pages.",
            "Important pages receive contextual links.",
          ],
        },
      ],
      table: {
        caption: "Internal linking checks",
        head: ["Check", "Desired outcome"],
        rows: [
          ["Broken internal links", "None"],
          ["Orphan pages", "Minimized"],
          ["Important page depth", "Ideally within 3 clicks"],
          ["Anchor text", "Descriptive"],
          ["Redirecting internal links", "Minimized"],
          ["Nofollow internal links", "Used only where appropriate"],
          ["Navigation", "Crawlable"],
          ["Breadcrumbs", "Consistent"],
        ],
      },
      after: [
        `The three-click target is a practical planning guideline, not a Google ranking rule. To find broken links, orphan pages and redirect chains across a whole site, run a crawl in [RankFix, our site audit tool](${RANKFIX}).`,
      ],
    },
    {
      toc: "Additional checks",
      heading: "18. Additional technical SEO considerations",
      paragraphs: ["A full production audit should also examine the following areas."],
      subsections: [
        {
          heading: "A. Duplicate content",
          paragraphs: [],
          list: [
            "HTTP and HTTPS duplication.",
            "WWW and non-WWW duplication.",
            "Trailing slash variations.",
            "Uppercase and lowercase URL duplication.",
            "URL parameter duplication.",
            "Pagination duplication.",
            "Print-friendly page duplication.",
          ],
        },
        {
          heading: "B. Error pages",
          paragraphs: [],
          list: [
            "404 pages.",
            "Soft 404 pages.",
            "410 responses for permanently removed content.",
            "500 server errors.",
            "Redirect loops.",
            "Broken external links.",
          ],
        },
        {
          heading: "C. Pagination",
          paragraphs: [],
          list: [
            "Give every listing page a crawlable URL.",
            "Provide crawlable next-page links.",
            "Avoid infinite URL combinations.",
            "Use appropriate canonicalization.",
            "Keep products or articles discoverable.",
          ],
        },
        {
          heading: "D. Faceted navigation",
          paragraphs: [
            "This matters especially for ecommerce. Audit filter URL generation, sorting parameters, duplicate product listings, crawl traps, parameter combinations, canonical handling and indexation control.",
          ],
        },
        {
          heading: "E. Website migrations",
          paragraphs: ["Before changing domains, URLs or CMS platforms:"],
          list: [
            "Create a full URL inventory.",
            "Map old URLs to new URLs.",
            "Use one-to-one redirects wherever possible.",
            "Update internal links.",
            "Update XML sitemaps.",
            "Monitor crawl errors.",
            "Verify the new property in Search Console.",
          ],
        },
        {
          heading: "F. Log file analysis",
          paragraphs: [
            "Server logs show Googlebot requests, crawl frequency, crawl status codes, frequently crawled URLs, neglected URLs, crawl waste and server response delays.",
          ],
        },
        {
          heading: "G. Content management system",
          paragraphs: [
            "Inspect the CMS version, plugin and extension quality, sitemap generation, canonical tag generation, metadata templates, redirect management, duplicate page generation and rendering behaviour.",
          ],
        },
        {
          heading: "H. Accessibility",
          paragraphs: [
            "Accessibility and SEO are different disciplines, but accessible content and semantic markup can improve usability. Review semantic HTML, keyboard navigation, image alternatives, form labels, colour contrast, heading structure and accessible navigation.",
          ],
        },
      ],
    },
    {
      toc: "Off-page considerations",
      heading: "19. Off-page technical considerations",
      paragraphs: ["Off-page SEO is a separate discipline, but a thorough review still covers parts of it."],
      subsections: [
        {
          heading: "Backlink profile",
          paragraphs: [],
          list: [
            "Referring domains.",
            "Total backlinks.",
            "Follow and nofollow distribution.",
            "Anchor text distribution.",
            "Relevant industry links.",
            "Lost and newly gained backlinks.",
            "Broken backlinks.",
            "Suspicious link patterns.",
            "Links pointing to redirected or removed pages.",
          ],
        },
        {
          heading: "Domain-level signals",
          paragraphs: [],
          list: [
            "Domain history.",
            "Previous ownership and use.",
            "Manual actions.",
            "Security issues.",
            "Historical migrations.",
            "Brand mentions.",
            "External references.",
          ],
        },
      ],
      after: [
        "**Recommended tools:** Ahrefs, Semrush and Google Search Console. Domain age and third-party authority scores are not direct Google ranking factors.",
      ],
    },
    {
      toc: "Monitoring",
      heading: "20. SEO monitoring and analytics",
      paragraphs: [
        "A successful technical SEO strategy needs continuous monitoring, because releases and content changes can break what worked last month.",
      ],
      table: {
        caption: "Monitoring platforms",
        head: ["Platform", "Purpose"],
        rows: [
          ["Google Search Console", "Indexing and organic search"],
          ["Google Analytics 4", "User behaviour and conversions"],
          ["PageSpeed Insights", "Performance"],
          ["Screaming Frog", "Technical crawling"],
          ["Ahrefs", "Backlink analysis"],
          ["Semrush", "SEO monitoring"],
          ["Chrome DevTools", "Rendering and performance"],
          ["Schema Validator", "Structured data validation"],
        ],
      },
      practices: [
        { term: "Weekly", text: "Indexed pages, excluded pages, crawl errors, organic clicks and organic impressions." },
        { term: "Monthly", text: "Average search position, Core Web Vitals, broken internal links, backlink growth and organic conversions." },
      ],
    },
    {
      toc: "Audit scorecard",
      heading: "21. Consolidated technical SEO audit scorecard",
      paragraphs: ["This is an audit coverage matrix, not a measured performance score."],
      table: {
        caption: "Audit coverage for example.com",
        head: ["Audit category", "Assessment"],
        rows: [
          ["Domain accessibility", "Observed accessible"],
          ["Website content depth", "Very limited"],
          ["DNS configuration", "Not tested"],
          ["HTTP headers", "Not tested"],
          ["Robots.txt", "Not verified"],
          ["XML sitemap", "Not verified"],
          ["Indexability", "Not verified"],
          ["Canonical tags", "Not verified"],
          ["URL architecture", "Insufficient pages"],
          ["Metadata", "Limited content"],
          ["Core Web Vitals", "Not measured"],
          ["Page speed", "Not measured"],
          ["Mobile usability", "Not tested"],
          ["JavaScript rendering", "Not tested"],
          ["Structured data", "Not verified"],
          ["HTTPS configuration", "Not fully tested"],
          ["International SEO", "Not applicable or unverified"],
          ["Image SEO", "Not verified"],
          ["Internal linking", "Limited content"],
          ["Backlink profile", "Not measured"],
          ["Analytics configuration", "Not verified"],
        ],
      },
    },
    {
      paragraphs: [],
      chart: {
        caption: "Only 1 of the scorecard checks is confirmed",
        source: "Status of all 21 checks in the source audit.",
        max: 8,
        unit: "",
        legend: [
          { label: "Confirmed", tone: "lime" },
          { label: "No evidence either way", tone: "muted" },
        ],
        bars: [
          { label: "Not verified", value: 7, tone: "muted" },
          { label: "Not tested", value: 4, tone: "muted" },
          { label: "Not measured", value: 3, tone: "muted" },
          { label: "Limited or insufficient content", value: 4, tone: "muted" },
          { label: "Partly tested or unclear", value: 2, tone: "muted" },
          { label: "Confirmed: publicly accessible", value: 1, tone: "lime" },
        ],
      },
      after: [
        "“Not verified” means no evidence either way. It does not mean the check failed.",
        "**Overall assessment:** a reliable numerical SEO health score cannot be calculated without a crawlable production website, performance measurements and Search Console data.",
      ],
    },
    {
      toc: "Issue prioritization",
      heading: "22. SEO issue prioritization",
      paragraphs: [
        "For a real production website, organize the work by business impact and urgency. These classes are proposed priorities, not confirmed defects on example.com.",
      ],
      table: {
        caption: "Proposed priorities for a production site (P0 is most urgent)",
        head: ["Issue", "Priority", "Recommended action"],
        rows: [
          ["Website inaccessible", "P0", "Resolve DNS or server issues"],
          ["Important pages noindexed", "P0", "Correct indexing directives"],
          ["Sitewide robots blocking", "P0", "Restore crawler access"],
          ["Incorrect canonicalization", "P0", "Correct canonical configuration"],
          ["Missing XML sitemap", "P1", "Create and submit a sitemap"],
          ["Broken internal links", "P1", "Repair links"],
          ["Poor mobile experience", "P1", "Improve responsiveness"],
          ["Poor Core Web Vitals", "P1", "Optimize performance"],
          ["JavaScript rendering problems", "P1", "Improve rendering"],
          ["Missing structured data", "P2", "Implement relevant schemas"],
          ["Duplicate metadata", "P2", "Improve page templates"],
          ["Weak internal linking", "P2", "Improve site architecture"],
          ["Unoptimized images", "P2", "Compress and optimize assets"],
          ["Advanced log analysis", "P3", "Improve crawl efficiency"],
          ["Advanced schema opportunities", "P3", "Expand eligible markup"],
        ],
      },
    },
    {
      toc: "30-day roadmap",
      heading: "23. Recommended 30-day implementation roadmap",
      paragraphs: ["Fix access first, then refine."],
      timeline: [
        { date: "Week 1", title: "Technical foundation", text: "Crawl the entire website, review DNS and server responses, verify HTTPS and redirects, inspect robots.txt, generate and validate XML sitemaps, and review indexing directives." },
        { date: "Week 2", title: "Indexability and architecture", text: "Fix canonical tags, resolve duplicate URLs, repair broken internal links, improve URL architecture, review page metadata and improve internal linking." },
        { date: "Week 3", title: "Performance and mobile", text: "Measure Core Web Vitals, optimize images, reduce JavaScript overhead, improve server caching, test mobile usability and review JavaScript rendering." },
        { date: "Week 4", title: "Advanced SEO and monitoring", text: "Implement relevant structured data, validate international SEO if applicable, review image SEO, configure Search Console monitoring and analytics, and create an ongoing SEO reporting dashboard." },
      ],
    },
    {
      toc: "Final recommendations",
      heading: "24. Final recommendations",
      paragraphs: [
        "Based on the available observation of www.example.com, the main conclusion is that it is a demonstration domain rather than a representative commercial website. For an actual business website, these should be the first priorities:",
      ],
      list: [
        "Make sure all important pages are accessible and indexable.",
        "Establish a clean canonical URL structure.",
        "Create valid XML sitemaps and robots.txt rules.",
        "Optimize Core Web Vitals and mobile performance.",
        "Ensure search engines can render JavaScript content.",
        "Implement relevant structured data.",
        "Improve internal linking and site architecture.",
        "Monitor organic search and indexing continuously.",
      ],
      after: [
        "For a worked sample report with invented findings, an action plan and a 10-point owner’s checklist, read our [technical website SEO audit report guide](/blog/technical-website-seo-audit-report).",
      ],
    },
    {
      toc: "Resources",
      heading: "25. Technical SEO audit resources",
      paragraphs: [],
      table: {
        caption: "Official Google documentation",
        head: ["Resource", "Purpose"],
        rows: [
          [`[Google SEO Starter Guide](${STARTER})`, "SEO fundamentals"],
          [`[SEO Guide for Developers](${DEVELOPERS})`, "Technical implementation"],
          [`[XML Sitemap Guide](${SITEMAPS})`, "Sitemap implementation"],
          [`[JavaScript SEO Guide](${JS_SEO})`, "Rendering"],
          [`[Core Web Vitals Guide](${CWV})`, "Performance"],
          [`[Mobile-first indexing](${MOBILE_FIRST})`, "Mobile SEO"],
          [`[Structured Data Guide](${STRUCTURED})`, "Schema markup"],
          [`[Canonicalization Guide](${CANONICAL})`, "Duplicate URLs"],
        ],
      },
    },
    {
      toc: "A real audit",
      heading: "26. What is required for a genuine, measurable SEO audit",
      paragraphs: [
        "To turn this framework into an audit of a specific website, the most useful next step is to use the real production domain and collect these details.",
      ],
      table: {
        caption: "Details needed for a real audit",
        head: ["Detail", "Options"],
        rows: [
          ["Website domain", "Your production domain"],
          ["Website platform", "WordPress, Shopify, custom-developed, React or Next.js, other, or not sure"],
          ["Audit scope", "Complete technical SEO; technical, on-page and off-page; or enterprise-level SEO"],
          ["Available access", "Public website only, Search Console exports, PageSpeed Insights reports, Screaming Frog crawl export, server log files"],
        ],
      },
      after: [
        "Do not share passwords or secret credentials.",
        "**Expected final deliverable:** a professional technical SEO report with verified issues, affected URLs, severity, evidence, recommended solutions, implementation instructions and a prioritized action plan.",
        "**Want this done for your site?** Explore Tesoap Lab’s [search engine optimization services](/services/seo) or [request an audit](/contact?intent=audit).",
      ],
    },
  ],
  faqs: [
    { question: "What is a technical SEO audit?", answer: "It is a structured check of whether search engines can discover, crawl, render and index a website. It also reviews speed, mobile usability, structured data, security and internal links." },
    { question: "How is it different from an on-page SEO audit?", answer: "Technical SEO looks at how the site is built and served. On-page SEO looks at what each page says, such as its topic, titles, headings and content. The two overlap in metadata and markup." },
    { question: "How often should I run a technical SEO audit?", answer: "Monitor indexing and crawl errors weekly, and Core Web Vitals and broken links monthly. As a working rule, run a full audit after a migration, redesign or CMS change, and at regular intervals otherwise." },
    { question: "What are good Core Web Vitals scores?", answer: "LCP of 2.5 seconds or less, INP of 200 milliseconds or less and CLS of 0.1 or less, measured at the 75th percentile of real visits." },
    { question: "Does robots.txt remove a page from Google?", answer: "No. It controls crawling. To keep a page out of results, use noindex and let the page be crawled, or protect it with a password." },
    { question: "Does an XML sitemap guarantee indexing?", answer: "No. A sitemap helps search engines find your canonical URLs, but they still decide what to index." },
    { question: "Do I need hreflang?", answer: "Only if you have separate URLs for different languages or countries. A site serving one language and market may not need it." },
    { question: "Can example.com be used as an SEO benchmark?", answer: "No. It is a reserved documentation domain, not a commercial site, so its results say little about how a real business would perform." },
  ],
  sources: [
    { label: "IANA, Example Domains", url: IANA },
    { label: "Wikipedia, Example.com", url: WIKIPEDIA },
    { label: "Google Search Central, Introduction to robots.txt", url: ROBOTS_INTRO },
    { label: "Google Search Central, Robots meta tag specifications", url: ROBOTS_META },
    { label: "Google Search Central, Build and submit a sitemap", url: SITEMAPS },
    { label: "Google Search Central, Core Web Vitals", url: CWV },
    { label: "Google Search Central, Mobile-first indexing best practices", url: MOBILE_FIRST },
    { label: "HTTP Archive Web Almanac 2025, SEO", url: ALMANAC_SEO },
    { label: "HTTP Archive Web Almanac 2025, Performance", url: ALMANAC_PERF },
    { label: "HTTP Archive Web Almanac 2025, Page Weight", url: ALMANAC_WEIGHT },
    { label: "Search Engine Land, Google drops the Mobile-Friendly Test", url: MFT_RETIRED },
  ],
};
