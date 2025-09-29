// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
// };


// export default nextConfig;
// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
      },
      // add your real image CDN hosts here too
    ],
  },
};

export default nextConfig;
