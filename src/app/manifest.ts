import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Giftiva",
    short_name: "Giftiva",
    description: "Armá tu lista y compartila con tus gifters.",
    lang: "es",
    start_url: "/",
    display: "standalone",
    theme_color: "#c2134f",
    background_color: "#c2134f",
    icons: [{ src: "/icon", sizes: "512x512", type: "image/png" }],
  };
}
