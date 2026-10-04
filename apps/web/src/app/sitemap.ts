import type { MetadataRoute } from "next"

import { publicEnv } from "@/lib/env/public"

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/observe", "/launch", "/about", "/status"].map((path) => ({
    url: `${publicEnv.appUrl}${path}`,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }))
}
