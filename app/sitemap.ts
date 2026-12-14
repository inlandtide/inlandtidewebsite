import type { MetadataRoute } from "next";
import { homeHeroUrl, serviceImageUrl, siteUrl } from "./data/seo";
import { publicGalleryCategories } from "./data/gallery";
import { publicServices } from "./data/services";
import { pageLastModified } from "./data/page-updates";

export default function sitemap(): MetadataRoute.Sitemap {
  // Map the originals shown in the public gallery to its canonical URL.
  // Do not expose archived collections or Next.js resizer variants.
  const galleryImages = publicGalleryCategories.flatMap((category) =>
    category.images.map((image) => new URL(image.src, siteUrl).href),
  );
  const shopImage = `${siteUrl}/images/ckc-woodworks/ckc-woodworks-cnc-panel-processing.jpg`;
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      images: [homeHeroUrl, `${siteUrl}/images/placeholders/home-experience-moulding-lounge.jpg`],
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/services`,
      images: [...publicServices.map((service) => serviceImageUrl(service.slug)), shopImage],
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/commercial`,
      images: [shopImage],
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${siteUrl}/about`,
      images: [`${siteUrl}/images/ckc-woodworks/ckc-woodworks-shop-overview.jpg`],
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${siteUrl}/gallery`,
      images: [...new Set(galleryImages)],
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/contact`,
      images: [`${siteUrl}/images/placeholders/contact-fireplace-surround.jpg`],
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = publicServices.map((service) => ({
    url: `${siteUrl}/services/${service.slug}`,
    images: [serviceImageUrl(service.slug)],
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...serviceRoutes].map((entry) => {
    const lastModified = pageLastModified[new URL(entry.url).pathname];
    return lastModified ? { ...entry, lastModified } : entry;
  });
}
