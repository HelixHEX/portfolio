import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  allowedDevOrigins: ['d279-2601-642-4c01-978a-4104-9eda-954e-d40e.ngrok-free.app'],

};

export default nextConfig;
