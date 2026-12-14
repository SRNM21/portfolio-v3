import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Niño Greg Gregorio — Full-Stack Software Developer",
    short_name: "Greg Gregorio",
    description:
      "Portfolio of Niño Greg Gregorio, a Full-Stack Software Developer in Pasig building web, mobile, and desktop systems.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0a0a0a",
    icons: [
      {
        src: "/gregicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/og-icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  }
}
