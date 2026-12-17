import type { Metadata } from "next";
import { geistMono, geistSans, instrumentSerif } from "@/app/fonts";
import { Loader } from "@/components/Loader";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { PersistentCanvas } from "@/components/canvas/PersistentCanvas";
import { resume } from "@/content/resume";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3001";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${resume.profile.brandName} — ${resume.profile.brandTagline} | ${resume.profile.fullName}`,
  description: `${resume.profile.heroDescription} ${resume.profile.philosophy}`,
  keywords: [
    "Tanay Nitin Shimpi",
    "PGDM Research & Business Analytics",
    "WeSchool",
    "Welingkar",
    "AI",
    "Operations Research",
    "Business Analytics",
    "Finance",
    "Frontend Developer",
    "Next.js",
    "Three.js",
  ],
  openGraph: {
    type: "website",
    title: `${resume.profile.brandName} — ${resume.profile.brandTagline} | ${resume.profile.fullName}`,
    description: resume.profile.heroDescription,
    siteName: `${resume.profile.brandName} | ${resume.profile.displayName}`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${resume.profile.brandName} — ${resume.profile.brandTagline} | ${resume.profile.fullName}`,
    description: resume.profile.heroDescription,
  },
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
      <body className="min-h-screen bg-background text-foreground font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded focus:bg-surface focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-cyan focus:ring-1 focus:ring-cyan"
        >
          Skip to content
        </a>
        <SmoothScrollProvider>
          <Loader />
          <PersistentCanvas />
          <div className="relative z-10">{children}</div>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
