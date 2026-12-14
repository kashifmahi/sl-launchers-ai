import { seoFor } from "../data/seoMeta";
import { Helmet } from "react-helmet-async";

const SITE = "https://sllaunchers.com";

export default function Seo({ title, description, path = "/", noindex = false }) {
  // No-op during SSR: prerender script injects per-route meta directly.
  if (typeof window === "undefined") return null;
  const meta = title && description ? { title, description } : seoFor(path);
  const url = `${SITE}${path}`;
  if (noindex) {
    return (
      <Helmet prioritizeSeoTags>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
        <meta name="robots" content="noindex, nofollow" data-rh="true" />
      </Helmet>
    );
  }
  return (
    <Helmet>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:url" content={url} />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
    </Helmet>
  );
}
