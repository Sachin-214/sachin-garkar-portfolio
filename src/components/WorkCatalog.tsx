"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type ProjectCaseStudy } from "@/data/portfolio";
import { ProjectVisualPreview } from "./ProjectVisualPreview";
import { Reveal } from "./MotionPrimitives";

const CATEGORIES: ("All" | ProjectCaseStudy["category"])[] = [
  "All",
  "Data & Business Intelligence",
  "Development & Automation",
  "Reporting & Data Engineering",
  "AI-Driven Solutions",
];

export function WorkCatalog() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("All");

  const filtered =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <div>
      {/* Discipline Filter Pills */}
      <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter case studies by discipline">
        {CATEGORIES.map((category) => {
          const count =
            category === "All"
              ? PROJECTS.length
              : PROJECTS.filter((p) => p.category === category).length;
          const active = selectedCategory === category;

          return (
            <button
              key={category}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedCategory(category)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors duration-200 ${
                active
                  ? "border-[#14243A] bg-[#14243A] text-white"
                  : "border-[#E3E7EE] bg-white text-[#5F6B7C] hover:border-[#14243A] hover:text-[#14243A]"
              }`}
            >
              <span>{category}</span>
              <span
                className={`font-mono text-[10px] ${
                  active ? "text-[#9EB3D6]" : "text-[#94A3B8]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Editorial Case Study Dossiers */}
      <div className="mt-12 border-t border-[#E3E7EE]">
        {filtered.map((project, idx) => {
          const Wrapper = idx === 0 ? "div" : Reveal;
          const wrapperProps =
            idx === 0
              ? { className: "border-b border-[#E3E7EE] py-14 sm:py-16" }
              : {
                  delay: Math.min(idx * 0.04, 0.16),
                  className: "border-b border-[#E3E7EE] py-14 sm:py-16",
                };
          return (
          <Wrapper
            key={project.slug}
            {...wrapperProps}
          >
            <article className="grid gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Title, Context, Problem, Approach, Outcomes, Technologies */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs font-medium text-[#315EF5]">
                    {project.number}
                  </span>
                  <span className="h-[1px] w-6 bg-[#E3E7EE]" aria-hidden="true" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5F6B7C]">
                    {project.category}
                  </span>
                </div>

                <h2 className="mt-4 font-display text-2xl font-medium leading-[1.12] tracking-[-0.03em] text-[#14243A] sm:text-3xl">
                  <Link
                    href={`/work/${project.slug}`}
                    className="transition-colors hover:text-[#315EF5]"
                  >
                    {project.title}
                  </Link>
                </h2>

                {/* Context */}
                <div className="mt-6">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#315EF5]">
                    Context
                  </p>
                  <p className="mt-2 text-base leading-[1.68] text-[#14243A]">
                    {project.overview}
                  </p>
                </div>

                {/* Problem & Approach */}
                <div className="mt-7 grid gap-6 border-t border-[#E3E7EE] pt-6 sm:grid-cols-2">
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#5F6B7C]">
                      Problem
                    </p>
                    <p className="mt-2 text-sm leading-[1.65] text-[#5F6B7C]">
                      {project.businessProblem}
                    </p>
                  </div>

                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#5F6B7C]">
                      Approach
                    </p>
                    <p className="mt-2 text-sm leading-[1.65] text-[#5F6B7C]">
                      {project.objective}
                    </p>
                    <ol className="mt-3 space-y-1.5 font-mono text-[11px] text-[#14243A]">
                      {project.methodology.map((m) => (
                        <li key={m.step}>
                          <span className="text-[#315EF5]">{m.step}.</span> {m.title}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                {/* Outcomes & Technologies */}
                <div className="mt-7 grid gap-6 border-t border-[#E3E7EE] pt-6 sm:grid-cols-2">
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#5F6B7C]">
                      Outcomes &amp; Deliverables
                    </p>
                    <ul className="mt-2.5 space-y-2 text-sm leading-[1.6] text-[#5F6B7C]">
                      {project.resultsPlaceholder.map((outcome) => (
                        <li key={outcome} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#315EF5]"
                            aria-hidden="true"
                          />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#5F6B7C]">
                      Technologies
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-full border border-[#E3E7EE] bg-white px-3 py-1 font-mono text-[11px] text-[#14243A]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                    <p className="mt-4 font-mono text-[10.5px] text-[#5F6B7C]">
                      {project.statusNote}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Visual Model & Full Case Study Link */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <ProjectVisualPreview visualType={project.visualType} compact />
                  <p className="mt-2.5 text-xs leading-relaxed text-[#5F6B7C]">
                    {project.visualCaption}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#E3E7EE] pt-5">
                  <span className="font-mono text-[11px] text-[#5F6B7C]">
                    {project.deliverablesPlaceholder.length} architectural deliverables
                  </span>
                  <Link
                    href={`/work/${project.slug}`}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#14243A] transition-colors hover:text-[#315EF5]"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>
          </Wrapper>
          );
        })}
      </div>
    </div>
  );
}
