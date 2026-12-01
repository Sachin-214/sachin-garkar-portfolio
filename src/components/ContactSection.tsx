"use client";

import { useState, useRef, type FormEvent } from "react";
import { Check, Copy, Github, Linkedin, Mail, Send } from "lucide-react";
import { SITE_INFO } from "@/data/portfolio";
import { Reveal } from "./MotionPrimitives";

const INQUIRY_TOPICS = [
  "Full-Time Role / Opportunity",
  "Data & Business Intelligence",
  "Development & Automation",
  "Reporting & Data Engineering",
  "AI-Driven Solutions",
  "General Conversation",
];

interface FormErrors {
  name?: string;
  email?: string;
  projectType?: string;
  message?: string;
}

export function ContactSection() {
  const mountedAtRef = useRef<number>(Date.now());
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [projectType, setProjectType] = useState(INQUIRY_TOPICS[0]);
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!projectType) {
      nextErrors.projectType = "Please choose an inquiry topic.";
    }
    if (message.trim().length < 15) {
      nextErrors.message = "Please include at least 15 characters describing your inquiry.";
    }
    return nextErrors;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerMessage("");

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          projectType,
          message: message.trim(),
          website: honeypot,
          elapsedMs: Date.now() - mountedAtRef.current,
        }),
      });

      const payload = (await response.json()) as { ok?: boolean; message?: string };

      if (!response.ok || !payload.ok) {
        setStatus("error");
        setServerMessage(
          payload.message || "Unable to send inquiry right now. Please try email directly."
        );
        return;
      }

      setStatus("success");
      setServerMessage(
        payload.message ||
          "Thank you — your message has been validated and recorded. You can also reach out directly by email."
      );
      setName("");
      setEmail("");
      setCompany("");
      setMessage("");
    } catch {
      setStatus("error");
      setServerMessage("Network error while submitting. Please email directly instead.");
    }
  };

  return (
    <section id="contact" className="pb-20 pt-10 sm:pb-28 sm:pt-12">
      <div className="studio-container">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Direct Contact Info */}
          <div className="lg:col-span-5">
            <Reveal className="max-w-3xl">
              <div className="mb-5 flex items-center gap-3">
                <span className="inline-block h-[1px] w-7 bg-[#315EF5]" aria-hidden="true" />
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#315EF5]">
                  Contact
                </span>
              </div>
              <h1 className="font-display text-[clamp(2.25rem,5vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.04em] text-[#14243A]">
                Let&apos;s connect around data, technology, and meaningful work.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-[1.68] text-[#5F6B7C] sm:text-lg">
                Open to conversations around full-time opportunities, analytical architecture,
                workflow automation, and practical business problem-solving.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="mt-10 space-y-6 border-t border-[#E3E7EE] pt-8">
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#5F6B7C]">
                  Direct Email
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="inline-flex items-center gap-2 font-display text-lg font-medium text-[#14243A] transition-colors hover:text-[#315EF5]"
                  >
                    <Mail className="h-4 w-4 text-[#315EF5]" aria-hidden="true" />
                    <span>{SITE_INFO.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E3E7EE] bg-[#FAFAF8] px-3 py-1 text-xs font-medium text-[#14243A] transition-colors hover:border-[#14243A]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={SITE_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="studio-pill-secondary px-4 py-2 text-xs"
                >
                  <Linkedin className="h-3.5 w-3.5 text-[#315EF5]" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={SITE_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="studio-pill-secondary px-4 py-2 text-xs"
                >
                  <Github className="h-3.5 w-3.5 text-[#14243A]" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              </div>

              <div className="border-t border-[#E3E7EE] pt-6">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#315EF5]">
                  Conversation Focus
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#5F6B7C]">
                  Share brief context regarding the team, problem space, or technical challenge
                  to begin a focused discussion.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right Architectural Underline Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#E3E7EE] bg-[#FAFAF8] p-6 sm:p-10"
            >
              {/* Anti-spam honeypot field */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="website-field">Leave this field blank</label>
                <input
                  id="website-field"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#14243A]"
                  >
                    Name <span className="text-[#315EF5]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-2 w-full border-b border-[#CBD5E1] bg-transparent py-2.5 text-sm text-[#14243A] placeholder:text-[#94A3B8] transition-colors focus:border-[#315EF5] focus:outline-none"
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-red-600" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#14243A]"
                  >
                    Email <span className="text-[#315EF5]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-2 w-full border-b border-[#CBD5E1] bg-transparent py-2.5 text-sm text-[#14243A] placeholder:text-[#94A3B8] transition-colors focus:border-[#315EF5] focus:outline-none"
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-600" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#14243A]"
                  >
                    Organization <span className="text-[#5F6B7C]">(Optional)</span>
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Company or team name"
                    className="mt-2 w-full border-b border-[#CBD5E1] bg-transparent py-2.5 text-sm text-[#14243A] placeholder:text-[#94A3B8] transition-colors focus:border-[#315EF5] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-project-type"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#14243A]"
                  >
                    Topic <span className="text-[#315EF5]">*</span>
                  </label>
                  <select
                    id="contact-project-type"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="mt-2 w-full border-b border-[#CBD5E1] bg-transparent py-2.5 text-sm text-[#14243A] transition-colors focus:border-[#315EF5] focus:outline-none"
                    aria-invalid={Boolean(errors.projectType)}
                  >
                    {INQUIRY_TOPICS.map((type) => (
                      <option key={type} value={type} className="bg-white text-[#14243A]">
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.projectType && (
                    <p className="mt-1.5 text-xs text-red-600" role="alert">
                      {errors.projectType}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-8">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#14243A]"
                >
                  Message <span className="text-[#315EF5]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share brief context about the opportunity, reporting system, or problem you are exploring..."
                  className="mt-2 w-full resize-y border-b border-[#CBD5E1] bg-transparent py-2.5 text-sm text-[#14243A] placeholder:text-[#94A3B8] transition-colors focus:border-[#315EF5] focus:outline-none"
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-red-600" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              {status !== "idle" && serverMessage && (
                <div
                  role="status"
                  className={`mt-6 rounded-xl border px-4 py-3 text-sm ${
                    status === "success"
                      ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                      : status === "error"
                      ? "border-red-200 bg-red-50 text-red-900"
                      : "border-[#E3E7EE] bg-white text-[#14243A]"
                  }`}
                >
                  {serverMessage}
                </div>
              )}

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E3E7EE] pt-6">
                <p className="font-mono text-[11px] text-[#5F6B7C]">
                  Protected against automated spam submissions.
                </p>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="studio-pill-primary disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{status === "submitting" ? "Sending..." : "Send Message"}</span>
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
