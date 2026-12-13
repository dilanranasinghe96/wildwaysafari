import type { MetadataRoute } from "next";
import logo from "@/assets/logo.png";
import { site } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "WildWay",
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#0e2a24",
    theme_color: "#0e2a24",
    icons: [
      { src: logo.src, sizes: "512x512", type: "image/png" },
      { src: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
