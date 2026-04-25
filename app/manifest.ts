import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "IFFA COUTURE",
    short_name: "IFFA",
    description: "Mode, tissus et accessoires a commander directement sur WhatsApp.",
    start_url: "/",
    display: "standalone",
    background_color: "#fcfbf9",
    theme_color: "#111111",
    lang: "fr",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml"
      }
    ]
  };
}
