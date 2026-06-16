import type { MetadataRoute } from "next";

// Навчальний демо-проєкт — закритий від індексації пошуковими системами.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
  };
}
