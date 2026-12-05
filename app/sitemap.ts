import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getAllPosts } from "@/lib/blog";

export const dynamic = "force-static";

const staticRoutes = [
  "/",
  "/get",
  "/about",
  "/terms",
  "/privacy",
  "/dmca",
  "/disclaimer",
  "/guides",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  return [
    ...staticRoutes.map((route) => ({
      url: `${SITE_URL}${route}`,
    })),
    ...posts.map((post) => ({
      url: `${SITE_URL}/guides/${post.slug}`,
      lastModified: post.date || undefined,
    })),
  ];
}
