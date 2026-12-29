import type { MetadataRoute } from "next";

const pages = [
  "",
  "/paintings",
  "/drawings",
  "/mixed-media",
  "/works-in-progress",
  "/sketchbook",
  "/about-me",
  "/experience",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => ({ url: `https://www.nataliepuha.com${page}` }));
}
