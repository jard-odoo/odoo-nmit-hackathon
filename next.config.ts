import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images:{
    remotePatterns:[
      {
        protocol:'https',
        hostname:'utfs.io',
        port:''
      }
    ],
    unoptimized: false,
    domains: ['localhost']
  }
};

export default nextConfig;
