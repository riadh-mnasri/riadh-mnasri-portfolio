import { MetadataRoute } from "next";

const SITE_URL = "https://riadh-mnasri.pro";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const languages = { fr: SITE_URL, en: `${SITE_URL}/en` };

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
      alternates: { languages },
    },
    {
      url: `${SITE_URL}/en`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
      alternates: { languages },
    },
    {
      url: `${SITE_URL}/livre`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: { languages: { fr: `${SITE_URL}/livre`, en: `${SITE_URL}/en/livre` } },
    },
    {
      url: `${SITE_URL}/en/livre`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
      alternates: { languages: { fr: `${SITE_URL}/livre`, en: `${SITE_URL}/en/livre` } },
    },
  ];
}
