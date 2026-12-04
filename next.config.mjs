/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.7eventzz.com',
      },
      {
        protocol: 'https',
        hostname: '7eventzz.com',
      },
    ],
  },
};

export default nextConfig;
