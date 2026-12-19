import { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Unexgen Technology Pvt. Ltd.",
    short_name: "Unexgen",
    description: "Rooftop solar and solar EPC services",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFAF6",
    theme_color: "#0D0F14",
    icons: [
      {
        src: "/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
      {
        src: "/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
