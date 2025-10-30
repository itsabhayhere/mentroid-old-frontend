/** @type {import('next').NextConfig} */
const nextConfig = {
  // ❌ Remove this line completely
  // output: 'export',

  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**.pinimg.com' },
      { protocol: 'https', hostname: '**.flaticon.com' },
    ],
  },
};

export default nextConfig;
