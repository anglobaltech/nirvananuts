import IngredientDetailClient from "../IngredientDetailClient";

export const metadata = {
  title: "Whey Protein Concentrate 80 Instant (ENTC) | Nirvana Nuts",
  description:
    "Imported Polish Whey Protein Concentrate 80% Instant by ENTC Dairy Solutions. 99.90% solubility, >= 80.18% protein (dry basis), 20 kg bulk bags across India.",
  alternates: {
    canonical:
      "https://www.nirvananuts.in/food-ingredients/whey-protein/whey-protein-concentrate-80-instant-entc",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function WheyProteinENTCAliasPage() {
  return <IngredientDetailClient ingredientKey="entc-wpc-80" />;
}
