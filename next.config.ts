import type { NextConfig } from "next";

const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
const imageBaseUrl = apiBaseUrl
  ? new URL(`${apiBaseUrl.replace(/\/+$/, "")}/files/`)
  : undefined;

const nextConfig: NextConfig = {
  images: {
    remotePatterns: imageBaseUrl ? [
      {
        protocol: imageBaseUrl.protocol.replace(':', '') as 'http' | 'https',
        hostname: imageBaseUrl.hostname,
        port: imageBaseUrl.port,
        pathname: `${imageBaseUrl.pathname}**`,
        search: '',
      },
    ] : [],
  },
}

export default nextConfig;
