import IngredientDetailClient from "../../IngredientDetailClient";

export const metadata = {
  title: "Sunpro Instant Protein Concentrate WPC 80 | Nirvana Nuts",
  description:
    "Pasture-fed Australian Whey Protein Concentrate 80% Instantized by Saputo Dairy Australia. Rapid dispersion technology in 20 kg bulk bags across India.",
  alternates: {
    canonical:
      "https://www.nirvananuts.in/food-ingredients/whey-protein/sunpro-instant-protein-concentrate-instant-wpc-80",
  },
  openGraph: {
    title: "Sunpro Instant Protein Concentrate WPC 80 (Australia) | Nirvana Nuts",
    description:
      "Pasture-fed Australian Whey Protein Concentrate 80% Instantized in 20 kg bulk bags across India.",
    url: "https://www.nirvananuts.in/food-ingredients/whey-protein/sunpro-instant-protein-concentrate-instant-wpc-80",
    siteName: "Nirvana Nuts",
    images: [{ url: "https://www.nirvananuts.in/sunpro-whey-protein-concentrate-wpc-80%20(1).webp", alt: "Sunpro Instant WPC 80 Bulk Bag" }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sunpro Instant Protein Concentrate WPC 80 | Nirvana Nuts",
    description: "Australian WPC 80% Instantized by Saputo Dairy Australia in 20 kg bulk bags.",
    images: ["https://www.nirvananuts.in/sunpro-whey-protein-concentrate-wpc-80%20(1).webp"],
  },
};

export default function WheyProteinSunproPage() {
  return <IngredientDetailClient ingredientKey="sunpro-wpc-80" />;
}
