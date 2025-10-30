/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn-icons-png.flaticon.com', // ✅ exact domain used by Flaticon
      },
      {
        protocol: 'https',
        hostname: 'i.pinimg.com', // ✅ main Pinterest image CDN
      },
    ],
  },
};

export default nextConfig;
