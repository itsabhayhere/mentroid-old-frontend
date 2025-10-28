// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone', // 👈 only if you are using Railway/Docker
  images: {
    domains: ['i.pinimg.com', 'cdn-icons-png.flaticon.com'],
  },
};

export default nextConfig;
