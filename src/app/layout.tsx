import type { Metadata } from "next";
import { spaceGrotesk, jetbrainsMono } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Indraneel Dutta — AI Engineer",
  description:
    "AI engineer building production RAG, LLM and agentic systems — enterprise report generation, biopharma intelligence, and financial automation.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
