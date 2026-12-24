import type { BlogPost } from "@/types";

const DATAREPORTAL = "https://datareportal.com/reports/digital-2027-singapore";
const DREAMDATA = "https://www.prnewswire.co.uk/news-releases/dreamdata-linkedin-ads-benchmarks-report-2026-linkedin-outperforms-all-platforms-delivering-positive-return-on-ad-spend-302709177.html";
const EDELMAN = "https://www.edelman.com/sites/g/files/aatuss191/files/2026-11/2026%20Edelman-LinkedIn%20B2B%20Thought%20Leadership%20Impact%20Report.pdf";
const IMAGE_SPECS = "https://www.linkedin.com/help/lms/answer/a426534";
const LEAD_GEN_SPECS = "https://business.linkedin.com/advertise/ads/sponsored-content/lead-gen-ads/specs";
const B2BLAST = "https://b2blast.com/blog/linkedin-ads-benchmarks-2026";
const LIST_REQUIREMENTS = "https://www.linkedin.com/help/lms/answer/a423102";
const INSIGHT_TAG = "https://www.linkedin.com/help/lms/answer/86492";
const AUDIENCE_SIZE = "https://www.linkedin.com/help/lms/answer/a423690";
const BUDGET = "https://business.linkedin.com/advertise/ads/best-practices/maximize-your-budget?lr=1";
const CPC_MARKETING_AGENCY = "https://marketingagency.sg/linkedin-ads-cost/";
const CPC_MILLENNIAL_MINDS = "https://millennialminds.sg/blog/linkedin-ads-cost-singapore-2026.html";
const CPC_PAPERCUT = "https://papercutsg.com/post/linkedin-ads-for-singapore-b2b-cost-targeting-setup";
const CPC_HALO = "https://halotechmedia.sg/blog/linkedin-ads-b2b-singapore-guide-2/";
const CPC_DIGIMAU = "https://www.digimau.com/linkedin-ads-cost-singapore/";
const PDPC_DNC = "https://www.pdpc.gov.sg/-/media/Files/PDPC/PDF-Files/Advisory-Guidelines/Advisory-Guidelines-on-the-DNC-Provisions-1-Feb-2021.pdf";

export const linkedinAdsB2bSingapore: BlogPost = {
  slug: "linkedin-ads-b2b-singapore",
  title: "LinkedIn Ads for B2B companies in Singapore",
  seoTitle: "LinkedIn Ads for B2B Companies in Singapore (2027 Guide)",
  excerpt: "Costs in S$, ad formats, targeting and a 90-day plan for Singapore B2B marketers.",
  category: "Paid Media",
  date: "2026-12-23",
  readingMinutes: 9,
  author: "Paras Sangwan",
  authorType: "Person",
  art: "bars",
  coverImage: {
    src: "/images/blog/covers/linkedin-ads-b2b-singapore.svg",
    alt: "LinkedIn Ads for B2B in Singapore — Costs, formats, targeting & a 90-day plan",
    width: 1600,
    height: 900,
  },
  deck: "A 2027 playbook for technology and B2B marketers: what it costs, what to run and how to prove pipeline.",
  tags: ["LinkedIn Ads", "B2B Marketing", "Singapore", "LinkedIn Ads Cost", "Lead Generation"],
  citation: true,
  note: "Data note: Cost-per-click figures are agency estimates read in December 2026, and their methods are mostly undisclosed. Lead, opportunity and customer numbers are planning calculations based on stated assumptions, not guaranteed results. Harbourline Cloud is a fictional company.",
  summary: [
    `LinkedIn reports [5.70 million members in Singapore](${DATAREPORTAL}), up 11.8% in a year. These are registered accounts, not monthly users.`,
    `Dreamdata puts the average B2B journey at [272 days](${DREAMDATA}). Judging ads at day 30 will mislead you.`,
    "Plan on about S$12 a click until your own data says otherwise. Published Singapore estimates run from S$3.50 to S$28.",
    "A S$6,000 monthly test can yield about 65 form leads under the assumptions below.",
  ],
  content: [
    {
      paragraphs: [
        "LinkedIn is worth testing if one customer is worth thousands of dollars and you can name who buys. It is a poor fit for cheap, impulse products. In Singapore, the winners will not be whoever buys the cheapest clicks. They will be whoever stays in front of a small buying group long enough to make its shortlist.",
      ],
    },
    {
      toc: "Why LinkedIn matters",
      heading: "Why LinkedIn matters for Singapore B2B",
      paragraphs: [
        `The reach is there, but read the headline number carefully. LinkedIn's Singapore figure equals [112.3% of the adult population](${DATAREPORTAL}). That is possible because it counts registered accounts, including inactive ones. Use it as a ceiling, never as your forecast.`,
        "The stronger argument is how B2B buying works.",
      ],
      stats: [
        { value: "272 days", label: "Average journey length, up from 211 (Dreamdata 2026)" },
        { value: "10", label: "Stakeholders per journey, up from 6.8 (Dreamdata 2026)" },
        { value: "88", label: "Touchpoints per journey, up from 76 (Dreamdata 2026)" },
      ],
      chart: {
        caption: "Return on ad spend by platform",
        source: "Dreamdata 2026. Dreamdata sells attribution software and measured its own customers.",
        max: 140,
        unit: "%",
        bars: [
          { label: "LinkedIn", value: 121, tone: "lime" },
          { label: "Google Search", value: 67, tone: "violet" },
          { label: "Meta", value: 51, tone: "muted" },
        ],
      },
      after: [
        "Dreamdata sells attribution software and measured its own customers. Treat the return figures as directional, not as a promise for your account.",
        `Content decides shortlists too. In the [2026 Edelman-LinkedIn report](${EDELMAN}), 48% of decision-makers said thought leadership influenced who made the first list. And 76% of final decision-makers said weak or missing content helped remove a vendor.`,
      ],
    },
    {
      toc: "Ad formats",
      heading: "Which ad formats to run",
      paragraphs: [
        "Start with three formats: Thought Leader Ads for attention, Document Ads for education and Lead Gen Forms for capture.",
      ],
      table: {
        caption: "LinkedIn ad formats and their best job",
        head: ["Format", "Best job", "Practical note"],
        rows: [
          ["Thought Leader Ad", "Warm up cold buyers", "Sponsor a post by a founder or specialist"],
          ["Document Ad", "Teach and qualify", "Previews a guide inside the feed"],
          ["Single Image Ad", "Retargeting and offers", "Image up to 5 MB, jpg, png or gif"],
          ["Video Ad", "Show the product", "Put the point in the first seconds, with captions"],
          ["Lead Gen Form", "Capture demand", "Fields prefill from the profile; headline up to 60 characters"],
        ],
      },
      after: [
        `Check LinkedIn's current specifications for [single image ads](${IMAGE_SPECS}) and [Lead Gen Forms](${LEAD_GEN_SPECS}) before you build.`,
      ],
    },
    {
      paragraphs: [],
      comparison: {
        caption: "Teach first, then ask: two ads for a fictional company",
        source: "Illustrative mockups, not screenshots. Harbourline Cloud is fictional.",
        before: {
          badge: "Document ad",
          headline: "Month-end close taking 9 days? See where finance teams lose time.",
          sub: "Harbourline Cloud · Promoted",
          items: ["The Faster Close", "A checklist for Singapore CFOs", "Swipe · page 1 of 6"],
          cta: "Download",
          note: "Get the checklist",
        },
        after: {
          badge: "Lead Gen Form",
          headline: "Book a 20-minute close review",
          sub: "Details prefilled",
          items: ["Name (prefilled)", "Work email", "Company (prefilled)", "Which accounting system do you use?"],
          cta: "Request my review",
          note: "Consent checkbox: “I agree to be contacted about this request.” Links to the privacy policy.",
        },
      },
      after: [
        "Notice the fourth field. One sharp qualifying question helps sales sort leads. Extra fields usually cost you completions.",
      ],
    },
    {
      paragraphs: [],
      chart: {
        caption: "Thought Leader Ads win clicks, not website visits",
        source: "Median CTR. ZenABM 2026, 2,828 ads from 7 B2B SaaS firms, via b2blast. Global, not Singapore.",
        max: 3,
        unit: "%",
        legend: [
          { label: "All clicks", tone: "lime" },
          { label: "Clicks to the landing page", tone: "muted" },
        ],
        bars: [
          { group: "Thought Leader", label: "All clicks", value: 2.68, tone: "lime" },
          { group: "Thought Leader", label: "Landing page clicks", value: 0.29, tone: "muted" },
          { group: "Single image", label: "All clicks", value: 0.42, tone: "lime" },
          { group: "Single image", label: "Landing page clicks", value: 0.42, tone: "muted" },
          { group: "Carousel", label: "All clicks", value: 0.32, tone: "lime" },
          { group: "Carousel", label: "Landing page clicks", value: 0.31, tone: "muted" },
          { group: "Video", label: "All clicks", value: 0.24, tone: "lime" },
          { group: "Video", label: "Landing page clicks", value: 0.24, tone: "muted" },
        ],
      },
      after: [
        `Do not judge a Thought Leader Ad by click-through rate alone. [Only 15.7% of its clicks reached a landing page](${B2BLAST}) in this sample. Use it for reach and recall, and measure visits separately.`,
      ],
    },
    {
      toc: "Targeting",
      heading: "Targeting the Singapore buying committee",
      paragraphs: [
        "Target the group that buys, not just the person who signs. Singapore is small, so every extra filter shrinks your pool fast.",
      ],
      table: {
        caption: "Who to reach and what to show them",
        head: ["Buying role", "Example titles or functions", "What to show them"],
        rows: [
          ["Champion", "Operations or IT manager", "How-to guides, product walkthroughs"],
          ["Economic buyer", "CFO, COO, managing director", "Cost of the problem, payback model"],
          ["Technical check", "IT, security, data teams", "Integration and security notes"],
          ["Hidden buyers", "Procurement, finance, legal", "Terms, compliance, customer proof"],
        ],
      },
    },
    {
      paragraphs: [],
      subsections: [
        {
          heading: "Three audiences to build",
          paragraphs: [],
          list: [
            `**Account list.** Upload your target companies. A list needs [at least 300 rows and 300 matched members](${LIST_REQUIREMENTS}).`,
            "**Role-based prospecting.** Combine location, job function, seniority and company size. Add one layer at a time and watch the estimate.",
            `**Retargeting.** Use website visitors through the [Insight Tag](${INSIGHT_TAG}), video viewers and form openers.`,
          ],
        },
      ],
      after: [
        `An ad set can run with [300 members, though LinkedIn suggests far more](${AUDIENCE_SIZE}). Singapore niches often cannot reach the large sizes advised globally. Merge thin segments before you split budget.`,
      ],
    },
    {
      toc: "Costs and budget",
      heading: "What it costs, and the budget maths",
      paragraphs: [
        `Budget with your own maths, because published benchmarks conflict. LinkedIn's floor is [US$10 a day per campaign](${BUDGET}), but a floor is not a useful test.`,
      ],
      chart: {
        caption: "Singapore CPC estimates disagree widely",
        source: "Published cost-per-click range in S$, by agency. Agency estimates read Dec 2026; methods mostly undisclosed.",
        max: 30,
        unit: "",
        legend: [
          { label: "Low estimate", tone: "muted" },
          { label: "High estimate", tone: "lime" },
        ],
        bars: [
          { group: "marketingagency.sg", label: "Low", value: 3.5, displayValue: "S$3.50", tone: "muted" },
          { group: "marketingagency.sg", label: "High", value: 12, displayValue: "S$12", tone: "lime" },
          { group: "Millennial Minds", label: "Low", value: 7.83, displayValue: "S$7.83", tone: "muted" },
          { group: "Millennial Minds", label: "High", value: 10, displayValue: "S$10", tone: "lime" },
          { group: "Papercut", label: "Low", value: 8, displayValue: "S$8", tone: "muted" },
          { group: "Papercut", label: "High", value: 15, displayValue: "S$15", tone: "lime" },
          { group: "Halo Tech Media", label: "Low", value: 8, displayValue: "S$8", tone: "muted" },
          { group: "Halo Tech Media", label: "High", value: 20, displayValue: "S$20", tone: "lime" },
          { group: "Digimau", label: "Low", value: 12, displayValue: "S$12", tone: "muted" },
          { group: "Digimau", label: "High", value: 28, displayValue: "S$28", tone: "lime" },
        ],
      },
      after: [
        `Sources: [marketingagency.sg](${CPC_MARKETING_AGENCY}), [Millennial Minds](${CPC_MILLENNIAL_MINDS}), [Papercut](${CPC_PAPERCUT}), [Halo Tech Media](${CPC_HALO}), [Digimau](${CPC_DIGIMAU}).`,
      ],
    },
    {
      paragraphs: [],
      subsections: [
        {
          heading: "Cost per lead for a S$6,000 month",
          paragraphs: [
            `LinkedIn has cited a [13% average Lead Gen Form conversion rate](${B2BLAST}), a global figure. The table shows what happens if you do worse.`,
          ],
        },
      ],
      table: {
        caption: "Cost per lead by click cost and conversion rate",
        head: ["Cost per click", "6% conversion", "10% conversion", "13% conversion"],
        rows: [
          ["S$8 (750 clicks)", "S$133", "S$80", "S$62"],
          ["S$12 (500 clicks)", "S$200", "S$120", "S$92"],
          ["S$20 (300 clicks)", "S$333", "S$200", "S$154"],
        ],
      },
      after: [
        "In the S$12 and 13% case, 500 clicks give 65 leads. Assume 25% qualify, 40% of those become opportunities and 20% close. That is about 16 qualified leads, 6.5 opportunities and 1.3 customers.",
        "Those last three rates are placeholders, so use your CRM's. Break-even rule: 1.3 customers must earn more than S$6,000 plus creative and sales costs in gross profit.",
      ],
    },
    {
      toc: "90-day playbook",
      heading: "A 90-day full-funnel playbook",
      paragraphs: [
        "Run education first and capture second. Ninety days is shorter than a typical journey, so judge leading signals, not closed revenue.",
      ],
      timeline: [
        { date: "Days 1–14", title: "Set up", text: "Insight Tag, conversions, CRM sync, account list, 3 offers. Gate: a test lead reaches the CRM with its source." },
        { date: "Days 15–45", title: "Teach (about 60% of spend)", text: "Thought Leader and Document Ads to the account list and roles. Gate: target accounts are being reached and reading." },
        { date: "Days 46–75", title: "Capture (shift to about 50/50)", text: "Retarget engagers with Lead Gen Forms and case studies. Gate: sales accepts the leads." },
        { date: "Days 76–90", title: "Decide", text: "Cut weak segments, scale winners, report pipeline. Gate: cost per qualified lead fits your deal value." },
      ],
      after: ["This is a recommended plan, and the budget splits are starting points."],
    },
    {
      paragraphs: [],
      subsections: [
        {
          heading: "Offers that earn a click",
          paragraphs: [],
          list: [
            "A benchmark or checklist specific to Singapore",
            "A cost calculator a CFO can forward",
            "A two-page security and integration brief",
            "A customer story with a named result and permission to use it",
          ],
        },
      ],
      after: [
        `Buyers forward useful material. In Edelman's study, [89% shared it privately](${EDELMAN}), and useful data was the top reason to share.`,
      ],
    },
    {
      toc: "Measurement and privacy",
      heading: "Measurement, privacy and common mistakes",
      paragraphs: [
        "Report pipeline by account, not just cost per lead. A cheap lead that sales rejects is expensive, so agree first on [what makes a lead qualified](/blog/how-to-generate-qualified-business-leads).",
      ],
      table: {
        caption: "What to track, and when",
        head: ["When", "Track", "Question it answers"],
        rows: [
          ["Weekly", "Reach in target accounts, CTR, cost per click", "Are the right people seeing it?"],
          ["Fortnightly", "Form completion, sales-accepted leads", "Is the offer attracting buyers?"],
          ["Monthly", "Accounts engaged, meetings, opportunities", "Is it creating pipeline?"],
          ["Quarterly", "Revenue and payback", "Should we scale?"],
        ],
      },
    },
    {
      paragraphs: [],
      subsections: [
        {
          heading: "Privacy in Singapore",
          paragraphs: [
            `PDPC guidance says genuine [B2B marketing messages fall outside the Do Not Call rules](${PDPC_DNC}). That exception has limits. Pitching someone for a personal purpose brings the rules back. Data protection duties can still apply, so state why you collect details, link your privacy notice and honour opt-outs. Check your case with a lawyer.`,
          ],
        },
        {
          heading: "Seven mistakes to avoid",
          paragraphs: [],
          list: [
            "Launching before conversion tracking works.",
            "Asking cold audiences to book a demo.",
            "Splitting a small budget across many thin audiences.",
            "Sending ad traffic to the home page.",
            "Running one creative until people tire of it.",
            "Letting leads wait days for a reply.",
            "Judging the channel at day 30.",
          ],
        },
      ],
    },
    {
      toc: "Writing the ads",
      heading: "Writing ads that buyers actually read",
      paragraphs: [
        "Good targeting only buys you a moment. The creative has to earn the next one. Most B2B ads fail because they describe the vendor instead of the buyer's problem.",
        "Open with a situation your reader recognises. Name the role, the task and the cost of getting it wrong. Then offer one useful thing. Keep the product in the background until the buyer shows interest.",
      ],
      table: {
        caption: "Weak and stronger ad openings",
        head: ["Weak opening", "Stronger opening", "Why it works"],
        rows: [
          ["We are a leading cloud finance platform.", "Still closing the books in spreadsheets?", "Starts with the reader's task"],
          ["Book a demo today.", "See the checklist before your next month-end.", "Asks for a small step"],
          ["Our AI transforms operations.", "Three approval delays that slow finance teams.", "Promises something specific"],
        ],
      },
      after: [
        "Test one variable at a time. Run two openings against the same audience with the same image. Once a winner is clear, test the offer, then the format. Refresh creative when click-through falls while the same people keep seeing the ad.",
        "Local detail helps when it is true. Mention Singapore rules, regional teams or multi-currency reporting only if your product deals with them. A skyline photo does not make an ad relevant. Use plain English, short sentences and real people where you have permission.",
      ],
    },
    {
      toc: "From click to meeting",
      heading: "From click to meeting",
      paragraphs: [
        "The [page after the click](/blog/landing-page-optimization-singapore) decides whether your spend becomes pipeline. It should repeat the promise in the ad, in the same words. A buyer who clicks on a checklist should not land on a general product tour.",
        "Check five things before launch:",
      ],
      list: [
        "The headline matches the ad.",
        "The page loads quickly and reads well on a phone. Our [free page check](https://rankfix.vrumo.in/#free-check) covers both.",
        "One main action is visible without hunting.",
        "Proof sits near the form, such as a customer quote used with permission.",
        "The privacy notice is easy to find.",
      ],
      after: [
        "Agree on follow-up with sales before the first lead arrives. Decide who replies, how fast and with what. A checklist download is not a request for a sales call. Send the promised item first, then a helpful question. A demo request deserves a reply the same working day.",
        "Record why sales rejects a lead: wrong role, wrong company size, no current need or bad contact details. Review these reasons every fortnight and adjust your audience or form. This loop often improves results more than another round of bidding changes.",
      ],
    },
    {
      toc: "Worked example",
      heading: "Worked example: splitting a S$6,000 month",
      paragraphs: [
        "Harbourline Cloud, the fictional company above, sells finance software to mid-sized firms. It puts S$3,600 into education and S$2,400 into capture.",
        "At S$12 a click, that buys about 300 learning clicks and 200 capture clicks. Assume only the capture clicks reach a lead form. At 13% conversion, the month yields about 26 leads, or roughly S$231 each on total spend.",
      ],
      formula: {
        expression: "S$2,400 ÷ S$12 = 200 clicks × 13% = 26 leads → S$6,000 ÷ 26 ≈ S$231 per lead",
        note: "Illustrative maths for a fictional company, using the planning assumptions above.",
      },
      after: [
        "Using the same placeholder rates, that means about 6 or 7 qualified leads, 2 or 3 opportunities and 0.5 customers a month. This is well below the 65 leads possible when every click goes to a form. The gap is the price of warming up buyers. Whether it pays off depends on later conversion, so track both groups separately.",
        "If you want help planning a test, see our [performance marketing services](/services/performance-marketing) or [book a free growth audit](/contact?intent=audit).",
      ],
    },
  ],
  faqs: [
    { question: "How much should a Singapore B2B company spend on LinkedIn Ads?", answer: "As a planning view, S$3,000 to S$8,000 a month is a sensible test. Below that, results come too slowly to read." },
    { question: "Are LinkedIn Ads better than Google Ads?", answer: "They do different jobs. Search catches people already looking. LinkedIn reaches named roles before they search. Many B2B firms need both." },
    { question: "How long before results show?", answer: "Expect engagement signals in weeks and leads within one to two months. Revenue takes much longer." },
  ],
  sources: [
    { label: "DataReportal, Digital 2027 Singapore", url: DATAREPORTAL },
    { label: "Dreamdata, LinkedIn Ads Benchmarks Report 2026 (press release)", url: DREAMDATA },
    { label: "Edelman and LinkedIn, 2026 B2B Thought Leadership Impact Report", url: EDELMAN },
    { label: "b2blast, LinkedIn Ads benchmarks 2026 (including ZenABM data)", url: B2BLAST },
    { label: "LinkedIn Help, single image ad specifications", url: IMAGE_SPECS },
    { label: "LinkedIn, Lead Gen Form specifications", url: LEAD_GEN_SPECS },
    { label: "LinkedIn Help, list upload requirements", url: LIST_REQUIREMENTS },
    { label: "LinkedIn Help, Insight Tag", url: INSIGHT_TAG },
    { label: "LinkedIn Help, audience size", url: AUDIENCE_SIZE },
    { label: "LinkedIn, campaign budget guidance", url: BUDGET },
    { label: "marketingagency.sg, LinkedIn Ads cost", url: CPC_MARKETING_AGENCY },
    { label: "Millennial Minds, LinkedIn Ads cost in Singapore 2026", url: CPC_MILLENNIAL_MINDS },
    { label: "Papercut, LinkedIn Ads for Singapore B2B", url: CPC_PAPERCUT },
    { label: "Halo Tech Media, LinkedIn Ads B2B Singapore guide", url: CPC_HALO },
    { label: "Digimau, LinkedIn Ads cost in Singapore", url: CPC_DIGIMAU },
    { label: "Singapore PDPC, Advisory Guidelines on the Do Not Call Provisions", url: PDPC_DNC },
  ],
};
