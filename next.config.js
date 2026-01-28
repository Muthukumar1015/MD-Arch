/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  reactStrictMode: true,
  images: {
    domains: ['images.unsplash.com', 'unsplash.com'],
    unoptimized: true,
  },
};

module.exports = nextConfig;
