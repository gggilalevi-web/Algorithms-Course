import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The Next app lives in app/, not the repo root; pin Turbopack's root here so
  // it never resolves modules from the repo root (broke next/font on Vercel).
  turbopack: {
    root: path.resolve(__dirname),
  },
  // The demo route reads this file at runtime, so it must ship with the function.
  outputFileTracingIncludes: {
    "/demo/salon-k7x2.html": ["./src/demo-assets/salon-k7x2.html"],
    "/demo/salon-6cc5.html": ["./src/demo-assets/salon-6cc5.html"],
  },
  // Live-demo boards are static sites on GitHub Pages; serve them under this
  // domain. Open them as /community-board-demo/index.html so relative links resolve.
  async rewrites() {
    return ["community-board-demo", "community-board-rehearsal"].map((name) => ({
      source: `/${name}/:path+`,
      destination: `https://gggilalevi-web.github.io/${name}/:path+`,
    }));
  },
};

export default nextConfig;
