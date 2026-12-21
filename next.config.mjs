/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Ada package-lock.json lain di folder induk; kunci root ke proyek ini.
  turbopack: { root: import.meta.dirname },
};

export default nextConfig;
