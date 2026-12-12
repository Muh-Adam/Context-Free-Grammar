/** @type {import('next').NextConfig} */
const isGithubActions = process.env.GITHUB_ACTIONS === "true";

const nextConfig = {
  reactStrictMode: true,
  output: "export",
  images: {
    unoptimized: true,
  },
  ...(isGithubActions ? { basePath: "/Context-Free-Grammar" } : {}),
};

export default nextConfig;
