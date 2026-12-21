import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const fecha = new Date("2026-12-20"); // fija: mantiene el sitemap estático

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts();

  return [
    { url: siteUrl, lastModified: fecha, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/blog`, lastModified: fecha, changeFrequency: "weekly", priority: 0.6 },
    ...posts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: new Date(post.fecha || "2026-12-20"),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}