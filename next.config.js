const isGitHubPages = process.env.GITHUB_PAGES === "true";

/** @type {import("next").NextConfig} */
const nextConfig = {
  ...(isGitHubPages ? { output: "export", basePath: "/Moovy", trailingSlash: true } : {}),
  ...(isGitHubPages ? { images: { unoptimized: true } } : {}),
};

module.exports = nextConfig;
