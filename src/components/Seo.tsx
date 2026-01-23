import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { absoluteUrl, seoDefaults } from "@/lib/seo";

type SeoProps = {
  title?: string;
  description?: string;
  image?: string;
  canonical?: string;
  type?: "website" | "article";
  noIndex?: boolean;
  schema?: Record<string, unknown>[];
};

const buildTitle = (title?: string) => {
  if (!title) return seoDefaults.defaultTitle;
  return title.includes(seoDefaults.siteName)
    ? title
    : `${title} | ${seoDefaults.siteName}`;
};

const asAbsoluteUrl = (url?: string) => {
  if (!url) return undefined;
  if (url.startsWith("http")) return url;
  return absoluteUrl(url);
};

export function Seo({
  title,
  description,
  image,
  canonical,
  type = "website",
  noIndex,
  schema = [],
}: SeoProps) {
  const location = useLocation();
  const canonicalUrl = canonical ?? absoluteUrl(location.pathname);
  const metaTitle = buildTitle(title);
  const metaDescription = description ?? seoDefaults.defaultDescription;
  const metaImage = asAbsoluteUrl(image) ?? seoDefaults.defaultImage;
  const metaRobots = noIndex ? "noindex, nofollow" : "index, follow";

  return (
    <Helmet>
      <title>{metaTitle}</title>
      <meta name="description" content={metaDescription} />
      <link rel="canonical" href={canonicalUrl} />
      <meta name="robots" content={metaRobots} />

      <meta property="og:title" content={metaTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content={metaImage} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={seoDefaults.siteName} />
      <meta property="og:locale" content={seoDefaults.locale} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={seoDefaults.twitterHandle} />
      <meta name="twitter:title" content={metaTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={metaImage} />

      {schema.map((item, index) => (
        <script
          key={`schema-${index}`}
          type="application/ld+json"
        >
          {JSON.stringify(item)}
        </script>
      ))}
    </Helmet>
  );
}
