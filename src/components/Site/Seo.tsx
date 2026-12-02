import { Helmet } from "react-helmet-async";
import { canonicalUrl } from "@/lib/seoRouting";
import { PAGE_METADATA } from "@/lib/seoMetadata";
import { SITE_IMAGE } from "@/lib/structuredData";

interface SeoProps {
  title: string;
  description: string;
  path: string;
  image?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  noindex?: boolean;
}

export function Seo({ title, description, path, image = SITE_IMAGE, jsonLd, noindex }: SeoProps) {
  const url = canonicalUrl(path);
  const metadata = PAGE_METADATA[path] ?? { title, description };
  const shareImage = new URL(image, url).href;

  return (
    <Helmet>
      <title>{metadata.title}</title>
      <meta name="description" content={metadata.description} />
      <link rel="canonical" href={url} />
      <meta name="robots" content={noindex ? "noindex, nofollow" : "index, follow"} />
      <meta property="og:title" content={metadata.title} />
      <meta property="og:description" content={metadata.description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={shareImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content={shareImage} />
      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  );
}
