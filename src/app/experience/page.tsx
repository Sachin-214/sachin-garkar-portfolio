import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Download } from "lucide-react";
import { EXPERIENCE, SITE_INFO } from "@/data/portfolio";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional experience of Sachin Garkar across ExamEvoke, Swastika Investmart, and TCS — spanning enterprise systems, financial business intelligence, and founding-team analytics.",
};

export default function ExperiencePage() {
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

        {/* Editorial Header */}
        <header className="mt-10 border-b border-[#E3E7EE] pb-12 sm:pb-16">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3">
                <span className="inline-block h-[1px] w-7 bg-[#315EF5]" aria-hidden="true" />
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#315EF5]">
                  Professional History
                </p>
              </div>
              <h1 className="mt-5 font-display text-[clamp(2.25rem,5vw,4rem)] font-medium leading-[1.04] tracking-[-0.04em] text-[#14243A]">
                Experience across enterprise systems, executive BI, and founding-team product work.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-[1.7] text-[#5F6B7C] sm:text-lg">
                4+ years of progression from Linux-based enterprise engineering at TCS into
                commercial analytics for the CBO office at Swastika Investmart and early-stage
                product &amp; AI workflows at ExamEvoke.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <Link href="/resume" className="studio-pill-secondary">
                <span>Printable Resume</span>
              </Link>
              <a
                href={SITE_INFO.resumePath}
                download="Sachin_Garkar_Resume.pdf"
                className="studio-pill-primary"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        </header>

        {/* Editorial Vertical Timeline */}
        <section aria-label="Career timeline" className="mt-14 sm:mt-16">
          <div className="relative border-l border-[#E3E7EE] pl-6 sm:ml-4 sm:pl-12">
            {EXPERIENCE.map((item, idx) => (
              <Reveal
                key={item.id}
                delay={idx * 0.06}
                className="relative pb-16 last:pb-0 sm:pb-20"
              >
                {/* Timeline Marker Node */}
                <span
                  className={`absolute -left-[29px] top-2 flex h-3 w-3 items-center justify-center rounded-full border-2 bg-[#FAFAF8] sm:-left-[54px] sm:h-3.5 sm:w-3.5 ${
                    idx === 0 ? "border-[#315EF5]" : "border-[#14243A]/45"
                  }`}
                  aria-hidden="true"
                >
                  {idx === 0 && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#315EF5]" />
                  )}
                </span>

                <article className="border-b border-[#E3E7EE] pb-14 last:border-b-0 last:pb-0 sm:pb-16">
                  <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                    {/* Left Column: Sequence, Domain Context, Company, Role */}
                    <div className="lg:col-span-5">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-xs font-medium text-[#315EF5]">
                          {item.order}
                        </span>
                        <span className="h-[1px] w-6 bg-[#E3E7EE]" aria-hidden="true" />
                        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5F6B7C]">
                          {item.context}
                        </span>
                      </div>

                      <h2 className="mt-4 font-display text-3xl font-medium tracking-[-0.035em] text-[#14243A] sm:text-4xl">
                        {item.company}
                      </h2>
                      <p className="mt-2 text-base font-medium text-[#315EF5] sm:text-lg">
                        {item.role}
                      </p>

                      <div className="mt-7 border-t border-[#E3E7EE] pt-5">
                        <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#5F6B7C]">
                          Technologies &amp; Systems
                        </p>
                        <p className="mt-2.5 font-mono text-xs leading-relaxed tracking-[0.06em] text-[#14243A]">
                          {item.technologies.join("  ·  ")}
                        </p>
                      </div>
                    </div>

                    {/* Right Column: Narrative Summary & Key Contributions */}
                    <div className="lg:col-span-7">
                      <p className="text-base leading-[1.72] text-[#14243A] sm:text-lg">
                        {item.summary}
                      </p>

                      <div className="mt-8 border-t border-[#E3E7EE] pt-6">
                        <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#5F6B7C]">
                          Key Contributions &amp; Achievements
                        </p>
                        <ul className="mt-4 space-y-4">
                          {item.responsibilities.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-4 text-[15px] leading-[1.68] text-[#5F6B7C]"
                            >
                              <span
                                className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#315EF5]"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Subtle Cross-Navigation */}
        <div className="mt-16 flex flex-col justify-between gap-6 border-t border-[#E3E7EE] pt-10 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5F6B7C]">
              Continue Exploring
            </p>
            <p className="mt-1.5 text-sm text-[#14243A]">
              Review detailed project case studies or academic and technical foundations.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#5F6B7C] transition-colors hover:text-[#14243A]"
            >
              <span>About &amp; Foundations</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/work" className="studio-pill-primary">
              <span>Explore Case Studies</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
