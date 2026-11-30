import type { MetadataRoute } from "next";
import { salon } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: salon.url, changeFrequency: "monthly", priority: 1 },
    { url: `${salon.url}/mentions-legales`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
