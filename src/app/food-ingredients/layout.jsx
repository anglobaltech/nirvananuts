// app/food-ingredients/layout.jsx

export const metadata = {
  // Primary SEO title
  title: "Bulk Food Ingredients & Makhana Supplier | Nirvana Nuts",
  
  // Concise meta description for wholesale food ingredients
  description: "Buy industrial food ingredients, wholesale roasted fox nuts (Makhana), and 20kg bulk dairy & plant proteins across India from Nirvana Nuts.",
  
  // Search engine keywords
  keywords: [
    "Food ingredients supplier India",
    "Bulk Makhana wholesale",
    "Premium fox nuts distributor",
    "Nirvana Nuts food ingredients",
    "Industrial healthy snacks bulk"
  ],

  // OpenGraph social sharing metadata
  openGraph: {
    title: "Bulk Food Ingredients & Makhana Catalogue | Nirvana Nuts",
    description: "Sourcing and supplying food-grade dairy proteins, amino acids, lactose, and bulk Makhana across India.",
    type: "website",
    url: "https://www.nirvananuts.in/food-ingredients",
    siteName: "Nirvana Nuts",
    locale: "en_IN",
    images: [
      {
        url: "https://www.nirvananuts.in/food-ingrident-image.webp",
        width: 1200,
        height: 675,
        alt: "Nirvana Nuts Bulk Food Ingredients & Dairy Proteins Catalogue",
      },
    ],
  },
  alternates: {
    canonical: "https://www.nirvananuts.in/food-ingredients",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bulk Food Ingredients & Makhana Supplier | Nirvana Nuts",
    description: "Buy industrial food ingredients, wholesale roasted fox nuts, and 20kg bulk proteins.",
    images: ["https://www.nirvananuts.in/food-ingrident-image.webp"],
  }
};

export default function FoodIngredientLayout({ children }) {
  return (
    <>
      {children}
    </>
  );
}