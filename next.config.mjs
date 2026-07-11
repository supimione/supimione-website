/** @type {import('next').NextConfig} */
const nextConfig = {
  // Deployed on Vercel — native Next.js output (no static export needed).
  // Vercel handles image optimization, so `images.unoptimized` is removed too.
  compress: true,
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
