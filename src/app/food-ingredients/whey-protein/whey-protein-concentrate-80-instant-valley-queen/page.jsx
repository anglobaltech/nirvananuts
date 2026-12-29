import IngredientDetailClient from "../../IngredientDetailClient";

export const metadata = {
  title: "Whey Protein Concentrate 80 (Valley Queen) | Nirvana Nuts",
  description:
    "Imported USA Whey Protein Concentrate 80% Instantized by Valley Queen Creamery in Milbank, SD. Consistent >= 80% protein in 20 kg bulk bags across India.",
  alternates: {
    canonical:
      "https://www.nirvananuts.in/food-ingredients/whey-protein/whey-protein-concentrate-80-instant-valley-queen",
  },
  openGraph: {
    title: "Whey Protein Concentrate 80 Instant (Valley Queen) | Nirvana Nuts",
    description:
      "Imported USA WPC 80% Instantized by Valley Queen Creamery in 20 kg bulk bags across India.",
    url: "https://www.nirvananuts.in/food-ingredients/whey-protein/whey-protein-concentrate-80-instant-valley-queen",
    siteName: "Nirvana Nuts",
    images: [{ url: "https://www.nirvananuts.in/valley-queen-protein.jpeg", alt: "Valley Queen WPC 80 Instantized 20kg Bag" }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Whey Protein Concentrate 80 (Valley Queen) | Nirvana Nuts",
    description: "USA-origin WPC 80% Instantized by Valley Queen in 20 kg commercial bags.",
    images: ["https://www.nirvananuts.in/valley-queen-protein.jpeg"],
  },
};

export default function WheyProteinValleyQueenPage() {
  return <IngredientDetailClient ingredientKey="valley-queen-wpc-80" />;
}
