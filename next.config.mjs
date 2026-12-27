/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    localPatterns: [
      { pathname: "/**", search: "" },
      { pathname: "/playbooks/covers/*.png", search: "?edition=2.1" },
      { pathname: "/playbooks/previews/*.png", search: "?edition=2.1" }
    ]
  },
  async headers() {
    return [
      {
        source: "/sitemap.xml",
        headers: [
          {
            key: "Content-Type",
            value: "application/xml; charset=utf-8"
          }
        ]
      }
    ];
  },
  experimental: {
    cpus: 1,
    workerThreads: false,
    webpackBuildWorker: false
  }
};

export default nextConfig;
