import Link from "next/link";
import { ArrowRight, FileText, Github, Linkedin, Mail } from "lucide-react";
import { SITE_INFO } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="bg-[#101D35] text-white">
      <div className="studio-container pb-12 pt-20 sm:pb-16 sm:pt-28">
        {/* Top Contact-Oriented Footer CTA */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-14 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="font-display text-xl font-semibold tracking-[-0.04em] text-white">
                SG<span className="text-[#315EF5]">.</span>
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#9EB3D6]">
                {SITE_INFO.domain}
              </span>
            </div>
            <h2 className="mt-5 font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-medium leading-[1.08] tracking-[-0.035em] text-white">
              Have a project or an opportunity in mind?
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-[#A9B7CE]">
              I&apos;m open to meaningful conversations around data, technology and problem-solving.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-[#101D35] transition-colors hover:bg-[#315EF5] hover:text-white"
            >
              <span>Let&apos;s Connect</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <a
              href={SITE_INFO.resumePath}
              download="Sachin_Garkar_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-white/50 hover:bg-white/5"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>

        {/* Navigation, Standardized Capabilities & Connect Columns */}
        <div className="grid gap-10 border-b border-white/15 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7E92B5]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D6E0F0]">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about#capabilities" className="transition-colors hover:text-white">
                  Capabilities
                </Link>
              </li>
              <li>
                <Link href="/work" className="transition-colors hover:text-white">
                  Work &amp; Case Studies
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-white">
                  About
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7E92B5]">
              Profile
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D6E0F0]">
              <li>
                <Link href="/experience" className="transition-colors hover:text-white">
                  Experience
                </Link>
              </li>
              <li>
                <Link href="/insights" className="transition-colors hover:text-white">
                  Insights &amp; Notes
                </Link>
              </li>
              <li>
                <Link href="/resume" className="transition-colors hover:text-white">
                  Interactive Resume
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7E92B5]">
              Capabilities
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A9B7CE]">
              <li>
                <Link
                  href="/work/financial-business-intelligence"
                  className="transition-colors hover:text-white"
                >
                  Data &amp; Business Intelligence
                </Link>
              </li>
              <li>
                <Link
                  href="/work/monitoring-automation-log-analytics"
                  className="transition-colors hover:text-white"
                >
                  Development &amp; Automation
                </Link>
              </li>
              <li>
                <Link
                  href="/work/sales-operations-dashboard"
                  className="transition-colors hover:text-white"
                >
                  Reporting &amp; Data Engineering
                </Link>
              </li>
              <li>
                <Link
                  href="/work/ai-interview-question-classification"
                  className="transition-colors hover:text-white"
                >
                  AI-Driven Solutions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7E92B5]">
              Connect
            </p>
            <ul className="mt-4 space-y-3 text-sm text-[#D6E0F0]">
              <li>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 text-[#7E92B5]" aria-hidden="true" />
                  <span>{SITE_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Linkedin className="h-4 w-4 text-[#7E92B5]" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Github className="h-4 w-4 text-[#7E92B5]" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Architectural Wordmark */}
        <div className="pt-10">
          <div className="flex flex-col justify-between gap-4 text-xs text-[#7E92B5] sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} {SITE_INFO.name}. All rights reserved.
            </p>
            <p className="font-mono">
              {SITE_INFO.domain} · {SITE_INFO.tagline}
            </p>
          </div>

          <div
            className="mt-10 select-none overflow-hidden font-display text-[clamp(3.25rem,11.5vw,9.5rem)] font-semibold leading-[0.88] tracking-[-0.055em] text-white/[0.08]"
            aria-hidden="true"
          >
            Sachin Garkar
          </div>
        </div>
      </div>
    </footer>
  );
}
