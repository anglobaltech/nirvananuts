import Hero from "../../components/Hero";

export const metadata = {
  title: "Buy Premium Makhana & Whey Protein Online | Nirvana Nuts",
  description:
    "Shop slow-roasted Plain Classic, Modern Spicy, Sweet Gourmet & Fusion Spicy makhana plus 20kg bulk whey protein across India from Nirvana Nuts.",
  alternates: {
    canonical: "https://www.nirvananuts.in",
  },
  openGraph: {
    title: "Buy Premium Makhana & Whey Protein Online | Nirvana Nuts",
    description:
      "Shop slow-roasted makhana fox nuts and 20kg bulk whey protein ingredients across India from Nirvana Nuts.",
    url: "https://www.nirvananuts.in",
    siteName: "Nirvana Nuts",
    images: [
      {
        url: "https://www.nirvananuts.in/hero-page-banner.png",
        width: 1200,
        height: 630,
        alt: "Nirvana Nuts — Premium Roasted Makhana & Bulk Whey Protein",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Buy Premium Makhana & Whey Protein Online | Nirvana Nuts",
    description:
      "Shop slow-roasted makhana fox nuts and 20kg bulk whey protein ingredients across India from Nirvana Nuts.",
    images: ["https://www.nirvananuts.in/hero-page-banner.png"],
  },
};

export default function Home() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Nirvana Nuts",
    legalName: "NIRVANANUTS PRIVATE LIMITED",
    url: "https://www.nirvananuts.in",
    logo: "https://www.nirvananuts.in/nirvana-logo.avif",
    email: "info@nirvananuts.in",
    telephone: "+91-7782069184",
    sameAs: ["https://www.instagram.com/nirvana.nuts/"],
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Vill- Semra Hat, Thana-Turkuliya, Semra, Banjaria",
      addressLocality: "East Champaran",
      addressRegion: "Bihar",
      postalCode: "845435",
      addressCountry: "IN",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd),
        }}
      />
      <Hero />
    </>
  );
}
