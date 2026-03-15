import type { NextConfig } from "next";

// Security: Only NEXT_PUBLIC_* env vars are exposed to the client. Keep API keys and
// secrets in .env.local (gitignored). Do not add rewrites/redirects that expose internal paths or keys.

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "placehold.co", pathname: "/**" },
      { protocol: "https", hostname: "picsum.photos", pathname: "/**" },
    ],
  },
};

export default nextConfig;
