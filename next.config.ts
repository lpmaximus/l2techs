import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cabeçalhos de segurança herdados do site estático anterior (vercel.json).
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
  // Endereços do site antigo continuam funcionando.
  async redirects() {
    return [
      { source: "/contact", destination: "/#contato", permanent: true },
      { source: "/contact.html", destination: "/#contato", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
