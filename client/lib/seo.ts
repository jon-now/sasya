export interface SEOMetadata {
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  url?: string;
  type?: "website" | "product" | "article";
  schema?: Record<string, any>;
}

const DEFAULT_IMAGE = "/images/fertilizers/Goat%20Manure%20Powder.png";
const BASE_URL = typeof window !== "undefined" ? window.location.origin : "https://sasyasanjeevini.com";

export function setPageMeta(
  titleOrConfig: string | SEOMetadata,
  descriptionFallback?: string,
  extraConfig?: Partial<SEOMetadata>
) {
  if (typeof document === "undefined") return;

  const config: SEOMetadata =
    typeof titleOrConfig === "string"
      ? {
          title: titleOrConfig,
          description: descriptionFallback || "",
          ...extraConfig,
        }
      : titleOrConfig;

  // 1. Update Title
  document.title = config.title;

  // Helper to set or create meta tag
  const setMeta = (name: string, content: string, attribute: "name" | "property" = "name") => {
    let tag = document.querySelector(`meta[${attribute}="${name}"]`);
    if (!tag) {
      tag = document.createElement("meta");
      tag.setAttribute(attribute, name);
      document.head.appendChild(tag);
    }
    tag.setAttribute("content", content);
  };

  // 2. Standard Meta Tags
  setMeta("description", config.description);
  if (config.keywords && config.keywords.length > 0) {
    setMeta("keywords", config.keywords.join(", "));
  }

  // 3. Open Graph Tags
  setMeta("og:title", config.title, "property");
  setMeta("og:description", config.description, "property");
  setMeta("og:type", config.type || "website", "property");
  setMeta("og:url", config.url || (typeof window !== "undefined" ? window.location.href : BASE_URL), "property");
  setMeta("og:site_name", "Sasya Sanjeevini", "property");

  const imageUrl = config.image
    ? config.image.startsWith("http")
      ? config.image
      : `${BASE_URL}${config.image}`
    : `${BASE_URL}${DEFAULT_IMAGE}`;

  setMeta("og:image", imageUrl, "property");

  // 4. Twitter Card Tags
  setMeta("twitter:card", "summary_large_image");
  setMeta("twitter:title", config.title);
  setMeta("twitter:description", config.description);
  setMeta("twitter:image", imageUrl);

  // 5. Canonical Link
  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.appendChild(canonical);
  }
  canonical.setAttribute("href", config.url || (typeof window !== "undefined" ? window.location.href : BASE_URL));

  // 6. Structured Data (JSON-LD)
  const existingSchema = document.getElementById("dynamic-page-jsonld");
  if (existingSchema) {
    existingSchema.remove();
  }

  if (config.schema) {
    const script = document.createElement("script");
    script.id = "dynamic-page-jsonld";
    script.type = "application/ld+json";
    script.text = JSON.stringify(config.schema);
    document.head.appendChild(script);
  }
}
