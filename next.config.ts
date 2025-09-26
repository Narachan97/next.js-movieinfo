import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    domains: ["image.tmdb.org"], // ✅ TMDB 이미지 도메인 허용
  },
};

export default nextConfig;
