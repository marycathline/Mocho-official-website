
import { useEffect } from "react";

interface SEOProps {
  title: string;
  description: string;
  path?: string;
  image?: string;
}

const SITE_NAME = "MotherChild Health Organization (MOCHO)";
const SITE_URL = "https://mocho-kenya.org";

// Reusable SEO component for all website pages
export default function SEO({
  title,
  description,
  path = "/",
  image,
}: SEOProps) {
  useEffect(() => {
    // Build the full page title
    document.title = `${title} | MOCHO Kenya`;

    // Helper function to create or update metadata
    const setMeta = (
      attribute: string,
      key: string,
      content: string
    ) => {
      let element = document.head.querySelector(
        `meta[${attribute}="${key}"]`
      ) as HTMLMetaElement | null;

      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }

      element.content = content;
    };

    // Standard SEO metadata
    setMeta("name", "description", description);
    setMeta("name", "robots", "index, follow");

    // Canonical URL: the preferred address of this page
    const canonicalUrl = `${SITE_URL}${path}`;

    let canonical = document.head.querySelector(
      'link[rel="canonical"]'
    ) as HTMLLinkElement | null;

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }

    canonical.href = canonicalUrl;

    // Open Graph metadata for Facebook, LinkedIn and WhatsApp
    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", SITE_NAME);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", canonicalUrl);

    // Twitter / X sharing metadata
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);

    // Optional social sharing image
    if (image) {
      const imageUrl = image.startsWith("http")
        ? image
        : `${SITE_URL}${image}`;

      setMeta("property", "og:image", imageUrl);
      setMeta("name", "twitter:image", imageUrl);
    }
  }, [title, description, path, image]);

  return null;
}
