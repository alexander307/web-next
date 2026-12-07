import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  env: {
    // DOCKER_MOCK — флаг для встраивания MSW моков в production-бандл (Docker build)
    DOCKER_MOCK: process.env.DOCKER_MOCK || "0",
  },
};

export default nextConfig;
