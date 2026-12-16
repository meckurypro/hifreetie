import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Hifreety Resources Ltd", short_name: "Hifreety", description: "Building experiences. Creating value. Transforming lives.",
    start_url: "/", display: "standalone", background_color: "#FCFDFB", theme_color: "#052A1D",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
