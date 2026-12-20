import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { profile } from "@/data/portfolio";


const description =
  "Samarth ML — AI Engineer at Tech Mahindra, Pune. Production RAG, hybrid retrieval, LLM evaluation and agentic AI. Case studies: Insight Analyst, AgencyPilot AI, Docs Assistant.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: "Samarth ML — AI Engineer · RAG · LLM Applications · Agentic AI",
  description,
  keywords: ["AI Engineer", "Generative AI", "RAG", "LLM", "Agentic AI", "LangGraph", "Hybrid Search", "RAGAS", "Pune"],
  authors: [{ name: profile.name, url: profile.github }],
  openGraph: {
    title: "Samarth ML — AI Engineer",
    description,
    url: profile.siteUrl,
    siteName: "Samarth ML",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Samarth ML — AI Engineer" }],
  },
  twitter: { card: "summary_large_image", title: "Samarth ML — AI Engineer", description, images: ["/og.png"] },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#050508" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
