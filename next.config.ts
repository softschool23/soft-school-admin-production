import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow the local network IP so you can test on mobile/tablet during development.
  // This only affects the Next.js dev server HMR — it has no effect in production.
  allowedDevOrigins: ["192.168.1.179"],
};

export default nextConfig;
