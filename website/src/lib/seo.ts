import type { Metadata } from "next";

export const SITE_URL = "https://www.flolabsinnovations.com";
export const SITE_NAME = "FloLabs Innovations Group";
export const SITE_DESC =
  "Discover FloLabs' innovative research, technologies, and ventures in AI and robotics.";

export const DEFAULT_OG_IMAGE = {
  url: "/images/flolabssocial.png",
  width: 1102,
  height: 668,
  alt: SITE_NAME,
};

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/** Site-wide Organization + WebSite graph, rendered once in the root layout. */
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/FloLabs_logo.svg`,
      },
      image: `${SITE_URL}/images/flolabssocial.png`,
      description: SITE_DESC,
      email: "info@flolabsrd.com",
      sameAs: ["https://www.linkedin.com/company/flomad-labs-r-d/"],
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      inLanguage: "en",
      publisher: { "@id": ORG_ID },
    },
  ],
};

interface PageSeo {
  /** Route path, e.g. "/caipo". */
  path: string;
  /** Short title; the root layout template appends " | FloLabs Innovations Group". */
  title: string;
  description: string;
  /** The page's visible <h1> text. */
  heading: string;
  /** Existing hero image used for social previews. */
  image: string;
  imageAlt: string;
}

export function pageMetadata({
  path,
  title,
  description,
  image,
  imageAlt,
}: PageSeo): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;
  const images = [{ url: image, alt: imageAlt }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_US",
      url: path,
      title: fullTitle,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images,
    },
  };
}

/** WebPage + BreadcrumbList graph for a sub-page. */
export function pageGraph({ path, title, heading }: PageSeo) {
  const url = `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: heading,
        inLanguage: "en",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          { "@type": "ListItem", position: 2, name: title, item: url },
        ],
      },
    ],
  };
}
