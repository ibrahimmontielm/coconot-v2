import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 1. Mantenemos el array remotePatterns para Unsplash (el método que ya usabas)
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],

    // 2. Añadimos la lista de dominios (más sencillo para muchos dominios externos)
    // Esto es NECESARIO para que drive.google.com funcione correctamente.
    domains: [
      'drive.google.com',           // Para los logos que se suben desde Google Drive
      'i.imgur.com',                // Por si usas Imgur
      'storage.googleapis.com',     // Dominios de Firebase (seguridad)
      'firebasestorage.googleapis.com',
      'drive.usercontent.google.com',
    ],
  },
};

export default nextConfig;
