import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  transpilePackages: ["@template/ui", "@template/config"],
};

export default nextConfig;
