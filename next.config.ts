import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  // French lives at the root, English under /en. Any path that matches no
  // file or route is served from the French tree: "/" -> "/fr",
  // "/work/key2china" -> "/fr/work/key2china".
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [],
      fallback: [{ source: "/:path*", destination: "/fr/:path*" }],
    };
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
