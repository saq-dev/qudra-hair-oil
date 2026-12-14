/** @type {import('next').NextConfig} */

// GitHub Pages project site "/<repo>" subpath par chalti hai, is liye basePath
// chahiye. Deploy workflow NEXT_PUBLIC_BASE_PATH set karta hai; local dev aur
// custom domain (qudrahairoil.com) par ye khali rehta hai.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  // Static export: "npm run build" se "out/" folder banta hai jo kisi bhi
  // free static hosting (GitHub Pages, Cloudflare Pages, Netlify) par chal jata hai.
  output: "export",
  images: { unoptimized: true },
  basePath,
  trailingSlash: true,
};

export default nextConfig;
