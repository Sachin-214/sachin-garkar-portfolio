"use client";

import Link from "next/link";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { SITE_INFO } from "@/data/portfolio";
import { Reveal } from "./MotionPrimitives";
import { ParticleHeadline } from "./ParticleHeadline";
import { HeroMarksStrip } from "./PhysicsMarks";
import { IdentityFieldCanvas } from "./IdentityFieldCanvas";

export function HeroSection() {
  return (
    <section id="home" className="relative pb-20 pt-12 sm:pb-28 sm:pt-16 lg:pb-32 lg:pt-20">
      <div className="studio-container">
        {/* Quiet Professional Introduction & Direct Links */}
        <Reveal className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5F6B7C]">
              {SITE_INFO.name} · Digital Identity
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium text-[#5F6B7C]">
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#315EF5]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{SITE_INFO.email}</span>
              <span className="sm:hidden">Email</span>
            </a>
            <span className="h-3 w-[1px] bg-[#E3E7EE]" aria-hidden="true" />
            <a
              href={SITE_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#315EF5]"
            >
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <span className="h-3 w-[1px] bg-[#E3E7EE]" aria-hidden="true" />
            <a
              href={SITE_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#14243A]"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          </div>
        </Reveal>

        {/* Monumental Interactive Editorial Headline */}
        <div className="mt-14 sm:mt-20 lg:mt-24">
          <Reveal delay={0.04}>
            <div className="flex items-center gap-3">
              <span className="inline-block h-[1px] w-7 bg-[#315EF5]" aria-hidden="true" />
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#315EF5]">
                Data · Automation · Business Intelligence
              </p>
            </div>

            <div className="mt-7 max-w-5xl">
              <ParticleHeadline
                text={SITE_INFO.heroHeadline}
                className="font-display text-[clamp(2.75rem,6.8vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.045em] text-[#14243A]"
              />
            </div>
          </Reveal>

          {/* Short Supporting Statement & Subtle Link to Explore Work */}
          <Reveal
            delay={0.08}
            className="mt-10 flex flex-col justify-between gap-8 border-t border-[#E3E7EE] pt-8 md:flex-row md:items-end"
          >
            <p className="max-w-xl text-base leading-[1.7] text-[#5F6B7C] sm:text-lg">
              Turning operational complexity into quiet, decision-ready clarity—across
              analytical systems, workflow automation, and intentional product thinking.
            </p>

            <div className="shrink-0">
              <Link
                href="/work"
                className="group inline-flex items-center gap-3 border-b border-[#14243A]/25 pb-1.5 text-sm font-medium text-[#14243A] transition-colors hover:border-[#315EF5] hover:text-[#315EF5]"
              >
                <span>Explore my work</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Telemyr-inspired Interactive 4-Pillar Particle-Burst Marks */}
        <Reveal delay={0.11} className="mt-16 sm:mt-20">
          <HeroMarksStrip />
        </Reveal>

        {/* Distinctive Interactive Signal-to-Structure Canvas */}
        <Reveal delay={0.14} className="mt-10 sm:mt-12">
          <IdentityFieldCanvas />
        </Reveal>
      </div>
    </section>
  );
}
