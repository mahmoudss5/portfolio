/** @type {import('next').NextConfig} */
const nextConfig = {
  // Lets you open the dev server from other devices on your network
  // (for example http://192.168.1.11:3000 on your phone).
  // Each `*` matches one part of the address, so this covers any 192.168.x.x IP.
  allowedDevOrigins: ["192.168.1.11", "192.168.*.*"],
};

export default nextConfig;
