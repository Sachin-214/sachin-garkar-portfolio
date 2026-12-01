import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Download, Github, GraduationCap, Linkedin } from "lucide-react";
import { EDUCATION, SERVICES, SITE_INFO, SKILL_GROUPS } from "@/data/portfolio";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Sachin Garkar — background across TCS, Swastika Investmart, and ExamEvoke, academic credentials from CDAC Mumbai, and core technical foundations.",
};

export default function AboutPage() {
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

        {/* Top Editorial Narrative & Credentials */}
        <div className="mt-10 grid gap-14 border-b border-[#E3E7EE] pb-16 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="inline-block h-[1px] w-7 bg-[#315EF5]" aria-hidden="true" />
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#315EF5]">
                About
              </p>
            </div>

            <h1 className="mt-5 font-display text-[clamp(2.25rem,5vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.04em] text-[#14243A]">
              Engineering discipline meets business-focused analytics.
            </h1>

            <Reveal
              delay={0.06}
              className="mt-8 space-y-5 text-base leading-[1.74] text-[#5F6B7C] sm:text-[16.5px]"
            >
              <p>
                I&apos;m <strong className="font-medium text-[#14243A]">Sachin Garkar</strong>,
                a data and technology professional with{" "}
                <strong className="font-medium text-[#14243A]">4+ years of experience</strong>{" "}
                spanning enterprise systems engineering, commercial business intelligence,
                and early-stage product analytics.
              </p>
              <p>
                My background began in system-level enterprise operations at{" "}
                <strong className="font-medium text-[#14243A]">TCS</strong>, expanded into
                executive analytics within the Chief Business Officer&apos;s office at{" "}
                <strong className="font-medium text-[#14243A]">Swastika Investmart</strong>,
                and grew into founding-team product and classification analytics at{" "}
                <strong className="font-medium text-[#14243A]">ExamEvoke</strong>.
              </p>
              <p>
                Across each stage, my focus has been practical, durable execution: clean SQL
                models, reliable Python and Pandas automation, structured reporting pipelines,
                and clear dashboards that decision-makers trust.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href={SITE_INFO.resumePath}
                download="Sachin_Garkar_Resume.pdf"
                className="studio-pill-primary"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a
                href={SITE_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="studio-pill-secondary px-5"
              >
                <Linkedin className="h-4 w-4 text-[#315EF5]" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={SITE_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="studio-pill-secondary px-5"
              >
                <Github className="h-4 w-4 text-[#14243A]" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </Reveal>
          </div>

          {/* Right Education & Technical Matrix */}
          <div className="space-y-10 lg:col-span-6">
            <Reveal delay={0.08} className="border-t border-[#E3E7EE] pt-6">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="h-4 w-4 text-[#315EF5]" aria-hidden="true" />
                <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5F6B7C]">
                  Academic Foundation
                </h2>
              </div>

              <div className="mt-6 space-y-6">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.degree}
                    className="border-l-2 border-[#315EF5]/35 pl-5"
                  >
                    <p className="font-display text-lg font-medium tracking-tight text-[#14243A]">
                      {edu.degree}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#315EF5]">
                      {edu.institution}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5F6B7C]">
                      {edu.focus}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.12} className="border-t border-[#E3E7EE] pt-6">
              <div>
                <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5F6B7C]">
                  Technical Foundations
                </h2>
                <p className="mt-1.5 text-xs text-[#5F6B7C]">
                  Core technologies applied across reporting, workflow automation, and data pipelines.
                </p>
              </div>

              <div className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.group} className="border-t border-[#E3E7EE] pt-4">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.15em] text-[#315EF5]">
                      {group.group}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-[#E3E7EE] bg-white px-3 py-1 text-xs font-medium text-[#14243A]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        {/* Core Disciplines Summary */}
        <section id="capabilities" className="mt-16 scroll-mt-24">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#315EF5]">
              Core Disciplines
            </p>
            <h2 className="mt-3 font-display text-2xl font-medium tracking-[-0.03em] text-[#14243A] sm:text-3xl">
              Four areas of focus turning operational complexity into clarity.
            </h2>
          </div>

          <div className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {SERVICES.map((service) => (
              <div key={service.id} className="border-t border-[#E3E7EE] pt-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-medium text-[#315EF5]">
                    {service.number}
                  </span>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#5F6B7C]">
                    {service.tools.slice(0, 3).join(" · ")}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-medium tracking-[-0.02em] text-[#14243A]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.68] text-[#5F6B7C]">
                  {service.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Next Links */}
        <div className="mt-16 flex flex-col justify-between gap-6 border-t border-[#E3E7EE] pt-10 sm:flex-row sm:items-center">
          <Link
            href="/experience"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#14243A] transition-colors hover:text-[#315EF5]"
          >
            <span>Review Professional Experience</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <Link href="/work" className="studio-pill-primary">
            <span>Explore Case Studies</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
