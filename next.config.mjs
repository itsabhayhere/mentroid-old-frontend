/** @type {import('next').NextConfig} */
const nextConfig = {
  // output: 'export', // ✅ Required for static deployment
  images: {
    unoptimized: true, // 👈 disables optimization so static export works
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.pinimg.com',
      },
      {
        protocol: 'https',
        hostname: '**.flaticon.com',
      },
    ],
  },
};

export default nextConfig;
