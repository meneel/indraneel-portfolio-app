import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // llms.txt is Markdown; serving it as such lets AI crawlers and audits parse its headings
  async headers() {
    return [{ source: "/llms.txt", headers: [{ key: "Content-Type", value: "text/markdown; charset=utf-8" }] }];
  },
};

export default nextConfig;
