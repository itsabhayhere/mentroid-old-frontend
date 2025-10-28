/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // ✅ enables static export mode
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'i.pinimg.com' },
      { protocol: 'https', hostname: 'cdn-icons-png.flaticon.com' },
    ],
  },
};

export default nextConfig;
