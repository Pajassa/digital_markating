import type { BlogPost } from "@/types";

const REPORT_DELAY = "https://peretz.agency/blog/search-console-page-indexing-report-not-updating";
const INDEXCHECKR = "https://indexcheckr.com/resources/google-indexing";
const SUFF_DIGITAL = "https://www.suffdigital.com/resources/data-studies/non-indexable-pages-small-business";
const SMALL_SITES = "https://support.google.com/webmasters/answer/10264824?hl=en";
const PAGE_INDEXING_HELP = "https://support.google.com/webmasters/answer/7440203?hl=en";
const URL_INSPECTION = "https://support.google.com/webmasters/answer/12482179";
const AI_FEATURES = "https://developers.google.com/search/docs/appearance/ai-features";
const RANKFIX = "https://rankfix.vrumo.in/";
const RANKFIX_CHECK = "https://rankfix.vrumo.in/#free-check";

const IMG = "/images/blog/google-search-console-indexing-issues";

export const googleSearchConsoleIndexingIssues: BlogPost = {
  slug: "google-search-console-indexing-issues",
  title: "Google Search Console indexing issues: find, rank and fix what keeps pages out of Google",
  seoTitle: "Google Search Console Indexing Issues: A Fix Guide",
  excerpt: "Why pages stay out of Google and how to fix them: Search Console statuses, a priority score, a 30-day plan and FAQs.",
  category: "Technical SEO",
  date: "2026-12-24",
  readingMinutes: 9,
  author: "Paras Sangwan",
  authorType: "Person",
  art: "grid",
  coverImage: {
    src: "/images/blog/covers/google-search-console-indexing-issues.svg",
    alt: "Website page blocked from entering Google’s search index",
    width: 1600,
    height: 900,
  },
  deck: "For marketing and technology teams: read the Page indexing report, rank what matters and fix the cause, not the symptom.",
  tags: ["Search Console", "Indexing", "Technical SEO", "Digital Marketing"],
  citation: true,
  note: "Data note: The report, bar chart and URL Inspection screens are illustrations with sample data for a fictional site, not real captures. Benchmarks come from tool vendors and agencies and describe their own samples, not the whole web.",
  summary: [
    "A page that Google has not indexed cannot earn a search click. The fix is rarely “request indexing”.",
    "Many exclusions are healthy. Judge each status by whether that URL should be in search.",
    "Rank fixes by business value × confidence in cause × ease of fix, so revenue pages come first.",
    "A 30-day plan: baseline, triage, technical fixes, content and links, then validate.",
  ],
  content: [
    {
      paragraphs: [
        "A page that Google has not indexed cannot earn a search click, however good the campaign behind it. The fix is rarely “request indexing”. It is finding which exclusions are deliberate, which hurt revenue pages, and what caused them.",
      ],
      callout: {
        title: "Check the date on your report first",
        text: `One agency reports that the Page indexing report [stopped updating around 22 October 2026](${REPORT_DELAY}) on many sites. As of its 14 December update, Google had not confirmed a delay or given a fix date. A flat line may be a reporting problem, not an indexing one.`,
      },
    },
    {
      toc: "Benchmarks",
      heading: "How many pages are not indexed by Google?",
      paragraphs: [
        "The published numbers are large, but each one describes a particular sample. Read them as context, not as a target for your site.",
      ],
      table: {
        caption: "Benchmarks, with caveats",
        head: ["Figure", "What was measured", "Read it as"],
        rows: [
          ["61.94% of pages not indexed", `16 million pages tracked by [IndexCheckr](${INDEXCHECKR}) users`, "A tool’s user base, not the whole web"],
          ["27.4 days average time to index", "Indexed pages in the same study", "Timing counted from when tracking began"],
          ["16.1% of pages blocked from indexing", `73,202 pages on 5,120 US small business sites, [Suff Digital](${SUFF_DIGITAL}), September 2026`, "Up to 20 pages per site; the per-site average is 8%"],
        ],
      },
      after: [
        "In the Suff Digital sample, robots.txt rules blocked 9.8% of pages, noindex tags 3.8% and canonicals pointing elsewhere 2.5%. All three are settings your own team controls.",
      ],
    },
    {
      toc: "Where pages get lost",
      heading: "Where pages get lost",
      paragraphs: [
        "Google works in stages, and a page can drop out at any of the first three. Name the stage before you pick a fix. Rewriting copy will not help a page that robots.txt stops Google from reading.",
      ],
      image: {
        src: `${IMG}/indexing-pipeline.svg`,
        alt: "Four stages from discovery to search results, showing where pages drop out.",
        caption: "Discover → Crawl → Index → Serve. Pages lost in the first three stages show up in the Page indexing report.",
        width: 1600,
        height: 520,
        expandable: true,
      },
    },
    {
      toc: "Page indexing report",
      heading: "How to read the Page indexing report",
      paragraphs: [
        `Open **Indexing → Pages** in Search Console. Google says sites under about 500 pages [probably don’t need this report](${SMALL_SITES}).`,
      ],
      image: {
        src: `${IMG}/page-indexing-report.svg`,
        alt: "Sample report with 2,900 indexed and 1,900 not indexed pages.",
        caption: "Illustration with sample data for example.com, not a real capture.",
        width: 1600,
        height: 1080,
        expandable: true,
      },
      list: [
        "**Date:** stale data can look like a traffic or indexing problem.",
        "**Not indexed:** a total, not an error count.",
        "**Reasons:** click a row for affected URLs. Filter by submitted sitemap to see the pages you care about.",
      ],
    },
    {
      toc: "Statuses and fixes",
      heading: "What each status means and how to fix it",
      paragraphs: [
        `Google’s [Page indexing help](${PAGE_INDEXING_HELP}) lists the reasons below. Many are healthy, so judge each by whether the URL should be in search.`,
      ],
      table: {
        caption: "Search Console indexing statuses, causes, fixes and owners",
        head: ["Status in Search Console", "Likely cause", "What to do", "Owner"],
        rows: [
          ["Crawled, currently not indexed", "Google read the page and chose not to index it", "Add original value, merge thin pages, link from strong pages", "Content"],
          ["Discovered, currently not indexed", "Found but not yet crawled", "Cut low-value URLs, improve internal links, check server speed", "SEO + Dev"],
          ["Duplicate without user-selected canonical", "Several similar URLs, none declared", "Set a canonical or make the pages distinct", "SEO"],
          ["Duplicate, Google chose different canonical", "Google disagrees with your tag", "Compare both URLs in URL Inspection; align links and sitemap", "SEO"],
          ["Alternate page with proper canonical tag", "Working as intended", "No action", "None"],
          ["Excluded by noindex tag", "A noindex directive is present", "Remove it on pages you want found", "Dev"],
          ["Blocked by robots.txt", "Crawling is disallowed", "Unblock if wanted; to remove a page, unblock and use noindex", "Dev"],
          ["Not found (404)", "Page is gone", "Leave it, or 301 if the content moved", "Dev"],
          ["Soft 404", "“Not found” content returns a 200 code", "Return a real 404 or add content", "Dev"],
          ["Page with redirect", "The URL redirects", "Usually fine; link to the final URL", "SEO"],
          ["Redirect error", "Loop, long chain or bad URL", "Redirect once, straight to the destination", "Dev"],
          ["Server error (5xx)", "Server failed", "Check logs, hosting and firewall", "DevOps"],
          ["401 or 403", "Googlebot is refused", "Remove the login wall or allow verified Googlebot", "DevOps"],
        ],
      },
      callout: {
        title: "Two warnings to watch",
        text: "“Indexed, though blocked by robots.txt” and “Page indexed without content” mean the page is in Google but not as you intended.",
      },
    },
    {
      toc: "Worked example",
      heading: "Worked example: rank the problem before fixing it",
      paragraphs: [
        "Our fictional B2B site has 60% of known URLs indexed. That headline hides where the work is.",
      ],
      chart: {
        caption: "Investigate first: 1,320 of 1,900 excluded URLs (69%)",
        source: "Sample data for a fictional site. Green: investigate. Grey: verify it is intentional.",
        max: 700,
        legend: [
          { label: "Investigate", tone: "lime" },
          { label: "Verify it is intentional", tone: "muted" },
        ],
        bars: [
          { label: "Crawled, not indexed", value: 620, tone: "lime" },
          { label: "Discovered, not indexed", value: 410, tone: "lime" },
          { label: "Duplicate, no canonical", value: 260, tone: "lime" },
          { label: "Page with redirect", value: 230, tone: "muted" },
          { label: "Not found (404)", value: 180, tone: "muted" },
          { label: "Noindex tag", value: 110, tone: "muted" },
          { label: "Robots.txt block", value: 60, tone: "muted" },
          { label: "Soft 404", value: 30, tone: "lime" },
        ],
      },
      after: [
        "The grey groups still need a spot check. One noindex tag on a pricing page matters more than hundreds of old redirects. Rank each group by this score, rating each factor 1–5:",
      ],
      formula: {
        expression: "Priority = Business value × Confidence in cause × Ease of fix",
        note: "For example, a noindexed pricing page scores 5 × 5 × 5 = 125. Thin tag archives score 1 × 4 × 3 = 12.",
      },
    },
    {
      toc: "URL Inspection",
      heading: "Diagnose one URL with the URL Inspection tool",
      paragraphs: [
        `Paste the full address into the search bar at the top of Search Console. The [URL Inspection tool](${URL_INSPECTION}) shows what Google knows about that page.`,
      ],
      image: {
        src: `${IMG}/url-inspection.svg`,
        alt: "Sample page not on Google, with discovery and canonical problems marked.",
        caption: "Illustration with sample data, not a real capture.",
        width: 1600,
        height: 940,
        expandable: true,
      },
      after: [
        "In this sample, Google folded the audit page into the broader SEO page and found no sitemap or internal route to it. Make the two pages clearly different, link to the audit page and add it to the sitemap. Then run **Test live URL** and request indexing once.",
        `Before you open Search Console, a quick outside check can catch the obvious blockers. Our [free page check in RankFix](${RANKFIX_CHECK}) flags noindex tags, canonical tags and status codes on a single URL.`,
      ],
    },
    {
      toc: "Four technical checks",
      heading: "Four technical checks behind many indexing problems",
      paragraphs: [
        "If several important pages share the same status, look for a common cause in the site itself. A [technical website SEO audit](/blog/technical-website-seo-audit-report) usually starts with these four checks.",
      ],
      subsections: [
        {
          heading: "1. Is your sitemap a clean list?",
          paragraphs: [
            "A sitemap tells Google which URLs you consider important. It should contain only pages that return a 200 status, allow indexing and name themselves as canonical. Remove redirects, deleted pages, filtered views and staging addresses.",
            "One sitemap file can hold up to 50,000 URLs or 50 MB uncompressed. Larger sites should split files by page type, such as services, blog and products. You can then filter the indexing report by sitemap and see which template is struggling. Update the last-modified date only when the content really changes.",
            `To find redirects, 404s and noindexed pages that slipped into your sitemap, run a site crawl in [RankFix, our site audit tool](${RANKFIX}).`,
          ],
        },
        {
          heading: "2. Can Google reach the page through links?",
          paragraphs: [
            "A page that appears only in a sitemap sends a weak signal about its place on your site. Link to it from navigation, hub pages and related articles. Use normal HTML links with descriptive anchor text, because a button that works only through a script may not be followed.",
            "A useful test is click depth. Start on the home page and count the clicks to reach a priority page. As a working rule, keep revenue pages within three clicks. For example, a guide on [generating qualified business leads](/blog/how-to-generate-qualified-business-leads) should point readers to the service page that turns that interest into an enquiry.",
          ],
        },
        {
          heading: "3. Do your canonical signals agree?",
          paragraphs: [
            "Google weighs several signals when it chooses one URL from a group of similar pages. Your canonical tag, internal links, redirects and sitemap should all name the same version. Check for mixed forms of one address: HTTP and HTTPS, www and non-www, trailing slashes and tracking parameters.",
            "Location pages need extra care. Ten city pages that differ only by the city name can look like duplicates. Give each one local services, examples, questions and contact details. Our [local SEO guide for Indian businesses](/blog/local-seo-guide-for-indian-businesses) covers how to make location content useful.",
          ],
        },
        {
          heading: "4. Does the content appear when the page is rendered?",
          paragraphs: [
            "Google can run JavaScript, but heavy client-side rendering adds a point of failure. In URL Inspection, run **Test live URL** and open the tested page. Confirm that the main heading, body copy, links and canonical tag are present in the rendered HTML. Do not place a noindex tag in the initial HTML and expect a script to remove it later; Google may stop before running the script.",
            "Thin pages are a content problem as much as a technical one. If many pages sit in “Crawled, currently not indexed”, [content marketing services](/services/content-marketing) can help rewrite or merge them into pages worth indexing.",
          ],
        },
      ],
    },
    {
      toc: "One team review",
      heading: "Bring marketing and development into one review",
      paragraphs: [
        "Indexing problems often sit between teams. Marketing knows which pages earn leads, while developers control templates, redirects and server rules. A 20-minute monthly review is enough for many smaller sites. Bring three things: priority pages that are not indexed, template changes released since the last review and pages due to be removed or moved.",
        "Agree one owner and one deadline for each issue. Before a redesign or migration, save the list of indexed pages, map every old URL to its new home and test robots rules on the live site on launch day. After indexing returns, check whether visitors act. A page that ranks but does not convert needs [conversion rate optimization](/services/conversion-optimization), not another indexing request.",
      ],
    },
    {
      toc: "30-day fix plan",
      heading: "A 30-day fix plan",
      paragraphs: [],
      timeline: [
        { date: "Days 1–3", title: "Baseline", text: "Record the report’s “last updated” date, export each reason, and filter by sitemap. Google shows at most 1,000 example URLs per reason." },
        { date: "Days 4–7", title: "Triage", text: "Mark each URL group as keep, fix, merge or remove. Start with product, service and lead pages." },
        { date: "Week 2", title: "Technical fixes", text: "Clear stray noindex tags, robots.txt blocks, 5xx errors and redirect chains." },
        { date: "Week 3", title: "Content and links", text: "Rewrite or merge thin pages. Link each priority page from at least three relevant pages (a working rule, not a Google requirement)." },
        { date: "Week 4", title: "Validate", text: "Click Validate fix once per issue. Google says validation typically takes up to about two weeks, sometimes longer." },
      ],
      after: [
        `Source for the example-URL limit and validation time: Google’s [Page indexing report help](${PAGE_INDEXING_HELP}).`,
        "**Track four numbers weekly:** priority pages indexed, pages with search impressions, 5xx errors in Crawl stats, and organic leads from fixed pages. While the report is stale, rely on the Performance report, URL Inspection and server logs.",
      ],
    },
    {
      toc: "Mistakes to avoid",
      heading: "Mistakes that waste weeks",
      paragraphs: [],
      list: [
        "**Chasing 100% indexation.** Redirects, alternates and removed pages should stay out.",
        "**Blocking a page in robots.txt to deindex it.** Google then cannot see the noindex tag.",
        "**Requesting indexing again and again.** It does not fix the cause.",
        "**Editing canonicals because a chart is flat.** Confirm with URL Inspection first.",
        "**Listing junk in sitemaps.** Include only canonical URLs you want indexed.",
      ],
    },
    {
      toc: "Update template",
      heading: "Client or leadership update template",
      paragraphs: [],
      callout: {
        title: "Copy and fill in",
        text: "Of [number] priority pages, [number] are indexed. [Number] are blocked by settings we control and will be fixed by [date]. [Number] need better content. Report data is current to [date].",
      },
    },
    {
      toc: "Conclusion",
      heading: "Conclusion",
      paragraphs: [
        "Treat indexing as a revenue check, not a cleanup exercise. Confirm the report date, find the pages that matter, fix the cause and then validate. Start this week with your ten most valuable URLs in URL Inspection.",
        `Indexing also decides AI search visibility. Google says a page must be [indexed and eligible to show a snippet](${AI_FEATURES}) to appear in AI Overviews and AI Mode. Our guide to [SEO in the AI era](/blog/evolution-of-seo-in-the-ai-era) covers what else matters there.`,
        `Want a head start? Run your key pages through [RankFix](${RANKFIX}) to spot crawl and indexing blockers in minutes.`,
        "**Need help?** Explore Tesoap Lab’s [search engine optimization services](/services/seo) or [request an audit](/contact?intent=audit).",
      ],
    },
  ],
  faqs: [
    { question: "How long does Google take to index a new page?", answer: "There is no guaranteed time. In IndexCheckr’s tracked pages, those that were indexed took 27.4 days on average." },
    { question: "What is the difference between “Discovered” and “Crawled, currently not indexed”?", answer: "Discovered means Google knows the URL but has not crawled it. Crawled means Google fetched it and has not indexed it. Check discovery and server capacity for the first, and page value and duplication for the second." },
    { question: "Does requesting indexing guarantee a listing?", answer: "No. It asks Google to look again. Fix the cause first." },
    { question: "Should every page be indexed?", answer: "No. Redirects, alternate versions, removed pages and private pages should usually stay out." },
    { question: "Can robots.txt remove a page from Google?", answer: "Not reliably. To remove a page, allow crawling and add a noindex tag, so Google can read the instruction." },
    { question: "Do indexing problems affect AI Overviews and AI Mode?", answer: "Yes. Google says a page must be indexed and eligible to show a snippet to appear in its generative AI search features. Meeting this does not guarantee inclusion." },
    { question: "Why has my indexing report stopped updating?", answer: "The delay may be on Google’s side. Check individual pages with URL Inspection and watch the Performance report before changing your site." },
  ],
  sources: [
    { label: "Peretz Agency, Search Console Page indexing report not updating", url: REPORT_DELAY },
    { label: "IndexCheckr, Google indexing study", url: INDEXCHECKR },
    { label: "Suff Digital, non-indexable pages on small business sites (September 2026)", url: SUFF_DIGITAL },
    { label: "Google Search Console Help, Page indexing report", url: PAGE_INDEXING_HELP },
    { label: "Google Search Console Help, guidance for small sites", url: SMALL_SITES },
    { label: "Google Search Console Help, URL Inspection tool", url: URL_INSPECTION },
    { label: "Google Search Central, AI features and your website", url: AI_FEATURES },
  ],
};
