/** @type {import('next').NextConfig} */
// Base path for GitHub Pages subpath deployment.
// Override via NEXT_PUBLIC_BASE_PATH=/my-repo at build time.
// Use "" (empty) for root-domain deployments or local dev without a subpath.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/dsssb-cs-learning";

const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  // Expose to client code (used by withBase() for hand-authored asset URLs)
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  reactStrictMode: true,
};

export default nextConfig;
