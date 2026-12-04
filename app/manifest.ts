import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "JurisVerse — Supreme Court Virtual Chamber",
    short_name: "JurisVerse",
    description:
      "Interactive 3D Supreme Courtroom, illustrated constitutional storyboards, counsel role-play, and mastery quizzes.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "any",
    background_color: "#12100E",
    theme_color: "#12100E",
    categories: ["education", "books"],
    icons: [
      {
        src: "/icons/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icons/icon-maskable-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      {
        name: "Maneka Gandhi (1978)",
        short_name: "Maneka Gandhi",
        description: "Open the Maneka Gandhi v. Union of India simulation",
        url: "/cases/maneka",
        icons: [{ src: "/icons/icon-192x192.png", sizes: "192x192" }],
      },
      {
        name: "Kesavananda Bharati (1973)",
        short_name: "Kesavananda",
        description: "Open the Basic Structure Doctrine simulation",
        url: "/cases/kesavananda",
        icons: [{ src: "/icons/icon-192x192.png", sizes: "192x192" }],
      },
    ],
  };
}

