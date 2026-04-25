import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

export default function nextConfig(phase) {
  const compiler =
    phase === PHASE_DEVELOPMENT_SERVER
      ? {}
      : {
          removeConsole: {
            exclude: ["error", "warn"]
          }
        };

  return {
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
    compiler,
    images: {
      formats: ["image/avif", "image/webp"],
      minimumCacheTTL: 2678400,
      deviceSizes: [640, 750, 828, 1080, 1200],
      imageSizes: [16, 32, 48, 64, 96, 128, 256]
    }
  };
}
