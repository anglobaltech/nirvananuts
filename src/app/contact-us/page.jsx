// src/app/contact-us/page.jsx
import ContactClient from "./ContactClient";

export const metadata = {
  title: "Contact Nirvana Nuts | Makhana & Bulk Wholesale",
  description:
    "Connect with Nirvana Nuts for product inquiries, wholesale orders, or corporate distribution. We offer premium roasted makhana and bulk fitness ingredients.",
  alternates: {
    canonical: "https://www.nirvananuts.in/contact-us",
  },
  openGraph: {
    title: "Contact Nirvana Nuts | Makhana & Bulk Wholesale",
    description: "Get in touch for bulk orders, retail support, and wholesale enquiries.",
    url: "https://www.nirvananuts.in/contact-us",
    siteName: "Nirvana Nuts",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.nirvananuts.in/contact-hero-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Contact Nirvana Nuts Support & Bulk Wholesale Desk",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Nirvana Nuts | Makhana & Bulk Wholesale",
    description: "Get in touch for bulk orders, retail support, and wholesale enquiries.",
    images: ["https://www.nirvananuts.in/contact-hero-banner.jpg"],
  },
};

export default function Page() {
  // JSON-LD Structured Data Schema for SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Nirvana Nuts Contact Us Page",
    "description": "Corporate contact gateway for wholesale and customer support.",
    "url": "https://www.nirvananuts.in/contact-us"
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ContactClient />
    </>
  );
}