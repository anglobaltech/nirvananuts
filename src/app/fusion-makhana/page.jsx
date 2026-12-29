export const metadata = {
  title: "Fusion Spicy Makhana Online | Roasted Fox Nuts | Nirvana Nuts",
  description:
    "Order Fusion Spicy Makhana online from Nirvana Nuts. Crispy oil-free slow-roasted lotus seeds coated in smoky gourmet spices and bold herbs.",
  keywords: [
    "Fusion Spicy Makhana",
    "buy fusion makhana online India",
    "gourmet spiced fox nuts",
    "healthy spicy snacks online",
    "Nirvana Nuts fusion makhana",
    "makhana price India",
  ],
  alternates: {
    canonical: "https://www.nirvananuts.in/fusion-makhana",
  },
  openGraph: {
    title: "Fusion Spicy Makhana Online – Roasted Gourmet Snacks | Nirvana Nuts",
    description:
      "Crispy slow-roasted fox nuts tossed in bold fusion Indian & global spice blends. Order healthy snack packs online from Nirvana Nuts.",
    url: "https://www.nirvananuts.in/fusion-makhana",
    siteName: "Nirvana Nuts",
    images: [
      {
        url: "https://www.nirvananuts.in/makhana-product-image/Fusion%20Spicy%20makhana%201st%20image.webp",
        width: 1200,
        height: 1200,
        alt: "Nirvana Nuts Fusion Spicy Makhana Pack",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fusion Spicy Makhana – Bold Roasted Snacks | Nirvana Nuts",
    description:
      "Slow-roasted crunchy lotus seeds coated in smoky gourmet spice blends. Order healthy snacks online today.",
    images: [
      "https://www.nirvananuts.in/makhana-product-image/Fusion%20Spicy%20makhana%201st%20image.webp",
    ],
  },
};

import FusionSpicyMakhanaClient from "./FusionSpicyMakhanaClient";

export default function Page() {
  return <FusionSpicyMakhanaClient />;
}
