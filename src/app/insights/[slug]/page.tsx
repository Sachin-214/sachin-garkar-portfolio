import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { INSIGHTS, SITE_INFO } from "@/data/portfolio";

export function generateStaticParams() {
  return INSIGHTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = INSIGHTS.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = INSIGHTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="py-16 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Link
          href="/insights"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#5F6B7C] transition-colors hover:text-[#14243A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>All Insights</span>
        </Link>

        <header className="mt-10 border-b border-[#E3E7EE] pb-10">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
            <span className="font-medium text-[#315EF5]">{post.category}</span>
            <span className="text-[#CBD5E1]">·</span>
            <span className="text-[11px] text-[#5F6B7C]">{post.readingTime}</span>
            <span className="text-[#CBD5E1]">·</span>
            <span className="text-[#5F6B7C]">{SITE_INFO.name}</span>
          </div>

          <h1 className="mt-5 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.04em] text-[#14243A]">
            {post.title}
          </h1>

          <p className="mt-5 text-base leading-[1.68] text-[#5F6B7C] sm:text-lg">
            {post.excerpt}
          </p>
        </header>

        <div className="mt-12 space-y-10">
          {post.sections.map((section) => (
            <section key={section.number} className="border-b border-[#E3E7EE] pb-8">
              <p className="font-mono text-xs text-[#315EF5]">{section.number}</p>
              <h2 className="mt-2 font-display text-xl font-medium text-[#14243A] sm:text-2xl">
                {section.heading}
              </h2>
              <p className="mt-3 text-base leading-[1.7] text-[#5F6B7C]">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-[#E3E7EE] bg-white p-6 sm:p-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#315EF5]">
            Editorial Note
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-[#5F6B7C]">
            This entry presents the planned structure for an upcoming technical note on{" "}
            <span className="font-medium text-[#14243A]">{SITE_INFO.domain}</span>.
          </p>
        </div>
      </div>
    </article>
  );
}
