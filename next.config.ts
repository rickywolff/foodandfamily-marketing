import type { NextConfig } from 'next'

const projectRoot = process.cwd()

const nextConfig: NextConfig = {
  devIndicators: false,
  typedRoutes: false,
  turbopack: {
    root: projectRoot,
  },
}

export default nextConfig
