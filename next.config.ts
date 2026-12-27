import type { NextConfig } from "next";

/**
- Imágenes: `unoptimized: true` desactiva el optimizador de Vercel para no consumir cuota de Image Optimization.
- `remotePatterns`: despliegues en Vercel (`*.vercel.app`). Las rutas en /public no lo requieren;
- si sirves imágenes desde un dominio propio/CDN, añade otro patrón con ese hostname.
 */
const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    qualities: [75],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.vercel.app",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;