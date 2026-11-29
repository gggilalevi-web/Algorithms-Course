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
  // Live-demo boards are static sites on GitHub Pages (repos named community-board-*);
  // serve them under this domain. Open them as /community-board-demo/index.html so
  // relative links resolve.
  async rewrites() {
    return [
      {
        source: "/:board(community-board-[a-z0-9-]+)/:path+",
        destination: "https://gggilalevi-web.github.io/:board/:path+",
      },
    ];
  },
};

export default nextConfig;
