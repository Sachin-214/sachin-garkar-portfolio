"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { SITE_INFO } from "@/data/portfolio";
import { ScrollProgressLine } from "./MotionPrimitives";

const NAV_ITEMS = [
  { label: "Home", href: "/", exact: true },
  { label: "About", href: "/about", routeMatch: "/about" },
  { label: "Work", href: "/work", routeMatch: "/work" },
  { label: "Experience", href: "/experience", routeMatch: "/experience" },
  { label: "Contact", href: "/contact", routeMatch: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isItemActive = (item: (typeof NAV_ITEMS)[number]) => {
    if (item.exact) return pathname === "/";
    if (item.routeMatch && pathname.startsWith(item.routeMatch)) return true;
    return false;
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-[#E3E7EE] transition-colors duration-300 ${
        scrolled
          ? "bg-[#FAFAF8]/95 backdrop-blur-md"
          : "bg-[#FAFAF8]/85 backdrop-blur-sm"
      }`}
    >
      <div className="studio-container relative flex h-16 items-center justify-between gap-4 sm:h-[74px]">
        {/* Personal Logo: SG. */}
        <Link
          href="/"
          className="group flex items-baseline gap-3 focus-visible:outline-none"
          aria-label="Sachin Garkar — Home"
        >
          <span className="font-display text-2xl font-semibold tracking-[-0.055em] text-[#14243A] transition-colors duration-200 group-hover:text-[#315EF5]">
            SG<span className="text-[#315EF5]">.</span>
          </span>
          <span className="hidden border-l border-[#E3E7EE] pl-3 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#5F6B7C] lg:inline-block">
            Data &amp; Technology
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => {
            const active = isItemActive(item);
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`relative rounded-full px-3.5 py-1.5 text-[13.5px] font-medium transition-colors duration-200 ${
                  active
                    ? "text-[#14243A]"
                    : "text-[#5F6B7C] hover:bg-white/70 hover:text-[#14243A]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={prefersReduced ? undefined : "nav-active-pill"}
                    className="absolute inset-0 -z-10 rounded-full border border-[#E3E7EE] bg-white shadow-[0_2px_10px_-6px_rgba(20,36,58,0.16)]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Subtle Secondary Route & Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/resume"
            className={`hidden items-center gap-1 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 md:inline-flex ${
              pathname.startsWith("/resume")
                ? "border-[#14243A] bg-[#14243A] text-white"
                : "border-[#E3E7EE] bg-white/80 text-[#5F6B7C] hover:border-[#14243A] hover:text-[#14243A]"
            }`}
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E3E7EE] bg-white text-[#14243A] transition-colors hover:border-[#14243A] md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <ScrollProgressLine />

      {/* Responsive Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-[#E3E7EE] bg-[#FAFAF8] md:hidden"
          >
            <nav
              className="studio-container flex flex-col py-4"
              aria-label="Mobile navigation"
            >
              {NAV_ITEMS.map((item, idx) => {
                const active = isItemActive(item);
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between border-b border-[#E3E7EE] py-3.5 text-base font-medium transition-colors ${
                      active ? "text-[#315EF5]" : "text-[#14243A]"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-[11px] text-[#5F6B7C]">
                        0{idx + 1}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#5F6B7C]" aria-hidden="true" />
                  </Link>
                );
              })}
              <div className="grid grid-cols-2 gap-3 pt-5">
                <Link
                  href="/resume"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-1.5 rounded-full border border-[#E3E7EE] bg-white px-4 py-3 text-xs font-medium text-[#14243A]"
                >
                  <span>Resume</span>
                </Link>
                <a
                  href={SITE_INFO.resumePath}
                  download="Sachin_Garkar_Resume.pdf"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-full bg-[#14243A] px-4 py-3 text-xs font-medium text-white"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>PDF</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
