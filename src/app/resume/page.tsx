import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { EDUCATION, EXPERIENCE, SITE_INFO, SKILL_GROUPS } from "@/data/portfolio";
import { PrintResumeButton } from "@/components/PrintResumeButton";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume of Sachin Garkar — 4+ years of experience across TCS, Swastika Investmart, and ExamEvoke in Data & Business Intelligence, Automation, and Reporting Engineering.",
};

export default function ResumePage() {
  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#5F6B7C] transition-colors hover:text-[#14243A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <PrintResumeButton />
            <a
              href={SITE_INFO.resumePath}
              download="Sachin_Garkar_Resume.pdf"
              className="studio-pill-primary px-5 py-2.5"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-[#E3E7EE] bg-white p-8 sm:p-12 print:border-none print:p-0">
          {/* Header */}
          <header className="border-b border-[#E3E7EE] pb-7">
            <h1 className="font-display text-3xl font-semibold tracking-[-0.04em] text-[#14243A] sm:text-4xl">
              {SITE_INFO.name}
            </h1>
            <p className="mt-2 text-base font-medium text-[#315EF5]">
              {SITE_INFO.tagline}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[#5F6B7C]">
              <span>{SITE_INFO.experienceYears} experience</span>
              <span aria-hidden="true">·</span>
              <span>{SITE_INFO.domain}</span>
              <span aria-hidden="true">·</span>
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="text-[#14243A] underline decoration-[#E3E7EE] underline-offset-4 transition-colors hover:text-[#315EF5]"
              >
                {SITE_INFO.email}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={SITE_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#14243A] underline decoration-[#E3E7EE] underline-offset-4 transition-colors hover:text-[#315EF5]"
              >
                LinkedIn
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={SITE_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#14243A] underline decoration-[#E3E7EE] underline-offset-4 transition-colors hover:text-[#315EF5]"
              >
                GitHub
              </a>
            </div>
          </header>

          {/* Summary */}
          <section className="border-b border-[#E3E7EE] py-7">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5F6B7C]">
              Profile
            </h2>
            <p className="mt-3 text-sm leading-[1.7] text-[#14243A]">
              {SITE_INFO.heroIntro}
            </p>
          </section>

          {/* Experience */}
          <section className="border-b border-[#E3E7EE] py-7">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5F6B7C]">
              Experience
            </h2>
            <div className="mt-5 space-y-7">
              {EXPERIENCE.map((item) => (
                <div key={item.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-medium text-[#14243A]">
                      {item.company} — {item.role}
                    </h3>
                    <span className="font-mono text-xs text-[#5F6B7C]">
                      {item.context}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-[#5F6B7C]">{item.summary}</p>
                  <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[#14243A]">
                    {item.responsibilities.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="border-b border-[#E3E7EE] py-7">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5F6B7C]">
              Education
            </h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {EDUCATION.map((edu) => (
                <div key={edu.degree}>
                  <p className="font-display text-base font-medium text-[#14243A]">
                    {edu.degree}
                  </p>
                  <p className="text-sm font-medium text-[#315EF5]">
                    {edu.institution}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#5F6B7C]">{edu.focus}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Foundations */}
          <section className="pt-7">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5F6B7C]">
              Technical Foundations
            </h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {SKILL_GROUPS.map((group) => (
                <div key={group.group}>
                  <p className="text-xs font-semibold text-[#14243A]">
                    {group.group}
                  </p>
                  <p className="mt-1 text-sm text-[#5F6B7C]">
                    {group.skills.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
