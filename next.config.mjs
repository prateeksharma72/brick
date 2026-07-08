/** @type {import('next').NextConfig} */
const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig = {
  reactStrictMode: true,
  output: isGithubPages ? "export" : undefined,
  basePath: isGithubPages ? "/brick" : undefined,
  assetPrefix: isGithubPages ? "/brick/" : undefined,
  env: {
    NEXT_PUBLIC_BASE_PATH: isGithubPages ? "/brick" : ""
  },
  images: {
    unoptimized: isGithubPages
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "@react-three/drei"]
  }
};

export default nextConfig;
