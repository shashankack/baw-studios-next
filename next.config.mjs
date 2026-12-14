/** @type {import('next').NextConfig} */
const nextConfig = {
  // Let browsers keep project images, logos and the hero video for 30 days.
  // A replaced file needs a new name to reach returning visitors sooner.
  async headers() {
    return ["/p/:file*", "/lg/:file*", "/v/:file*"].map((source) => ({
      source,
      headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }],
    }));
  },

  // URLs from the previous version of the site.
  async redirects() {
    return [
      { source: "/works", destination: "/work", permanent: true },
      { source: "/works/:slug", destination: "/work", permanent: false },
      { source: "/services/:path*", destination: "/work", permanent: false },
      { source: "/know-more", destination: "/about", permanent: true },
    ];
  },
};

export default nextConfig;
