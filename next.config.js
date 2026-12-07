/** @type {import('next').NextConfig} */
const nextConfig = {
  // next-mdx-remote ships as ESM; Turbopack needs it transpiled.
  transpilePackages: ["next-mdx-remote"]
};

module.exports = nextConfig;
