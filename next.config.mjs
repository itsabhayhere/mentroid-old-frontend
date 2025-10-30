/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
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
