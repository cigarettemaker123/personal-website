import type { MetadataRoute } from "next";

const pages = [
  "",
  "/paintings",
  "/drawings",
  "/other-stuff",
  "/about-me",
  "/experience",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => ({ url: `https://www.nataliepuha.com${page}` }));
}
