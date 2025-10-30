/** @type {import('next').NextConfig} */
const nextConfig = {
  // output: 'export',
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**', // allows loading images from any host
      },
    ],
  },
};

export default nextConfig;



// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   output: 'export', // ✅ Required for static deployment
//   images: {
//     remotePatterns: [
//       {
//         protocol: 'https',
//         hostname: '**.pinimg.com',
//       },
//       {
//         protocol: 'https',
//         hostname: '**.flaticon.com',
//       },
//     ],
//   },
// };

// export default nextConfig;
