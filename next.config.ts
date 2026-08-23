import type { NextConfig } from "next";

// O back roda no Render. A URL antiga na Vercel está fora do ar (todas as
// rotas devolvem FUNCTION_INVOCATION_FAILED), e é ela o destino do rewrite
// `/api` — com o default errado a aplicação não fala com o back em produção.
const BACKEND_PROXY_URL =
  process.env.BACKEND_PROXY_URL ?? "https://back-pl92.onrender.com";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${BACKEND_PROXY_URL.replace(/\/$/, "")}/:path*`,
      },
    ];
  },
};

export default nextConfig;
