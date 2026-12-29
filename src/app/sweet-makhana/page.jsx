export const metadata = {
  title: "Sweet Gourmet Makhana Online | Caramel Fox Nuts | Nirvana Nuts",
  description:
    "Order Sweet Gourmet Makhana online from Nirvana Nuts. Slow-roasted, crisp lotus seeds coated in wholesome caramelized jaggery & warm natural sweetness.",
  keywords: [
    "Sweet Gourmet Makhana",
    "buy sweet makhana online India",
    "caramel roasted fox nuts",
    "healthy sweet snacks online",
    "Nirvana Nuts sweet makhana",
    "jaggery makhana price India",
  ],
  alternates: {
    canonical: "https://www.nirvananuts.in/sweet-makhana",
  },
  openGraph: {
    title: "Sweet Gourmet Makhana Online – Roasted Dessert Snacks | Nirvana Nuts",
    description:
      "Slow-roasted crisp lotus seeds glazed in natural caramelized jaggery warmth. Order wholesome guilt-free Sweet Gourmet Makhana from Nirvana Nuts.",
    url: "https://www.nirvananuts.in/sweet-makhana",
    siteName: "Nirvana Nuts",
    images: [
      {
        url: "https://www.nirvananuts.in/makhana-product-image/Sweet%20Makhana%201st%20image.webp",
        width: 1200,
        height: 1200,
        alt: "Nirvana Nuts Sweet Gourmet Makhana Pack",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sweet Gourmet Makhana – Wholesome Roasted Crunch | Nirvana Nuts",
    description:
      "Crisp roasted fox nuts lightly glazed in natural caramel & jaggery goodness. Order healthy dessert snack packs online.",
    images: [
      "https://www.nirvananuts.in/makhana-product-image/Sweet%20Makhana%201st%20image.webp",
    ],
  },
};

import SweetMakhanaClient from "./SweetMakhanaClient";

export default function Page() {
  return <SweetMakhanaClient />;
}
