import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { WorkCatalog } from "@/components/WorkCatalog";

export const metadata: Metadata = {
  title: "Work & Case Studies",
  description:
    "Selected projects and analytical case studies by Sachin Garkar — detailing context, problem, approach, technologies, and outcomes across BI, automation, data engineering, and AI.",
};

export default function WorkIndexPage() {
  return (
    <div className="py-16 sm:py-24 lg:py-28">
      <div className="studio-container">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#5F6B7C] transition-colors hover:text-[#14243A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>

        <header className="mt-10 border-b border-[#E3E7EE] pb-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3">
                <span className="inline-block h-[1px] w-7 bg-[#315EF5]" aria-hidden="true" />
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#315EF5]">
                  Work &amp; Case Studies
                </p>
              </div>
              <h1 className="mt-5 font-display text-[clamp(2.25rem,5vw,4rem)] font-medium leading-[1.04] tracking-[-0.04em] text-[#14243A]">
                Selected Projects &amp; Analytical Architecture
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-[1.68] text-[#5F6B7C] sm:text-lg">
                Independent case studies documenting the context, problem, technical approach,
                tooling, and outcomes across business intelligence, automation, data engineering,
                and applied AI.
              </p>
            </div>

            <Link
              href="/experience"
              className="group inline-flex shrink-0 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#5F6B7C] transition-colors hover:text-[#14243A]"
            >
              <span>View Employment History</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </header>

        <WorkCatalog />
      </div>
    </div>
  );
}
