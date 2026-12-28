import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://finfluence-network.vercel.app"),
  title: {
    default: "Finfluence Network | Finance Creator Partnerships",
    template: "%s | Finfluence Network",
  },
  description:
    "A finance-focused influencer marketing network connecting brands with relevant creators across India’s investing, fintech and financial ecosystem.",
  keywords: [
    "finance influencer marketing India",
    "financial creators India",
    "fintech influencer marketing",
    "finance creator network",
    "investing creators",
    "crypto influencer marketing",
    "brand partnerships",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://finfluence-network.vercel.app",
    siteName: "Finfluence Network",
    title: "Finfluence Network | Finance Creator Partnerships",
    description:
      "Thoughtful influencer marketing and creator partnerships for the finance and fintech ecosystem in India.",
  },
  twitter: {
    card: "summary",
    title: "Finfluence Network | Finance Creator Partnerships",
    description:
      "Thoughtful influencer marketing and creator partnerships for the finance and fintech ecosystem in India.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Finfluence Network",
    url: "https://finfluence-network.vercel.app",
    description:
      "A finance-focused influencer marketing and creator partnership network connecting brands with digital creators in India.",
    areaServed: { "@type": "Country", name: "India" },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-9049000709",
      contactType: "business inquiries",
      availableLanguage: ["English"],
    },
  };

  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <div className="top-rule" />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
