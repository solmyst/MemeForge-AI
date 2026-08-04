/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ['@cursor/sdk'],
  },
};

export default nextConfig;
