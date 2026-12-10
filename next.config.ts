import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "**.ngrok-free.dev",
    "**.ngrok-free.app",
    "**.ngrok.io",
    "**.lhr.life",
    "**.trycloudflare.com",
  ],

  // Makes sure the font files are included in the deployed image route
 outputFileTracingIncludes: {
  "/api/share-image": ["./app/api/share-image/*.ttf", "./app/api/share-image/*.png"],
},

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "mbq-strapi-media-staging-2026.s3.eu-north-1.amazonaws.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;