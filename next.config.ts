import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    // ⚠️ Permite builds mesmo com erros de TS
    ignoreBuildErrors: true,
  },
  eslint: {
    // opcional: também ignorar erros de eslint durante build
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
