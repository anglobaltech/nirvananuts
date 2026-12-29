export default function sitemap() {
  const baseUrl = "https://www.nirvananuts.in";
  const lastModified = new Date();

  const foodIngredientRoutes = [
    "/food-ingredients/whey-protein/whey-protein-concentrate-80-instant-entc",
    "/food-ingredients/whey-protein/whey-protein-concentrate-80-instant-valley-queen",
    "/food-ingredients/whey-protein/sunpro-instant-protein-concentrate-instant-wpc-80",
    "/food-ingredients/lactose/lactose(k-lac)",
    "/food-ingredients/lactose/mullins-whey-lactose-200-mesh",
    "/food-ingredients/micellar-casein-85",
    "/food-ingredients/pea-protein-80",
    "/food-ingredients/isolated-soy-protein",
    "/food-ingredients/vital-wheat-gluten",
    "/food-ingredients/creatine-monohydrate",
    "/food-ingredients/l-glutamine",
    "/food-ingredients/l-carnitine-base",
    "/food-ingredients/potassium-sorbate",
  ];

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/plain-makhana`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/modern-spicy-makhana`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/sweet-makhana`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/fusion-makhana`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/food-ingredients`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    ...foodIngredientRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    })),
    {
      url: `${baseUrl}/about-us`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact-us`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/TermsAndConditions`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];
}
