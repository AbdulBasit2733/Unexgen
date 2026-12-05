import { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Unexgen Technology Pvt. Ltd.",
    short_name: "Unexgen",
    description: "Green Cold Storage & Solar EPC Solutions",
    start_url: "/",
    display: "standalone",
    background_color: "#FDFDFD",
    theme_color: "#115740",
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
