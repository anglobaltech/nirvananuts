export const metadata = {
  title: "Plain Classic Makhana Online | Roasted Fox Nuts | Nirvana Nuts",
  description:
    "Buy Plain Classic Makhana online in India at best price. Fresh, slow-roasted crunchy fox nuts ideal for everyday healthy snacking, fasting, and bulk orders.",
  keywords: [
    "plain makhana",
    "plain classic makhana",
    "buy makhana online India",
    "fox nuts",
    "healthy snacks India",
    "makhana price India",
  ],
  alternates: {
    canonical: "https://www.nirvananuts.in/plain-makhana",
  },
  openGraph: {
    title: "Plain Classic Makhana Online – Slow-Roasted Fox Nuts | Nirvana Nuts",
    description:
      "Fresh, oil-free slow-roasted Plain Classic Makhana for guilt-free crunch, fasting, and everyday protein-rich snacking.",
    url: "https://www.nirvananuts.in/plain-makhana",
    siteName: "Nirvana Nuts",
    images: [
      {
        url: "https://www.nirvananuts.in/makhana-product-image/plain%20classic%20makhana%201st%20image.webp",
        width: 1200,
        height: 1200,
        alt: "Nirvana Nuts Plain Classic Makhana Pack",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Plain Classic Makhana Online | Nirvana Nuts",
    description:
      "Slow-roasted crunchy Plain Classic fox nuts for fasting and everyday healthy snacking.",
    images: [
      "https://www.nirvananuts.in/makhana-product-image/plain%20classic%20makhana%201st%20image.webp",
    ],
  },
};

import PlainMakhanaClient from "./PlainMakhanaClient";

export default function Page() {
  return <PlainMakhanaClient />;
}