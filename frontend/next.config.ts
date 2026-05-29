import type { NextConfig } from 'next';

// BACKEND_URL eh injetada como build-arg no docker build pelo CI/CD.
// O Next.js usa esse valor no rewrite, em build time, e a imagem fica
// "selada" com o destino. Pra trocar de backend, basta rebuildar.
const BACKEND_URL = process.env.BACKEND_URL;

if (!BACKEND_URL) {
  throw new Error(
    'BACKEND_URL nao definida. Configure como build-arg do docker build ' +
    '(ex.: docker build --build-arg BACKEND_URL=http://backend.<env-id>.cae.com ...).'
  );
}

const nextConfig: NextConfig = {
  output: 'standalone',
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `${BACKEND_URL}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
