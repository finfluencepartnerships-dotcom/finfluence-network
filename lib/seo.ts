import type { Metadata } from "next";

const siteUrl = "https://finfluence-network.vercel.app";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const url = `${siteUrl}${path}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url,
      siteName: "Finfluence Network",
      title: `${title} | Finfluence Network`,
      description,
    },
    twitter: {
      card: "summary",
      title: `${title} | Finfluence Network`,
      description,
    },
  };
}
