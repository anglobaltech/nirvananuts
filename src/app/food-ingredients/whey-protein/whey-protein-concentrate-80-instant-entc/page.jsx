import IngredientDetailClient from "../../IngredientDetailClient";

export const metadata = {
  title: "Whey Protein Concentrate 80 Instant (ENTC) | Nirvana Nuts",
  description:
    "Imported Polish Whey Protein Concentrate 80% Instant by ENTC Dairy Solutions. 99.90% solubility, >= 80.18% protein (dry basis), 20 kg bulk bags across India.",
  alternates: {
    canonical:
      "https://www.nirvananuts.in/food-ingredients/whey-protein/whey-protein-concentrate-80-instant-entc",
  },
  openGraph: {
    title: "Whey Protein Concentrate 80 Instant (ENTC) | Nirvana Nuts",
    description:
      "Imported Polish Whey Protein Concentrate 80% Instant in 20 kg commercial bags across India.",
    url: "https://www.nirvananuts.in/food-ingredients/whey-protein/whey-protein-concentrate-80-instant-entc",
    siteName: "Nirvana Nuts",
    images: [{ url: "https://www.nirvananuts.in/entc-protein.jpeg", alt: "ENTC Whey Protein Concentrate 80 Instant" }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Whey Protein Concentrate 80 Instant (ENTC) | Nirvana Nuts",
    description: "Imported Polish WPC 80% Instant by ENTC Dairy Solutions in 20 kg bulk bags.",
    images: ["https://www.nirvananuts.in/entc-protein.jpeg"],
  },
};

export default function WheyProteinENTCPage() {
  return <IngredientDetailClient ingredientKey="entc-wpc-80" />;
}
