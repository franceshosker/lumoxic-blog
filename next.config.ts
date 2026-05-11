import type { NextConfig } from "next";

const isGhPages = process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  basePath: isGhPages ? "/lumoxic-blog" : "",
  assetPrefix: isGhPages ? "/lumoxic-blog/" : "",
};

export default nextConfig;
