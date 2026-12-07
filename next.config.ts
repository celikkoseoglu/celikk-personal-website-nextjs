import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // next-mdx-remote ships as ESM; Turbopack needs it transpiled.
  transpilePackages: ["next-mdx-remote"]
};

export default nextConfig;
