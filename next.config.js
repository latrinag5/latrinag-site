/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "g.tlcdn.com",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/gps", destination: "https://calendly.com/latrina-lg/gps", permanent: false },
      { source: "/review", destination: "https://calendly.com/latrina-lg/review", permanent: false },
    ];
  },
};

module.exports = nextConfig;
