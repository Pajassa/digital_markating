import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts, getPost } from "@/data/blog";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CoverArt } from "@/components/ui/CoverArt";
import { BlogCard } from "@/components/ui/BlogCard";
import { JsonLd } from "@/components/ui/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { absoluteUrl, articleSchema, buildMetadata, faqSchema } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { TableOfContents, ShareButton, CitationBox } from "@/components/blog/ArticleTools.client";
import { siteConfig } from "@/config/site";

const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const linkClass = "font-medium text-lime underline decoration-lime/40 underline-offset-4 transition-colors hover:decoration-lime";

/** Renders inline [label](href) links and **bold** inside article text. */
function Rich({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const [, label, href] = link;
          return href.startsWith("/")
            ? <Link key={i} href={href} className={linkClass}>{label}</Link>
            : <a key={i} href={href} target="_blank" rel="noopener" className={linkClass}>{label}</a>;
        }
        const bold = part.match(/^\*\*([^*]+)\*\*$/);
        if (bold) return <strong key={i} className="font-semibold text-white">{bold[1]}</strong>;
        const em = part.match(/^\*([^*]+)\*$/);
        if (em) return <em key={i}>{em[1]}</em>;
        return part;
      })}
    </>
  );
}

function Paras({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return <div className="space-y-5">{items.map((p) => <p key={p}><Rich text={p} /></p>)}</div>;
}

const barToneClass = {
  lime: "bg-lime",
  violet: "bg-violet-soft",
  muted: "bg-white/35",
} as const;

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-2 border-l-2 border-lime pl-6">
      {items.map((li) => <li key={li}><Rich text={li} /></li>)}
    </ul>
  );
}

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  const title = p.seoTitle ?? p.title;
  const meta = buildMetadata({ title, description: p.excerpt, path: `/blog/${p.slug}`, type: "article", publishedTime: p.date });
  if (p.coverImage?.width && p.coverImage.height) {
    const image = { url: absoluteUrl(p.coverImage.src), width: p.coverImage.width, height: p.coverImage.height, alt: p.coverImage.alt };
    meta.openGraph = { ...meta.openGraph, images: [image] };
    meta.twitter = { ...meta.twitter, images: [image.url] };
  }
  // Long headlines would be truncated in search results once " | Tesoap Lab" is appended — drop the suffix for those.
  return title.length > 47 ? { ...meta, title: { absolute: title } } : meta;
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const path = `/blog/${post.slug}`;
  const others = posts.filter((p) => p.slug !== post.slug);
  const related = others.slice(0, 3);
  const latest = [...others].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
  const toc = [
    ...post.content.filter((b) => b.heading).map((b) => ({ id: slugify(b.heading!), label: b.toc ?? b.heading! })),
    ...(post.faqs ? [{ id: "faq", label: "FAQ" }] : []),
    ...(post.sources ? [{ id: "sources", label: "Sources" }] : []),
  ];

  return (
    <>
      <article>
        <header className="relative overflow-hidden pb-12 pt-32 sm:pt-40">
          <div aria-hidden className="grid-bg noise-mask absolute inset-0" />
          <div className="container-x relative max-w-4xl">
            <Breadcrumbs items={[{ name: "Insights", path: "/blog" }, { name: post.title, path }]} />
            <p className="mt-10 font-mono text-xs text-muted">
              <span className="rounded-full bg-lime px-3 py-1 text-ink">{post.category}</span>
              <span className="ml-3"><time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read · {post.author}</span>
            </p>
            <h1 className="mt-6 text-4xl leading-[1.05] font-semibold sm:text-6xl">{post.title}</h1>
            <p className="mt-6 text-xl leading-relaxed text-muted">{post.deck ?? post.excerpt}</p>
          </div>
        </header>
        <div className="container-x max-w-5xl">
          {post.coverImage ? (
            <Image
              src={post.coverImage.src}
              alt={post.coverImage.alt}
              width={post.coverImage.width ?? 1000}
              height={post.coverImage.height ?? 429}
              preload
              sizes="(max-width: 1024px) 100vw, 1024px"
              unoptimized={post.coverImage.src.endsWith(".svg")}
              className={post.coverImage.width ? "h-auto w-full rounded-[28px] border border-line" : "aspect-[21/9] w-full rounded-[28px] border border-line object-cover"}
            />
          ) : (
            <CoverArt variant={post.art} label={`Featured illustration for “${post.title}”`} className="aspect-[21/9] rounded-[28px]" />
          )}
        </div>
        <div className="container-x max-w-[1320px] py-12 sm:py-16">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-muted">Tags</span>
              {(post.tags ?? [post.category]).map((t) => (
                <Link key={t} href="/blog" className="rounded-lg bg-violet/25 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-violet-soft transition-colors hover:bg-violet/40">{t}</Link>
              ))}
            </div>
            <ShareButton title={post.title} />
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-[280px_minmax(0,1fr)] xl:grid-cols-[280px_minmax(0,1fr)_300px]">
            {toc.length > 0 && (
              <div className="lg:sticky lg:top-28 lg:self-start">
                <TableOfContents items={toc} />
              </div>
            )}

            <div className="min-w-0">
              <div className="space-y-10 text-lg leading-[1.8] text-white/85">
                {post.summary && (
                  <aside aria-labelledby="in-short" className="rounded-[var(--radius-card)] border border-line bg-ink-2 p-6 sm:p-8">
                    <p id="in-short" className="font-mono text-sm font-medium uppercase tracking-widest"><span className="bg-lime px-2 py-0.5 text-ink">In short</span></p>
                    <List items={post.summary} />
                  </aside>
                )}
                {post.content.map((block, i) => (
                  <section key={i}>
                    {block.heading && <h2 id={slugify(block.heading)} className="mb-4 scroll-mt-28 text-2xl font-semibold text-white sm:text-3xl">{block.heading}</h2>}
                    <Paras items={block.paragraphs} />
                    {block.list && <List items={block.list} />}
                    {block.subsections?.map((sub) => (
                      <div key={sub.heading} className="mt-8">
                        <h3 className="mb-3 text-xl font-semibold text-white">{sub.heading}</h3>
                        <Paras items={sub.paragraphs} />
                        {sub.list && <List items={sub.list} />}
                      </div>
                    ))}
                    {block.timeline && (
                      <ol className="mt-6 border-t border-line">
                        {block.timeline.map((t) => (
                          <li key={t.title} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[110px_minmax(0,1fr)] sm:gap-4">
                            <span className="pt-1 font-mono text-sm font-medium text-lime">{t.date}</span>
                            <div>
                              <h3 className="text-lg font-semibold text-white">{t.title}</h3>
                              <p className="mt-1 text-base leading-relaxed">{t.text}</p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    )}
                    {block.stats && (
                      <ul className={block.stats.length === 4 ? "mt-6 grid gap-3 sm:grid-cols-2" : "mt-6 grid gap-3 sm:grid-cols-3"}>
                        {block.stats.map((st) => (
                          <li key={st.label} className="rounded-2xl border border-line bg-ink-2 p-5">
                            <strong className="block font-display text-4xl font-semibold leading-none tracking-tight text-lime tabular-nums">{st.value}</strong>
                            <span className="mt-2 block text-sm leading-snug text-muted">{st.label}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {block.image && (
                      <figure className="mt-6 overflow-hidden rounded-2xl border border-line bg-ink-2">
                        <Image
                          src={block.image.src}
                          alt={block.image.alt}
                          width={block.image.width ?? 1000}
                          height={block.image.height ?? 563}
                          sizes="(max-width: 1024px) 100vw, (max-width: 1280px) 65vw, 600px"
                          unoptimized={block.image.src.endsWith(".svg")}
                          className="h-auto w-full object-cover"
                        />
                        {block.image.expandable && (
                          <a href={block.image.src} target="_blank" rel="noopener noreferrer" className="block px-5 pt-3 text-sm font-medium text-lime underline underline-offset-4">
                            View full-size image<span className="sr-only">: {block.image.alt} (opens in a new tab)</span>
                          </a>
                        )}
                        {block.image.caption && (
                          <figcaption className="border-t border-line px-5 py-3 text-xs text-muted">{block.image.caption}</figcaption>
                        )}
                      </figure>
                    )}
                    {block.chart && (() => {
                      const chart = block.chart;
                      const unit = chart.unit ?? "%";
                      const diverging = chart.min !== undefined && chart.min < 0;
                      const absMax = diverging ? Math.max(Math.abs(chart.min!), Math.abs(chart.max)) : chart.max;
                      return (
                        <figure className="mt-6 rounded-2xl border border-line bg-ink-2 p-6">
                          <figcaption className="mb-4 font-display text-lg font-semibold text-white">{chart.caption}</figcaption>
                          {chart.legend && (
                            <div className="mb-4 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted">
                              {chart.legend.map((item) => (
                                <span key={item.label} className="inline-flex items-center gap-2">
                                  <span aria-hidden className={`inline-block size-2.5 rounded-sm ${barToneClass[item.tone ?? "lime"]}`} />
                                  {item.label}
                                </span>
                              ))}
                            </div>
                          )}
                          <ul className="relative space-y-4">
                            {chart.benchmark && !diverging && (
                              <div
                                aria-hidden
                                className="pointer-events-none absolute inset-y-0 z-10 mr-[76px] left-0 right-0"
                              >
                                <div
                                  className="h-full border-l border-dashed border-white/40"
                                  style={{ marginLeft: `${(chart.benchmark.value / chart.max) * 100}%` }}
                                />
                              </div>
                            )}
                            {chart.bars.map((b, bi) => {
                              const prevGroup = bi > 0 ? chart.bars[bi - 1]?.group : undefined;
                              const showGroup = b.group && b.group !== prevGroup;
                              const fillClass = barToneClass[b.tone ?? (b.value < 0 ? "violet" : "lime")];
                              const labelValue = b.displayValue ?? `${b.value}${unit}`;
                              return (
                                <li key={`${b.group ?? ""}-${b.label}`} className="space-y-1.5">
                                  {showGroup && (
                                    <p className={`${bi > 0 ? "pt-2" : ""} font-mono text-xs uppercase tracking-wider text-muted`}>{b.group}</p>
                                  )}
                                  <div className="grid grid-cols-[minmax(0,1fr)_minmax(64px,auto)] items-center gap-x-3 gap-y-1">
                                    <span className="col-span-2 text-sm leading-snug">{b.label}</span>
                                    {diverging ? (
                                      <span className="grid h-5 grid-cols-2 overflow-hidden rounded bg-white/5">
                                        <span className="flex justify-end border-r border-white/25">
                                          {b.value < 0 && (
                                            <span className={`block h-full rounded-l ${fillClass}`} style={{ width: `${(Math.abs(b.value) / absMax) * 100}%` }} />
                                          )}
                                        </span>
                                        <span className="flex justify-start">
                                          {b.value >= 0 && (
                                            <span className={`block h-full rounded-r ${fillClass}`} style={{ width: `${(b.value / absMax) * 100}%` }} />
                                          )}
                                        </span>
                                      </span>
                                    ) : (
                                      <span className="h-5 overflow-hidden rounded bg-white/5">
                                        <span className={`block h-full rounded ${fillClass}`} style={{ width: `${(b.value / chart.max) * 100}%` }} />
                                      </span>
                                    )}
                                    <span className="text-right font-mono text-sm font-medium text-white tabular-nums">{labelValue}</span>
                                  </div>
                                </li>
                              );
                            })}
                          </ul>
                          <div aria-hidden className="mt-2 mr-[76px] flex justify-between font-mono text-[11px] text-muted">
                            {diverging ? (
                              <>
                                <span>−{absMax}{unit}</span>
                                <span>0{unit}</span>
                                <span>+{absMax}{unit}</span>
                              </>
                            ) : (
                              <>
                                <span>0{unit}</span>
                                <span>{chart.max / 2}{unit}</span>
                                <span>{chart.max}{unit}</span>
                              </>
                            )}
                          </div>
                          {chart.benchmark && (
                            <p className="mt-2 font-mono text-xs text-white/80">Dashed benchmark: {chart.benchmark.label}</p>
                          )}
                          <p className="mt-4 text-xs text-muted">{chart.source}</p>
                        </figure>
                      );
                    })()}
                    {block.formula && (
                      <div className="mt-6 rounded-2xl border border-line bg-ink-2 p-5 sm:p-6">
                        <p className="font-mono text-base font-medium text-lime sm:text-lg">{block.formula.expression}</p>
                        {block.formula.note && <p className="mt-2 text-sm text-muted">{block.formula.note}</p>}
                      </div>
                    )}
                    {block.comparison && (
                      <figure className="mt-6 rounded-2xl border border-line bg-ink-2 p-6">
                        <figcaption className="mb-5 font-display text-lg font-semibold text-white">{block.comparison.caption}</figcaption>
                        <div className="grid gap-4 md:grid-cols-2">
                          <div className="flex flex-col justify-between rounded-xl border border-line bg-ink p-4">
                            <div>
                              <span className="inline-block rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">
                                {block.comparison.before.badge}
                              </span>
                              <p className="mt-3 font-display text-base font-semibold text-white/90">{block.comparison.before.headline}</p>
                              {block.comparison.before.sub && <p className="mt-1 text-xs text-muted">{block.comparison.before.sub}</p>}
                              <ul className="mt-3 space-y-1.5">
                                {block.comparison.before.items.map((item) => (
                                  <li key={item} className="rounded-lg border border-line bg-ink-2 px-3 py-1.5 text-xs text-muted">
                                    {item}
                                  </li>
                                ))}
                              </ul>
                              <div className="mt-3 rounded-lg border border-line bg-white/5 px-3 py-2 text-center font-mono text-xs text-white/70">
                                {block.comparison.before.cta}
                              </div>
                            </div>
                            <p className="mt-3 border-t border-line pt-2.5 text-xs text-muted">{block.comparison.before.note}</p>
                          </div>
                          <div className="flex flex-col justify-between rounded-xl border border-lime/40 bg-ink p-4">
                            <div>
                              <span className="inline-block rounded-full bg-lime px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink">
                                {block.comparison.after.badge}
                              </span>
                              <p className="mt-3 font-display text-base font-semibold text-white">{block.comparison.after.headline}</p>
                              {block.comparison.after.sub && <p className="mt-1 text-xs text-white/75">{block.comparison.after.sub}</p>}
                              <ul className="mt-3 space-y-1.5">
                                {block.comparison.after.items.map((item) => (
                                  <li key={item} className="rounded-lg border border-lime/25 bg-ink-2 px-3 py-1.5 text-xs text-white/90">
                                    {item}
                                  </li>
                                ))}
                              </ul>
                              <div className="mt-3 rounded-lg bg-lime px-3 py-2 text-center font-display text-xs font-semibold text-ink">
                                {block.comparison.after.cta}
                              </div>
                            </div>
                            <p className="mt-3 border-t border-line pt-2.5 text-xs text-lime">{block.comparison.after.note}</p>
                          </div>
                        </div>
                        <p className="mt-4 text-xs text-muted">{block.comparison.source}</p>
                      </figure>
                    )}
                    {block.loop && (
                      <figure className="mt-6 rounded-2xl border border-line bg-ink-2 p-6">
                        <figcaption className="mb-5 font-display text-lg font-semibold text-white">{block.loop.caption}</figcaption>
                        <ol className="grid gap-3 sm:grid-cols-3">
                          {block.loop.steps.map((st) => (
                            <li
                              key={st.step}
                              className={
                                st.highlight
                                  ? "rounded-xl border border-lime/50 bg-lime/10 p-4"
                                  : "rounded-xl border border-line bg-ink p-4"
                              }
                            >
                              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-lime">{st.step}</span>
                              <p className="mt-1 font-display text-base font-semibold text-white">{st.title}</p>
                              <p className="mt-1.5 text-sm leading-snug text-white/80">{st.detail}</p>
                            </li>
                          ))}
                        </ol>
                        <div className="mt-4 flex flex-col items-center">
                          <div aria-hidden className="h-4 w-px bg-violet-soft/60" />
                          <p className="rounded-full border border-violet/50 bg-violet/20 px-4 py-1.5 font-display text-xs font-semibold text-white">
                            {block.loop.footer}
                          </p>
                        </div>
                        <p className="mt-4 text-xs text-muted">{block.loop.source}</p>
                      </figure>
                    )}
                    {block.practices && (
                      <dl className="mt-6 border-t border-line">
                        {block.practices.map((pr) => (
                          <div key={pr.term} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-5">
                            <dt className="font-display font-semibold text-white">{pr.term}</dt>
                            <dd className="text-base leading-relaxed">{pr.text}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    {block.pills && (
                      <ul className="mt-6 flex flex-wrap gap-2">
                        {block.pills.map((pl) => <li key={pl} className="rounded-full border border-line bg-ink-2 px-4 py-1.5 text-base">{pl}</li>)}
                      </ul>
                    )}
                    {block.table && (
                      <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-ink-2" role="region" aria-label={block.table.caption} tabIndex={0}>
                        <table className="w-full min-w-[520px] text-left text-base leading-snug">
                          <caption className="px-5 pt-4 pb-2 text-left font-display font-semibold text-white">{block.table.caption}</caption>
                          <thead>
                            <tr>{block.table.head.map((h) => <th key={h} scope="col" className="border-t border-line px-5 py-3 font-mono text-xs font-medium uppercase tracking-wider text-muted">{h}</th>)}</tr>
                          </thead>
                          <tbody>
                            {block.table.rows.map((row) => (
                              <tr key={row[0]}>
                                {row.map((cell, ci) => ci === 0
                                  ? <th key={ci} scope="row" className="border-t border-line px-5 py-3 align-top font-normal text-muted">{cell}</th>
                                  : <td key={ci} className="border-t border-line px-5 py-3 align-top text-white">{cell}</td>)}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                    {block.after && <div className="mt-5"><Paras items={block.after} /></div>}
                    {block.diagram && (
                      <figure className="mt-6 rounded-2xl border border-line bg-ink-2 p-6">
                        <div className="grid gap-4 sm:grid-cols-3">
                          {block.diagram.columns.map((col) => (
                            <div key={col.title} className="flex flex-col justify-between rounded-xl border border-line bg-ink p-4">
                              <div>
                                <p className="font-display text-base font-semibold text-white">{col.title}</p>
                                <ul className="mt-3 space-y-1.5 text-sm leading-snug text-white/80">
                                  {col.items.map((item) => (
                                    <li key={item}>{item}</li>
                                  ))}
                                </ul>
                              </div>
                              <p className="mt-4 border-t border-line pt-2.5 font-mono text-xs text-lime">{col.outcome}</p>
                            </div>
                          ))}
                        </div>
                        <div className="mt-4 flex flex-col items-center">
                          <div aria-hidden className="h-4 w-px bg-violet-soft/60" />
                          <figcaption className="rounded-full border border-violet/50 bg-violet/20 px-4 py-1.5 font-display text-sm font-semibold text-white">
                            {block.diagram.footer}
                          </figcaption>
                        </div>
                      </figure>
                    )}
                    {block.callout && (
                      <aside className="mt-6 rounded-r-2xl border border-line border-l-4 border-l-lime bg-ink-2 p-6 text-base leading-relaxed">
                        <p className="font-display text-base font-semibold text-white">{block.callout.title}</p>
                        <p className="mt-1.5 text-white/85"><Rich text={block.callout.text} /></p>
                      </aside>
                    )}
                  </section>
                ))}
                {post.faqs && (
                  <section>
                    <h2 id="faq" className="mb-4 scroll-mt-28 text-2xl font-semibold text-white sm:text-3xl">Frequently asked questions</h2>
                    <div className="divide-y divide-line border-y border-line">
                      {post.faqs.map((f) => (
                        <details key={f.question} className="group py-4">
                          <summary className="cursor-pointer font-display text-lg font-semibold text-white">{f.question}</summary>
                          <p className="mt-3 text-base">{f.answer}</p>
                        </details>
                      ))}
                    </div>
                  </section>
                )}
                {post.sources && (
                  <section>
                    <h2 id="sources" className="mb-4 scroll-mt-28 text-2xl font-semibold text-white sm:text-3xl">References and research sources</h2>
                    <p className="mb-5">These sources support the statistics, technical explanations and industry developments in this article.</p>
                    <ol className="list-decimal space-y-4 pl-6 text-base">
                      {post.sources.map((src) => (
                        <li key={src.url}>
                          {src.label}
                          <span className="mt-1 block break-all font-mono text-xs text-muted">{src.url.replace(/^https?:\/\/(www\.)?/, "")}</span>
                        </li>
                      ))}
                    </ol>
                    {post.note && <p className="mt-6 border-t border-line pt-4 text-sm text-muted">{post.note}</p>}
                  </section>
                )}
                {post.citation && (
                  <CitationBox text={`${siteConfig.name}. "${post.title}." ${siteConfig.name}, ${formatDate(post.date)}. ${absoluteUrl(path)}`} />
                )}
              </div>
              <aside className="mt-16 rounded-[var(--radius-card)] border border-line bg-ink-2 p-8">
                <p className="font-display text-2xl font-semibold">Want this applied to your business?</p>
                <p className="mt-2 text-muted">Get a free growth audit with prioritised recommendations for your website and campaigns.</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <ButtonLink href="/contact?intent=audit" arrow>Get a free growth audit</ButtonLink>
                  <ButtonLink href="/services/seo" variant="outline">Explore our SEO services</ButtonLink>
                </div>
              </aside>
            </div>

            <aside aria-labelledby="latest-posts" className="lg:col-span-2 xl:sticky xl:top-28 xl:col-span-1 xl:self-start">
              <p id="latest-posts" className="font-display text-xl font-semibold">Latest blogs</p>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
                {latest.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/blog/${p.slug}`} className="group flex gap-4 rounded-2xl border border-line bg-ink-2 p-3 transition-colors hover:border-violet/60">
                      {p.coverImage ? (
                        <Image src={p.coverImage.src} alt={p.coverImage.alt} width={80} height={80} unoptimized={p.coverImage.src.endsWith(".svg")} className="size-20 shrink-0 rounded-xl object-cover" />
                      ) : (
                        <CoverArt variant={p.art} label={`Thumbnail for “${p.title}”`} className="aspect-square w-20 shrink-0 rounded-xl" />
                      )}
                      <span className="min-w-0">
                        <span className="font-mono text-[11px] text-lime">{p.category}</span>
                        <span className="mt-1 block font-medium leading-snug group-hover:text-violet-soft">{p.title}</span>
                        <time dateTime={p.date} className="mt-1 block text-xs text-muted">{formatDate(p.date)}</time>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </article>

      <section className="section-y bg-paper text-text-dark" aria-labelledby="related-posts">
        <div className="container-x">
          <h2 id="related-posts" className="text-3xl font-semibold sm:text-4xl">Keep reading</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {related.map((p) => <BlogCard key={p.slug} post={p} />)}
          </div>
        </div>
      </section>
      <FinalCTA />
      <JsonLd data={articleSchema({ title: post.title, description: post.excerpt, path, date: post.date, author: post.author, authorType: post.authorType })} />
      {post.faqs && <JsonLd data={faqSchema(post.faqs)} />}
    </>
  );
}
