import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AppShell } from "@/components/layout/AppShell";
import { ThemeScript } from "@/components/layout/ThemeScript";

export const metadata: Metadata = {
  title: {
    default: "DSSSB TGT Computer Science — Structured Prep",
    template: "%s · DSSSB TGT CS",
  },
  description:
    "A premium, mobile-first learning platform for DSSSB TGT Computer Science: structured lessons, revision, quizzes, and progress tracking.",
  applicationName: "DSSSB TGT CS",
  authors: [{ name: "DSSSB TGT CS" }],
  keywords: [
    "DSSSB",
    "TGT",
    "Computer Science",
    "exam preparation",
    "quiz",
    "lessons",
  ],
  openGraph: {
    title: "DSSSB TGT Computer Science — Structured Prep",
    description:
      "Structured lessons, revision, quizzes, and progress tracking for DSSSB TGT Computer Science.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DSSSB TGT Computer Science",
    description:
      "Structured lessons, revision, quizzes, and progress tracking for DSSSB TGT CS.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafb" },
    { media: "(prefers-color-scheme: dark)", color: "#090c16" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-primary focus:text-primary-fg focus:px-3 focus:py-2 focus:rounded-md"
        >
          Skip to content
        </a>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
