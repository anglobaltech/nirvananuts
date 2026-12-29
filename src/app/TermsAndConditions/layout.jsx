export const metadata = {
  title: "Terms & Conditions | Nirvana Nuts",
  description:
    "Read Nirvana Nuts Terms & Conditions covering online orders, payments, shipping, refunds, allergen notices, and customer support across India.",
  alternates: {
    canonical: "https://www.nirvananuts.in/TermsAndConditions",
  },
  openGraph: {
    title: "Terms & Conditions | Nirvana Nuts",
    description:
      "Official Terms & Conditions for Nirvana Nuts retail and bulk orders.",
    url: "https://www.nirvananuts.in/TermsAndConditions",
    siteName: "Nirvana Nuts",
    images: [
      {
        url: "https://www.nirvananuts.in/hero-page-banner.png",
        width: 1200,
        height: 630,
        alt: "Nirvana Nuts Terms & Conditions",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms & Conditions | Nirvana Nuts",
    description:
      "Official Terms & Conditions for Nirvana Nuts retail and bulk orders.",
    images: ["https://www.nirvananuts.in/hero-page-banner.png"],
  },
};

export default function TermsLayout({ children }) {
  return <>{children}</>;
}
