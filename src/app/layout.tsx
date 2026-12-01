import type { Metadata } from "next";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SITE_INFO } from "@/data/portfolio";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_INFO.url),
  title: {
    default: "Sachin Garkar — Data & Business Intelligence, Automation & Engineering",
    template: "%s | Sachin Garkar",
  },
  description:
    "Portfolio of Sachin Garkar — 4+ years of experience across Data & Business Intelligence, Development & Automation, Reporting & Data Engineering, and AI-Driven Solutions.",
  keywords: [
    "Sachin Garkar",
    "Data & Business Intelligence",
    "Development & Automation",
    "Reporting & Data Engineering",
    "AI-Driven Solutions",
    "SQL",
    "Power BI",
    "Python",
    "ETL Workflows",
    "sachingarkar.cloud",
  ],
  authors: [{ name: SITE_INFO.name, url: SITE_INFO.url }],
  creator: SITE_INFO.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_INFO.url,
    title: "Sachin Garkar — Data & Business Intelligence, Automation & Engineering",
    description:
      "Transforming operational data into meaningful business insights, automated workflows, reliable reporting pipelines, and practical AI-driven solutions.",
    siteName: "Sachin Garkar",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sachin Garkar — Data & Business Intelligence, Automation & Engineering",
    description:
      "4+ years of experience in Data & Business Intelligence, Development & Automation, Reporting & Data Engineering, and AI-Driven Solutions.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#FAFAF8] text-[#14243A] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-[#14243A] focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to main content
        </a>
        <Providers>
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
