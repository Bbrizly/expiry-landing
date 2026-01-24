/** @type {import('next').NextConfig} */

// GitHub Pages repository name - replace with your actual repo name
const repoName = "REPO_NAME_HERE"

const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: `/${repoName}`,
  assetPrefix: `/${repoName}/`,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
