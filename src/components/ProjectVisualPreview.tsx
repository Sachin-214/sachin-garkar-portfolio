"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { ProjectCaseStudy } from "@/data/portfolio";

const LOGS_DATA = [
  { day: "Mon", info: 68, warn: 18, err: 5 },
  { day: "Tue", info: 74, warn: 14, err: 3 },
  { day: "Wed", info: 61, warn: 24, err: 8 },
  { day: "Thu", info: 79, warn: 11, err: 2 },
  { day: "Fri", info: 82, warn: 15, err: 4 },
];

const FINANCE_DATA = [
  { period: "P1", actual: 54, baseline: 48 },
  { period: "P2", actual: 61, baseline: 52 },
  { period: "P3", actual: 58, baseline: 55 },
  { period: "P4", actual: 72, baseline: 60 },
  { period: "P5", actual: 76, baseline: 64 },
];

const RFM_DATA = [
  { segment: "Core", count: 42 },
  { segment: "Loyal", count: 31 },
  { segment: "Emerging", count: 24 },
  { segment: "At Risk", count: 16 },
  { segment: "Dormant", count: 11 },
];

const AI_CLASS_DATA = [
  { topic: "SQL", items: 46 },
  { topic: "Python", items: 38 },
  { topic: "Stats", items: 29 },
  { topic: "ETL", items: 25 },
  { topic: "BI", items: 33 },
];

const SALES_OPS_DATA = [
  { week: "W1", throughput: 38, target: 35 },
  { week: "W2", throughput: 44, target: 40 },
  { week: "W3", throughput: 41, target: 42 },
  { week: "W4", throughput: 52, target: 45 },
  { week: "W5", throughput: 57, target: 48 },
];

const VISUAL_META: Record<
  ProjectCaseStudy["visualType"],
  { title: string; subtitle: string }
> = {
  logs: {
    title: "Log Severity Distribution",
    subtitle: "Sample telemetry · Daily parsed stream",
  },
  finance: {
    title: "Period KPI Trajectory",
    subtitle: "Sample model · Actual vs. benchmark",
  },
  rfm: {
    title: "RFM Cohort Tiers",
    subtitle: "Sample segmentation · Account distribution",
  },
  "ai-classification": {
    title: "Question Taxonomy Volume",
    subtitle: "Sample corpus · Topic cluster routing",
  },
  "sales-ops": {
    title: "Weekly Pipeline Throughput",
    subtitle: "Sample operations · Run-rate vs. target",
  },
};

const TOOLTIP_STYLE = {
  backgroundColor: "#101D35",
  border: "none",
  borderRadius: "10px",
  color: "#fff",
  fontSize: "12px",
};

export function ProjectVisualPreview({
  visualType,
  compact = false,
}: {
  visualType: ProjectCaseStudy["visualType"];
  compact?: boolean;
}) {
  const chartHeight = compact ? "h-48" : "h-64 sm:h-72";
  const meta = VISUAL_META[visualType];

  return (
    <div className="relative overflow-hidden rounded-xl border border-[#E3E7EE] bg-[#FAFAF8] p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E3E7EE] pb-3">
        <div>
          <p className="font-display text-xs font-semibold tracking-tight text-[#14243A] sm:text-sm">
            {meta.title}
          </p>
          <p className="font-mono text-[10px] text-[#5F6B7C]">{meta.subtitle}</p>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#315EF5]">
          Illustrative
        </span>
      </div>

      <div className={`${chartHeight} w-full`}>
        <ResponsiveContainer width="100%" height="100%">
          {visualType === "logs" ? (
            <BarChart data={LOGS_DATA} margin={{ top: 6, right: 6, left: -26, bottom: 0 }}>
              <CartesianGrid stroke="#E3E7EE" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: "#5F6B7C", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#5F6B7C", fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip
                cursor={{ fill: "rgba(49, 94, 245, 0.04)" }}
                contentStyle={TOOLTIP_STYLE}
              />
              <Bar dataKey="info" name="Parsed Info" stackId="a" fill="#CBD5E1" radius={[0, 0, 0, 0]} />
              <Bar dataKey="warn" name="Warnings" stackId="a" fill="#315EF5" />
              <Bar dataKey="err" name="Errors Flagged" stackId="a" fill="#14243A" radius={[4, 4, 0, 0]} />
            </BarChart>
          ) : visualType === "finance" ? (
            <AreaChart data={FINANCE_DATA} margin={{ top: 6, right: 6, left: -26, bottom: 0 }}>
              <defs>
                <linearGradient id="finGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#315EF5" stopOpacity={0.22} />
                  <stop offset="95%" stopColor="#315EF5" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#E3E7EE" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="period" tick={{ fill: "#5F6B7C", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#5F6B7C", fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Area type="monotone" dataKey="baseline" name="Benchmark" stroke="#94A3B8" strokeDasharray="4 4" fill="transparent" />
              <Area type="monotone" dataKey="actual" name="Reported Series" stroke="#315EF5" strokeWidth={2.2} fill="url(#finGrad)" />
            </AreaChart>
          ) : visualType === "rfm" ? (
            <BarChart data={RFM_DATA} margin={{ top: 6, right: 6, left: -26, bottom: 0 }}>
              <CartesianGrid stroke="#E3E7EE" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="segment" tick={{ fill: "#5F6B7C", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#5F6B7C", fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip
                cursor={{ fill: "rgba(49, 94, 245, 0.04)" }}
                contentStyle={TOOLTIP_STYLE}
              />
              <Bar dataKey="count" name="Sample Cohort Share" radius={[5, 5, 0, 0]}>
                {RFM_DATA.map((entry, idx) => (
                  <Cell key={entry.segment} fill={idx < 2 ? "#315EF5" : "#14243A"} fillOpacity={idx < 2 ? 1 : 0.72} />
                ))}
              </Bar>
            </BarChart>
          ) : visualType === "ai-classification" ? (
            <BarChart data={AI_CLASS_DATA} layout="vertical" margin={{ top: 6, right: 12, left: -10, bottom: 0 }}>
              <CartesianGrid stroke="#E3E7EE" strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" tick={{ fill: "#5F6B7C", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="topic" tick={{ fill: "#14243A", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip
                cursor={{ fill: "rgba(49, 94, 245, 0.04)" }}
                contentStyle={TOOLTIP_STYLE}
              />
              <Bar dataKey="items" name="Sample Question Cluster" fill="#315EF5" radius={[0, 5, 5, 0]} />
            </BarChart>
          ) : (
            <AreaChart data={SALES_OPS_DATA} margin={{ top: 6, right: 6, left: -26, bottom: 0 }}>
              <defs>
                <linearGradient id="opsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#14243A" stopOpacity={0.18} />
                  <stop offset="95%" stopColor="#14243A" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#E3E7EE" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="week" tick={{ fill: "#5F6B7C", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#5F6B7C", fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Area type="monotone" dataKey="target" name="Baseline" stroke="#315EF5" strokeDasharray="4 4" fill="transparent" />
              <Area type="monotone" dataKey="throughput" name="Pipeline Throughput" stroke="#14243A" strokeWidth={2.2} fill="url(#opsGrad)" />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
}
