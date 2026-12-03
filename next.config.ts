import type { NextConfig } from "next";

const githubPages = process.env.GITHUB_PAGES === "true";
/* Build statica per Sites: le stesse pagine dell'export GitHub Pages, ma
   senza basePath, perché lì il sito non sta in una sottocartella. */
const sitesExport = process.env.SITES_EXPORT === "true";

const nextConfig: NextConfig = {
  ...(githubPages
    ? {
        output: "export" as const,
        basePath: "/sycomosite",
        trailingSlash: true,
        distDir: ".next-pages",
      }
    : {}),
  ...(sitesExport ? { output: "export" as const, trailingSlash: true } : {}),
  allowedDevOrigins: ["192.168.1.13"],
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
