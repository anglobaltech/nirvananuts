export const metadata = {
  title: "Pea Protein 80% | Plant-Based Protein | Nirvana Nuts",
  description: "Hypoallergenic Pea Protein Isolate (80%) for vegan protein powders, meat alternatives, and beverages. Dairy-free & soy-free bulk supply across India.",
  keywords: "Pea Protein, Pea Protein 80%, Plant-Based Protein, Vegan Protein, Hypoallergenic Protein, Food Grade Pea Protein, Sports Nutrition",
  alternates: {
    canonical: "https://www.nirvananuts.in/food-ingredients/pea-protein-80",
  },
  openGraph: {
    title: "Pea Protein 80% | Bulk Vegan Protein | Nirvana Nuts",
    description: "Non-GMO 80% Pea Protein powder in 20 kg commercial bags across India.",
    url: "https://www.nirvananuts.in/food-ingredients/pea-protein-80",
    siteName: "Nirvana Nuts",
    images: [{ url: "https://www.nirvananuts.in/pea-protein-80.webp", alt: "Pea Protein 80% Bulk Bag" }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pea Protein 80% | Nirvana Nuts",
    description: "Plant-based 80% Pea Protein bulk supply for shakes, bars & food formulations.",
    images: ["https://www.nirvananuts.in/pea-protein-80.webp"],
  },
};

export default function PeaProteinLayout({ children }) {
  return <>{children}</>;
}
