import type { LucideIcon } from "lucide-react";

export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export type ServiceSlug =
  | "seo"
  | "google-ads"
  | "performance-marketing"
  | "local-seo"
  | "content-marketing"
  | "conversion-optimization";

export interface Service {
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  icon: LucideIcon;
  tagline: string;
  description: string;
  capabilities: string[];
  heroHeadline: string;
  overview: string[];
  /** Optional related guide linked under the overview, e.g. "Pages missing from Google? Learn how to" + link. */
  guide?: { text: string; label: string; href: string };
  problems: { title: string; description: string }[];
  approach: { title: string; description: string }[];
  benefits: string[];
  deliverables: string[];
  faqs: FAQ[];
  metaTitle: string;
  metaDescription: string;
}

export interface CaseStudyMetric {
  label: string;
  value: string;
}

export interface CaseStudy {
  slug: string;
  client: string;
  industry: string;
  /** true until real, client-approved case studies replace demo content */
  isDemo: boolean;
  summary: string;
  challenge: string;
  strategy: string;
  services: string[];
  metrics: CaseStudyMetric[];
  art: ArtVariant;
}

export interface Industry {
  slug: string;
  name: string;
  icon: LucideIcon;
  description: string;
  focus: string[];
  art: ArtVariant;
}

export interface Testimonial {
  id: string;
  name: string;
  designation: string;
  company: string;
  quote: string;
  photo?: string;
  /** true for placeholder copy that must not be presented as a real review */
  isSample: boolean;
}

export interface CodeSnippet {
  /** Optional label above the snippet, e.g. "robots.txt (illustrative)". */
  caption?: string;
  text: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  /** Shorter <title> for search results when the headline is long (keep under ~60 characters). */
  seoTitle?: string;
  excerpt: string;
  category: string;
  date: string;
  readingMinutes: number;
  author: string;
  authorType?: "Person" | "Organization";
  art: ArtVariant;
  coverImage?: { src: string; alt: string; width?: number; height?: number };
  /** Paragraph and list text may contain inline links written as [label](/path or https://...) and **bold**. */
  content: {
    heading?: string;
    /** Short label for the table of contents (defaults to the heading). */
    toc?: string;
    paragraphs: string[];
    list?: string[];
    /** Preformatted snippet (robots.txt, HTML tags, headers) shown after the paragraphs. */
    code?: CodeSnippet;
    subsections?: { heading: string; paragraphs: string[]; code?: CodeSnippet; list?: string[] }[];
    table?: { caption: string; head: string[]; rows: string[][] };
    timeline?: { date: string; title: string; text: string }[];
    stats?: { value: string; label: string }[];
    image?: { src: string; alt: string; caption?: string; width?: number; height?: number; expandable?: boolean };
    chart?: {
      caption: string;
      source: string;
      max: number;
      min?: number;
      unit?: string;
      benchmark?: { value: number; label: string };
      legend?: { label: string; tone?: "lime" | "violet" | "muted" }[];
      bars: {
        label: string;
        value: number;
        displayValue?: string;
        group?: string;
        tone?: "lime" | "violet" | "muted";
      }[];
    };
    formula?: { expression: string; note?: string };
    comparison?: {
      caption: string;
      source: string;
      before: {
        badge: string;
        headline: string;
        sub?: string;
        items: string[];
        cta: string;
        note: string;
      };
      after: {
        badge: string;
        headline: string;
        sub?: string;
        items: string[];
        cta: string;
        note: string;
      };
    };
    loop?: {
      caption: string;
      source: string;
      footer: string;
      steps: { step: string; title: string; detail: string; highlight?: boolean }[];
    };
    callout?: { title: string; text: string };
    diagram?: {
      columns: { title: string; items: string[]; outcome: string }[];
      footer: string;
    };
    practices?: { term: string; text: string }[];
    pills?: string[];
    after?: string[];
  }[];
  /** "In short" summary box shown above the article body. */
  /** Subtitle under the headline (defaults to the excerpt). */
  deck?: string;
  summary?: string[];
  tags?: string[];
  note?: string;
  citation?: boolean;
  faqs?: { question: string; answer: string }[];
  sources?: { label: string; url: string }[];
}

export type ArtVariant = "orbit" | "bars" | "waves" | "grid" | "rings" | "steps" | "skyline";
