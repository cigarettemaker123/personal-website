import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The collage used to live at /work. It is the home page now.
  async redirects() {
    return [{ source: "/work", destination: "/", permanent: false }];
  },
};

export default nextConfig;
