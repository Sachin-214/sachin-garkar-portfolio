import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  company?: string;
  projectType?: string;
  message?: string;
  website?: string;
  elapsedMs?: number;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // 1. Honeypot spam protection
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json(
        { ok: true, message: "Thank you for your inquiry." },
        { status: 200 }
      );
    }

    // 2. Minimum form fill duration check against automated bots
    if (typeof body.elapsedMs === "number" && body.elapsedMs < 1200) {
      return NextResponse.json(
        { ok: false, message: "Submission rejected. Please review and try again." },
        { status: 400 }
      );
    }

    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const company = (body.company ?? "").trim();
    const projectType = (body.projectType ?? "").trim();
    const message = (body.message ?? "").trim();

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, message: "Please provide your name (minimum 2 characters)." },
        { status: 400 }
      );
    }

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { ok: false, message: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!projectType) {
      return NextResponse.json(
        { ok: false, message: "Please select a project or inquiry type." },
        { status: 400 }
      );
    }

    if (message.length < 15 || message.length > 4000) {
      return NextResponse.json(
        {
          ok: false,
          message: "Message must be between 15 and 4000 characters.",
        },
        { status: 400 }
      );
    }

    // Optional server-side webhook forwarding if configured on Vercel
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company: company || "Not specified",
          projectType,
          message,
          submittedAt: new Date().toISOString(),
        }),
      });
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          "Inquiry received and validated. Thank you for reaching out — Sachin will respond shortly.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }
}
