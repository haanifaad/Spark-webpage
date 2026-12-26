import type { Metadata } from "next";

export const SITE_URL = "https://github.com/haanifaad/Spark2.0";
export const SITE_NAME = "SPARK 2.0";
export const SITE_TAGLINE = "The AI that ignites itself.";
export const SITE_DESCRIPTION =
  "SPARK 2.0 is a local-first personal AI agent ecosystem developed by Haani Faad at Zohin-X — focused on personal assistance, computer use, visual interaction, tools, workflows, and permission-controlled autonomy.";

export function buildMetadata(options: {
  title: string;
  description?: string;
  path: string;
}): Metadata {
  const fullTitle =
    options.path === "/"
      ? `${SITE_NAME} — ${SITE_TAGLINE}`
      : `${options.title} — ${SITE_NAME}`;
  const description = options.description ?? SITE_DESCRIPTION;

  return {
    title: fullTitle,
    description,
    applicationName: SITE_NAME,
    authors: [{ name: "Haani Faad" }],
    creator: "Zohin-X",
    publisher: "Zohin-X",
    openGraph: {
      title: fullTitle,
      description,
      type: "website",
      siteName: SITE_NAME,
      images: [
        {
          url: "/brand/spark-logo.png",
          width: 1024,
          height: 1024,
          alt: "SPARK 2.0 Logo",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/brand/spark-logo.png"],
    },
    alternates: {
      canonical: options.path,
    },
  };
}
