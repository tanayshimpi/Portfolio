import type { Metadata } from "next";
import { geistMono, geistSans, instrumentSerif } from "@/app/fonts";
import { Loader } from "@/components/Loader";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { PersistentCanvas } from "@/components/canvas/PersistentCanvas";
import { resume } from "@/content/resume";
import "./globals.css";

export const metadata: Metadata = {
  title: `${resume.profile.displayName} — Signal to Decision`,
  description: `${resume.profile.fullName} · ${resume.profile.program} (${resume.profile.shortInstitution}). ${resume.profile.tagline}`,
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
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded focus:bg-surface focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-accent focus:ring-1 focus:ring-accent"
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
