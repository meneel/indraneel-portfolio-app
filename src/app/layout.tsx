import type { Metadata, Viewport } from "next";
import { spaceGrotesk, jetbrainsMono, instrumentSerif } from "./fonts";
import { SITE, SITE_URL } from "./site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE.title,
  description: SITE.description,
  alternates: { canonical: "/" },
  authors: [{ name: SITE.name, url: SITE_URL }],
  keywords: [
    "Indraneel Dutta",
    "freelance AI engineer",
    "hire AI engineer",
    "AI agent development",
    "AI engineer",
    "RAG",
    "LLM",
    "agentic systems",
    "multi-agent orchestration",
    "generative AI",
    "India",
  ],
  openGraph: {
    type: "profile",
    url: "/",
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    locale: "en_IN",
    firstName: "Indraneel",
    lastName: "Dutta",
  },
  twitter: { card: "summary_large_image", title: SITE.title, description: SITE.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#050505" },
    { media: "(prefers-color-scheme: light)", color: "#f4f1ea" },
  ],
};

// Runs before first paint so the stored or system theme applies without a flash.
const themeInitScript = `(function(){var t;try{t=localStorage.getItem('theme')}catch(e){}if(t!=='light'&&t!=='dark')t=window.matchMedia&&matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';document.documentElement.setAttribute('data-theme',t)})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
