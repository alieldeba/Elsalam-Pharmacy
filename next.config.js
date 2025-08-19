const withPWA = require("next-pwa")({
  dest: "public",
  register: true,
  skipWaiting: true,
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    API_URL: "https://tasawaqapi.vercel.app/api/v1",
    API_URL_DEV: "http://localhost:8000/api/v1",
    SUPABASE_URL: "https://bwthuevlcmzenvetfjfu.supabase.co",
    SUPABASE_API_KEY:
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ3dGh1ZXZsY216ZW52ZXRmamZ1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE2OTE0MjU0ODgsImV4cCI6MjAwNzAwMTQ4OH0.rtoLzSINA1QZdHgsIazDW18XBeAdduoZccjrr2tHers",
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "tasawaqapi.vercel.app",
      },
      {
        protocol: "https",
        hostname: "bwthuevlcmzenvetfjfu.supabase.co",
      },
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
      },

      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  reactStrictMode: true, // Enable React strict mode for improved error handling
  swcMinify: true, // Enable SWC minification for improved performance
};

module.exports = withPWA(nextConfig);
