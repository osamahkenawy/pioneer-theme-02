/** @type {import('next').NextConfig} */
const nextConfig = {
  // pioneeruae.com is plain files served by nginx (no Node server):
  // `npm run build` writes the whole site to the out/ folder.
  output: 'export',
  // Static hosting has no image optimiser, so images are served as they are.
  images: { unoptimized: true },
};

export default nextConfig;
