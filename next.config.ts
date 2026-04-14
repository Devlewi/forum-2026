import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,//Désactiver l'optimisation d'images
    remotePatterns: [      
      {
        protocol: "http",
        hostname: "localhost",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "controlpanelchc.cynomedia.com",
        pathname: "/wp-content/uploads/**",
      },        
    ],
    domains: ['cameroun-eco.com','controlpanelchc.cynomedia.com','siteco-frontend.vercel.app','siteco.cynomedia-africa.com','client.cynomedia-africa.com','googleads.g.doubleclick.net'],
  },
  async redirects() {
    return [
      {
        source: "/Home",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
