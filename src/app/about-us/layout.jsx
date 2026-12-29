// app/about-us/layout.jsx

export const metadata = {
  // Primary SEO title for brand authority
  title: "About Nirvana Nuts | Our Heritage, Vision & Leadership Team",
  
  // Concise meta description highlighting farm sourcing and B2B bulk supply
  description: "Discover the journey of Nirvana Nuts. From sourcing premium farm fox nuts (Makhana) in Mithila to supplying high-grade 20kg bulk whey protein globally.",
  
  // Search engine keywords
  keywords: [
    "About Nirvana Nuts",
    "Makhana production heritage",
    "Premium quality fox nuts manufacturer",
    "Bulk whey protein supplier India",
    "Nirvana Nuts founder leadership",
    "Healthy snacks processing factory"
  ],

  // OpenGraph social sharing metadata
  openGraph: {
    title: "Our Story & Global Standards | Nirvana Nuts",
    description: "Committed to purity, performance, and international safety standards in healthy snacking and fitness nutrition.",
    type: "website",
    url: "https://www.nirvananuts.in/about-us",
    siteName: "Nirvana Nuts",
    locale: "en_IN",
    images: [
      {
        url: "https://www.nirvananuts.in/about-video-poster.jpg",
        width: 1200,
        height: 675,
        alt: "Nirvana Nuts Heritage — Mithila Fox Nuts & Bulk Protein",
      },
    ],
  },
  alternates: {
    canonical: "https://www.nirvananuts.in/about-us",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Nirvana Nuts | Our Heritage, Vision & Leadership Team",
    description: "Discover the journey of Nirvana Nuts. From sourcing premium farm fox nuts (Makhana) to supplying bulk whey protein.",
    images: ["https://www.nirvananuts.in/about-video-poster.jpg"],
  }
};

export default function AboutLayout({ children }) {
  return (
    <>
      {children}
    </>
  );
}