import type { NextConfig } from "next";

// Static export so the site runs on GitHub Pages. BASE_PATH is set by the deploy workflow
// (e.g. "/malee-coco-page"); it is empty for local dev.
const basePath = process.env.BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
