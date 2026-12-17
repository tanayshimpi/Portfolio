import type { Metadata, Viewport } from "next";
import { instrumentSerif, geistSans, geistMono } from "./fonts";
import { resume } from "@/content/resume";
import { COLORS } from "@/lib/constants";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3001";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${resume.profile.fullName} — ${resume.profile.conceptName}`,
  description: `${resume.profile.tagline} ${resume.profile.heroSubheading}`,
  openGraph: {
    title: `${resume.profile.fullName} — ${resume.profile.conceptName}`,
    description: `${resume.profile.tagline} ${resume.profile.positioningStatement}`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${resume.profile.fullName} — ${resume.profile.conceptName}`,
    description: resume.profile.tagline,
  },
};

export const viewport: Viewport = {
  themeColor: COLORS.background,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="bg-background text-foreground antialiased selection:bg-accent/25 selection:text-foreground">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-surface focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-accent focus:ring-1 focus:ring-accent"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
