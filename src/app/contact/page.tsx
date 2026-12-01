import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Sachin Garkar regarding data & business intelligence roles, workflow automation, reporting architecture, or technical collaborations.",
};

export default function ContactPage() {
  return (
    <div className="pt-16 sm:pt-24">
      <div className="studio-container">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#5F6B7C] transition-colors hover:text-[#14243A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
      </div>

      <ContactSection />
    </div>
  );
}
