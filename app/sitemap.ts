import type { MetadataRoute } from "next";

const siteUrl = "https://finfluence-network.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/about",
    "/services",
    "/brands",
    "/creators",
    "/contact",
    "/privacy",
    "/terms",
    "/disclaimer",
  ];

  return pages.map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/brands" || path === "/creators" ? 0.8 : 0.6,
  }));
}
