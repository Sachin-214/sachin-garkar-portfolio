import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { INSIGHTS } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Insights & Technical Notes",
  description:
    "Technical notes and perspectives on SQL, Python, Power BI, workflow automation, and business intelligence by Sachin Garkar.",
};

export default function InsightsIndexPage() {
  return (
    <div className="py-20 sm:py-28">
      <div className="studio-container">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#5F6B7C] transition-colors hover:text-[#14243A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>

        <div className="mt-10 max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="inline-block h-[1px] w-7 bg-[#315EF5]" aria-hidden="true" />
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#315EF5]">
              Insights &amp; Writing
            </p>
          </div>
          <h1 className="mt-5 font-display text-[clamp(2.25rem,5vw,4rem)] font-medium leading-[1.04] tracking-[-0.04em] text-[#14243A]">
            Insights &amp; Technical Notes
          </h1>
          <p className="mt-5 text-base leading-[1.68] text-[#5F6B7C] sm:text-lg">
            Structured outlines covering SQL modeling, workflow automation, Power BI architecture,
            and practical analytics.
          </p>
        </div>

        <div className="mt-14 border-t border-[#E3E7EE]">
          {INSIGHTS.map((post) => (
            <Link
              key={post.slug}
              href={`/insights/${post.slug}`}
              className="group grid grid-cols-12 items-center gap-4 border-b border-[#E3E7EE] py-7 transition-colors duration-200 hover:bg-white sm:px-4"
            >
              <div className="col-span-12 flex flex-wrap items-center gap-3 sm:col-span-3">
                <span className="font-mono text-xs font-medium text-[#315EF5]">
                  {post.category}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#5F6B7C]">
                  {post.readingTime}
                </span>
              </div>

              <div className="col-span-11 sm:col-span-8">
                <h2 className="font-display text-lg font-medium text-[#14243A] transition-colors group-hover:text-[#315EF5] sm:text-xl">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#5F6B7C]">{post.excerpt}</p>
              </div>

              <div className="col-span-1 flex justify-end">
                <ArrowUpRight
                  className="h-4 w-4 text-[#5F6B7C] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#315EF5]"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
