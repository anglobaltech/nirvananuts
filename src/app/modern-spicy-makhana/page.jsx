export const metadata = {
  title: "Modern Spicy Makhana Online | Roasted Fox Nuts | Nirvana Nuts",
  description:
    "Buy Modern Spicy Makhana online in India. Slow-roasted, crispy fox nuts infused with bold natural Indian spices for healthy everyday snacking.",
  keywords: [
    "modern spicy makhana",
    "buy spicy makhana online India",
    "flavored fox nuts India",
    "gourmet roasted makhana",
    "healthy snacks India",
    "makhana price India",
  ],
  alternates: {
    canonical: "https://www.nirvananuts.in/modern-spicy-makhana",
  },
  openGraph: {
    title: "Modern Spicy Makhana Online – Roasted Gourmet Healthy Snacks | Nirvana Nuts",
    description:
      "Discover slow-roasted crisp lotus seeds infused with bold natural Indian spices. Order your high-protein snack pack from Nirvana Nuts today.",
    url: "https://www.nirvananuts.in/modern-spicy-makhana",
    siteName: "Nirvana Nuts",
    images: [
      {
        url: "https://www.nirvananuts.in/makhana-product-image/Modern%20Spicy%20Makhana%201st%20image.png",
        width: 1200,
        height: 1200,
        alt: "Nirvana Nuts Modern Spicy Makhana Pack",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Modern Spicy Makhana – Gourmet Roasted Snacks | Nirvana Nuts",
    description:
      "Slow-roasted crispy fox nuts tossed in bold Indian spices. Order your clean superfood snack online.",
    images: [
      "https://www.nirvananuts.in/makhana-product-image/Modern%20Spicy%20Makhana%201st%20image.png",
    ],
  },
};

import ModernSpicyMakhanaClient from "./ModernSpicyMakhanaClient";

export default function Page() {
  return <ModernSpicyMakhanaClient />;
}
