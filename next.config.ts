import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old addresses that should still work. The collage used to live at /work,
  // and mixed media used to be called other stuff.
  async redirects() {
    return [
      { source: "/work", destination: "/", permanent: false },
      { source: "/other-stuff", destination: "/mixed-media", permanent: false },
    ];
  },
};

export default nextConfig;
