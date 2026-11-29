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
const themeInitScript = `(function(){var t;try{t=localStorage.getItem('theme')}catch(e){}if(t!=='light'&&t!=='dark')t=window.matchMedia&&matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';document.documentElement.setAttribute('data-theme',t);if(navigator.userAgentData)document.documentElement.classList.add('lg')})()`;
// lg: Chromium can run an SVG filter inside backdrop-filter (the header's liquid-glass refraction); others keep plain blur.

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
      <body>
        {children}
        {/* liquid glass for the header, after Apple's: the middle stays clear with a light blur, a thin rim at the top and bottom
            edges bends what is behind like the rim of a lens (a vertical displacement map), then a saturation lift */}
        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
          <filter id="lg" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feImage
              x="0" y="0" width="100%" height="100%" preserveAspectRatio="none" result="map"
              href={"data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="10" height="100" preserveAspectRatio="none"><linearGradient id="g" x2="0" y2="1"><stop offset="0" stop-color="rgb(128,215,128)"/><stop offset=".14" stop-color="rgb(128,128,128)"/><stop offset=".86" stop-color="rgb(128,128,128)"/><stop offset="1" stop-color="rgb(128,41,128)"/></linearGradient><rect width="10" height="100" fill="url(#g)"/></svg>')}
            />
            {/* bend first, blur after: blurring first lets Chrome's displacement pull in unblurred pixels at the rim */}
            <feDisplacementMap in="SourceGraphic" in2="map" scale={56} xChannelSelector="R" yChannelSelector="G" result="bent" />
            <feGaussianBlur in="bent" stdDeviation="6" result="soft" />
            <feColorMatrix in="soft" type="saturate" values="1.7" />
          </filter>
        </svg>
      </body>
    </html>
  );
}
