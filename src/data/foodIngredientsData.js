export const INGREDIENT_CATEGORIES = [
  { id: "all", label: "All Ingredients" },
  { id: "dairy-proteins", label: "Dairy & Whey" },
  { id: "plant-proteins", label: "Plant Proteins" },
  { id: "lactose", label: "Lactose" },
  { id: "amino-sports", label: "Amino Acids & Sports" },
  { id: "specialty", label: "Preservatives & Natural" },
];

export const CATALOG_INGREDIENTS = [
  {
    key: "makhana-bulk",
    filterGroup: "specialty",
    category: "Natural Food Ingredient",
    eyebrow: "Sourced From India",
    title: "Bulk Makhana (Fox Nuts)",
    subtitle: "Natural. Nutritious. Clean-Label Versatile Base.",
    make: "Nirvana Nuts Sourcing",
    origin: "India",
    desc: "Sustainably sourced Indian makhana (fox nuts) available in whole, roasted, or processed bulk formats for snack brands, breakfast cereals, and health-focused formulations.",
    image: "/modern savory flavors makhana.avif",
    path: "/plain-makhana",
    keyMetric: { label: "Form", value: "Whole / Roasted" },
    trade: {
      packaging: "Bulk Bags",
      minOrder: "Contact Us",
      market: "Pan-India Supply",
      shelfLabel: "Storage",
      shelfLife: "Cool & Dry Place",
    },
    highlights: [
      "Natural Plant-Based Ingredient",
      "Low Fat & Light Texture",
      "Naturally Gluten-Free",
      "Whole, Roasted or Powder Forms",
      "Clean-Label Snack Base",
      "Sourced From India",
    ],
    certs: ["100% Natural", "Clean Label", "Food Grade"],
    overview: [],
    benefits: [],
    analysisTitle: "",
    analysisSpecs: [],
    generalSpecs: [],
    faqs: [],
  },
  {
    key: "entc-wpc-80",
    filterGroup: "dairy-proteins",
    category: "Dairy Protein",
    eyebrow: "Imported Dairy Protein",
    title: "Whey Protein Concentrate 80 Instant (ENTC)",
    subtitle: "High Purity. Consistent Performance.",
    make: "ENTC Dairy Solutions",
    origin: "Poland",
    desc: "Instantized Whey Protein Concentrate 80% imported from Poland, membrane-filtered for clean dairy flavor and 99.90% solubility across protein supplements, bakery blends, and nutritional formulations.",
    overview: [
      "Whey Protein Concentrate 80% (ENTC) is produced by removing non-protein components from pasteurized whey using ultrafiltration and diafiltration to concentrate protein while retaining native amino acid balance.",
      "Instantized for fast cold-liquid dispersion and consistent dry-mix blending, it serves sports nutrition, functional beverage, dairy, and bakery manufacturers across India.",
    ],
    image: "/entc-protein.jpeg",
    path: "/food-ingredients/whey-protein/whey-protein-concentrate-80-instant-entc",
    keyMetric: { label: "Protein (Dry)", value: "≥ 80.18%" },
    trade: {
      packaging: "20 Kg Bag",
      minOrder: "100 Kg",
      market: "Pan-India Supply",
      shelfLabel: "Shelf Life",
      shelfLife: "18–24 Months",
    },
    highlights: [
      "Protein ≥ 80.18% (Dry Matter)",
      "99.90% Cold-Water Solubility",
      "Fat Content Approx. 7.38%",
      "Instantized Free-Flowing Powder",
      "Low Microbial Specification",
      "Imported From Poland",
    ],
    applications: [
      "Protein Supplements & Sports Nutrition",
      "Bakery Products & Dairy Blends",
      "Nutritional Drink Formulations",
    ],
    certs: ["Food Grade", "Imported", "High Protein"],
    manufacturing: {
      eyebrow: "Origin & Supply",
      title: "European Membrane-Filtered Whey",
      paragraphs: [
        "Processed from pasteurized sweet dairy whey through ultrafiltration and low-heat spray drying, then instantized for smooth wetting.",
        "Supplied by Nirvana Nuts in factory-sealed 20 kg multi-wall bags for commercial B2B buyers across India.",
      ],
    },
    benefits: [
      {
        icon: "dumbbell",
        title: "Essential Amino Acid Source",
        desc: "Supplies essential amino acids including naturally occurring BCAAs such as leucine for nutritional and sports formulations.",
      },
      {
        icon: "factory",
        title: "Instantized Dispersion",
        desc: "Agglomerated to mix smoothly in liquids without heavy clumping during commercial or consumer preparation.",
      },
      {
        icon: "heart",
        title: "Fast-Digesting Dairy Protein",
        desc: "High digestibility makes it suitable for post-workout shakes, nutritional beverages, and protein-enriched foods.",
      },
      {
        icon: "shield",
        title: "Retained Native Fractions",
        desc: "Controlled processing temperatures help preserve native whey protein structure and clean dairy nutrition.",
      },
      {
        icon: "check",
        title: "Clean Neutral Flavor",
        desc: "Mild dairy taste pairs effortlessly with cocoa, vanilla, coffee, or savory seasoning premixes.",
      },
      {
        icon: "beaker",
        title: "Formulation Versatility",
        desc: "Performs reliably across dry powder tubs, ready-to-mix shakes, high-protein bars, and bakery recipes.",
      },
    ],
    analysisTitle: "Nutritional Profile (Typical Analysis)",
    analysisSpecs: [
      { label: "Protein (Dry Matter)", value: "80.18%" },
      { label: "Protein (As Is)", value: "76.32%" },
      { label: "Fat", value: "7.38%" },
      { label: "Lactose", value: "8.15%" },
      { label: "Moisture", value: "4.81%" },
      { label: "Ash", value: "3.34%" },
    ],
    generalSpecs: [
      { label: "Appearance", value: "Free-flowing powder" },
      { label: "Color", value: "Creamy white to light yellow" },
      { label: "Solubility / Scorched", value: "99.90% • Disc A" },
      { label: "Flavor / Odor", value: "Clean, neutral dairy" },
      { label: "Origin", value: "Poland" },
      { label: "Packaging", value: "20 kg multi-wall bags" },
      { label: "Shelf Life", value: "18–24 months" },
    ],
    faqs: [
      {
        question: "Is ENTC WPC 80 Instant suitable for clear beverages?",
        answer:
          "No — while it offers 99.90% solubility, WPC 80 produces an opaque creamy finish suited for shakes, dairy blends, and bakery mixes rather than clear isolate drinks.",
      },
      {
        question: "Does this protein contain added sugar or flavors?",
        answer:
          "No, it is an unflavored raw bulk whey protein ingredient without added sugars, sweeteners, or artificial flavorings.",
      },
      {
        question: "What makes this ingredient 'Instant'?",
        answer:
          "Agglomeration using trace lecithin allows the powder to wet and disperse rapidly in cold water or milk.",
      },
      {
        question: "What is the shelf life and storage requirement?",
        answer:
          "Stored sealed in original 20 kg multi-wall bags in a cool, dry place, shelf life is 18 to 24 months from manufacture.",
      },
      {
        question: "Is it vegetarian friendly?",
        answer:
          "Yes — derived from cow's milk, it is vegetarian friendly (contains dairy allergen; not vegan).",
      },
    ],
  },
  {
    key: "valley-queen-wpc-80",
    filterGroup: "dairy-proteins",
    category: "Dairy Protein",
    eyebrow: "Imported USA Dairy",
    title: "Whey Protein Concentrate 80 Instant (Valley Queen)",
    subtitle: "Reliable Quality. Consistent Mixability.",
    make: "Valley Queen",
    origin: "USA",
    desc: "Instantized Whey Protein Concentrate 80% imported from the USA (Valley Queen), offering ≥ 80% protein, ≤ 6.5% moisture, clean batch consistency, and smooth solubility.",
    overview: [
      "Valley Queen Whey Protein Concentrate 80% is produced in the USA from fresh sweet dairy whey and refined through ultrafiltration to deliver consistent protein density and neutral dairy taste.",
      "Designed for sports nutrition blenders, bakery formulators, and beverage manufacturers requiring dependable dry-mix uniformity and smooth liquid reconstitution.",
    ],
    image: "/valley-queen-protein.jpeg",
    path: "/food-ingredients/whey-protein/whey-protein-concentrate-80-instant-valley-queen",
    keyMetric: { label: "Protein", value: "≥ 80.0%" },
    trade: {
      packaging: "20 Kg Bag",
      minOrder: "100 Kg",
      market: "Pan-India Supply",
      shelfLabel: "Shelf Life",
      shelfLife: "18–24 Months",
    },
    highlights: [
      "Protein ≥ 80% (Dry Basis)",
      "Moisture ≤ 6.5% Spec",
      "Fat ≤ 8.0% Rich Body",
      "Scorched Particles Disc A / B",
      "Instantized Rapid Mixing",
      "Imported From USA",
    ],
    applications: [
      "Sports Nutrition & Protein Blends",
      "Protein Beverages & Dairy Mixes",
      "Bakery & Confectionery Fortification",
    ],
    certs: ["Imported", "USA Origin", "Food Grade"],
    manufacturing: {
      eyebrow: "Origin & Supply",
      title: "US Dairy Ultrafiltration Grade",
      paragraphs: [
        "Processed in the United States from pasteurized sweet cheese whey using controlled membrane filtration and gentle spray drying.",
        "Supplied by Nirvana Nuts in factory-sealed 20 kg bags with pan-India commercial fulfillment.",
      ],
    },
    benefits: [
      {
        icon: "dumbbell",
        title: "Essential Amino Acid Matrix",
        desc: "Natural source of essential amino acids and BCAAs suited for high-protein nutrition powders.",
      },
      {
        icon: "factory",
        title: "Consistent Lot Uniformity",
        desc: "Controlled processing ensures reliable particle flow, color, and solubility across batches.",
      },
      {
        icon: "heart",
        title: "Clean Neutral Taste",
        desc: "Mild sweet-dairy profile pairs easily with standard flavor systems without bitterness.",
      },
      {
        icon: "shield",
        title: "Controlled Moisture (≤ 6.5%)",
        desc: "Low moisture and clean microbial specs support stable shelf storage and blending.",
      },
      {
        icon: "check",
        title: "Instantized Solubility",
        desc: "Agglomeration promotes even wetting and reduces clumping in cold shaker preparation.",
      },
      {
        icon: "beaker",
        title: "Multi-Sector Applications",
        desc: "Ideal for protein tubs, meal premixes, baked goods, and functional dairy products.",
      },
    ],
    analysisTitle: "Nutritional Profile (Typical Spec)",
    analysisSpecs: [
      { label: "Protein Content", value: "≥ 80.0%" },
      { label: "Fat", value: "≤ 8.0%" },
      { label: "Moisture", value: "≤ 6.5%" },
      { label: "Scorched Particles", value: "Disc A / B" },
    ],
    generalSpecs: [
      { label: "Appearance", value: "Free-flowing powder" },
      { label: "Color", value: "Creamy white to light yellow" },
      { label: "Flavor / Odor", value: "Clean, neutral dairy" },
      { label: "Brand / Make", value: "Valley Queen" },
      { label: "Origin", value: "USA" },
      { label: "Packaging", value: "20 kg multi-wall bags" },
      { label: "Shelf Life", value: "18–24 months" },
    ],
    faqs: [
      {
        question: "What is the origin of Valley Queen WPC 80 Instant?",
        answer:
          "It is imported from the United States and supplied in factory-sealed 20 kg bulk bags.",
      },
      {
        question: "Does this protein contain added sugar or flavorings?",
        answer:
          "No, it is an unflavored raw WPC 80 ingredient with no added sugars, sweeteners, or colors.",
      },
      {
        question: "What makes Valley Queen WPC 80 mix cleanly?",
        answer:
          "Instantized agglomeration supports quick wetting and smooth dispersion in cold water or milk.",
      },
      {
        question: "How should 20 kg bulk bags be stored?",
        answer:
          "Keep sealed bags stored off the floor in a cool, dry facility for 18 to 24 months shelf life.",
      },
      {
        question: "Is it vegetarian friendly?",
        answer:
          "Yes, it is derived from milk and is vegetarian friendly (contains dairy allergen).",
      },
    ],
  },
  {
    key: "sunpro-wpc-80",
    filterGroup: "dairy-proteins",
    category: "Dairy Protein",
    eyebrow: "Imported Australian Dairy",
    title: "Sunpro Instant Protein Concentrate (WPC 80)",
    subtitle: "Australian Whey. Smooth Dispersion.",
    make: "Saputo Dairy Australia Pty Ltd",
    origin: "Australia",
    desc: "Instantized Whey Protein Concentrate 80% imported from Australia (Saputo Dairy Australia Pty Ltd), formulated via low-temperature ultrafiltration with ≥ 80.0% dry-basis protein and rapid dispersion.",
    overview: [
      "Sunpro Instant Whey Protein Concentrate WPC 80 is produced in Australia from sweet dairy whey sourced from pasture-fed dairy farms via controlled low-temperature ultrafiltration.",
      "With ≥ 80.0% protein (dry basis), controlled moisture (≤ 6.0%), and low ash (≤ 4.5%), it delivers reliable solubility and neutral dairy flavor for shakes, mass gainers, and protein bars.",
    ],
    image: "/sunpro-whey-protein-concentrate-wpc-80 (1).webp",
    path: "/food-ingredients/whey-protein/sunpro-instant-protein-concentrate-instant-wpc-80",
    keyMetric: { label: "Protein (DB)", value: "≥ 80.0%" },
    trade: {
      packaging: "20 Kg Bag",
      minOrder: "100 Kg",
      market: "Pan-India Supply",
      shelfLabel: "Shelf Life",
      shelfLife: "18–24 Months",
    },
    highlights: [
      "Protein (Dry Basis) ≥ 80.0%",
      "Pasture-Fed Australian Dairy",
      "Fast Liquid Dispersion",
      "Natural BCAA Content",
      "Moisture ≤ 6.0% & Ash ≤ 4.5%",
      "Imported From Australia",
    ],
    applications: [
      "Sports Protein & Mass Gainers",
      "Ready-to-Mix Drinks & Smoothies",
      "High-Protein Bakery & Bar Blends",
    ],
    certs: ["Food Grade", "Imported", "Pasture-Fed"],
    manufacturing: {
      eyebrow: "Origin & Supply",
      title: "Australian Ultrafiltered Whey Protein",
      paragraphs: [
        "Manufactured in Australia using gentle membrane filtration and low-temperature drying to maintain native whey characteristics.",
        "Available through Nirvana Nuts in sealed 20 kg kraft bags for commercial nutrition and food manufacturers.",
      ],
    },
    benefits: [
      {
        icon: "dumbbell",
        title: "Natural BCAA Profile",
        desc: "Rich natural source of branched-chain amino acids and essential proteins for active nutrition lines.",
      },
      {
        icon: "droplet",
        title: "Fast Dispersion & Mixing",
        desc: "Instantized particle structure wets cleanly in cold liquids to minimize shaker lumping.",
      },
      {
        icon: "shield",
        title: "Pasture-Fed Origin",
        desc: "Sourced from Australian pasture-fed dairy supply with steady compositional consistency.",
      },
      {
        icon: "factory",
        title: "Commercial Process Reliability",
        desc: "Uniform granulation supports automated dry blending, scooping, and bar dough hydration.",
      },
      {
        icon: "check",
        title: "High Biological Value",
        desc: "Gentle filtration keeps native whey proteins intact for rapid digestion and absorption.",
      },
      {
        icon: "beaker",
        title: "Low Ash & Clean Taste",
        desc: "Low ash specification (≤ 4.5%) yields a clean dairy base for delicately flavored powders.",
      },
    ],
    analysisTitle: "Nutritional Profile (Typical Spec)",
    analysisSpecs: [
      { label: "Protein (Dry Basis)", value: "≥ 80.0%" },
      { label: "Fat", value: "≤ 8.0%" },
      { label: "Moisture", value: "≤ 6.0%" },
      { label: "Ash", value: "≤ 4.5%" },
    ],
    generalSpecs: [
      { label: "Appearance", value: "Free-flowing powder" },
      { label: "Color", value: "Creamy white to light yellow" },
      { label: "Brand / Make", value: "Sunpro • Saputo Dairy Australia" },
      { label: "Origin", value: "Australia" },
      { label: "Packaging", value: "20 kg multi-wall bag" },
      { label: "Shelf Life", value: "18–24 months" },
    ],
    faqs: [
      {
        question: "What is the country of origin for Sunpro Instant WPC 80?",
        answer:
          "It is manufactured in Australia (Saputo Dairy Australia Pty Ltd) and supplied in original sealed 20 kg kraft bags.",
      },
      {
        question: "Does Sunpro WPC 80 contain added sweeteners or gums?",
        answer:
          "No, it is an unflavored raw WPC 80 ingredient ready for custom formulation.",
      },
      {
        question: "Is it suitable for protein powder tubs and mixes?",
        answer:
          "Yes — instantized solubility and clean taste make it well suited for retail protein mixes and functional foods.",
      },
      {
        question: "What is the shelf life when stored properly?",
        answer:
          "When stored sealed in a cool, dry location, shelf life is 18 to 24 months.",
      },
      {
        question: "Is it suitable for vegetarians?",
        answer:
          "Yes, it is milk-derived vegetarian protein (contains dairy allergen).",
      },
    ],
  },
  {
    key: "lactose-k-lac",
    filterGroup: "lactose",
    category: "Dairy Ingredient",
    eyebrow: "Imported Israel Dairy",
    title: "Lactose (K-LAC 2040) 200 Mesh",
    subtitle: "High Purity. Uniform Blending.",
    make: "Ba'emek Advanced Technologies Ltd.",
    origin: "Israel",
    desc: "Refined crystalline milk sugar imported from Israel offering ≥ 99.3% purity, fine 200-mesh granulation, and consistent 0.74 g/ml bulk density for food and pharma uses.",
    overview: [
      "K-LAC 2040 Lactose (200 Mesh) is a refined dairy carbohydrate produced from sweet whey through crystallization and multi-stage purification in Israel.",
      "With a uniform 200-mesh particle size and 0.74 g/ml bulk density, it provides clean flowability and smooth distribution across infant formulas, tableting, bakery mixes, and dairy standardization.",
    ],
    image: "/lactose.jpeg",
    path: "/food-ingredients/lactose/lactose(k-lac)",
    keyMetric: { label: "Lactose Purity", value: "≥ 99.3%" },
    trade: {
      packaging: "25 Kg Bag",
      minOrder: "100 Kg",
      market: "Pan-India Supply",
      shelfLabel: "Storage",
      shelfLife: "Cool & Dry",
    },
    highlights: [
      "Lactose Purity ≥ 99.3%",
      "Fine 200 Mesh Particle Size",
      "Bulk Density 0.74 g/ml",
      "Food & Pharmaceutical Grade",
      "Low Moisture Stability",
      "Imported From Israel",
    ],
    applications: [
      "Infant Formula & Nutritional Powders",
      "Pharmaceutical Tableting Excipient",
      "Bakery, Confectionery & Dairy Blends",
    ],
    certs: ["Food Grade", "Pharma Grade", "Imported"],
    benefits: [
      {
        icon: "shield",
        title: "High ≥ 99.3% Purity",
        desc: "Refined lactose purity tailored to demanding food, nutritional, and tableting tolerances.",
      },
      {
        icon: "droplet",
        title: "Fine 200 Mesh Uniformity",
        desc: "Even particle sizing ensures homogeneous dry blending without settling or segregation.",
      },
      {
        icon: "package",
        title: "Steady Bulk Density",
        desc: "Consistent 0.74 g/ml density aids smooth hopper feeding and precision batch dosing.",
      },
      {
        icon: "beaker",
        title: "Low Moisture Stability",
        desc: "Helps reduce caking during standard warehouse handling and dry-mix storage.",
      },
      {
        icon: "globe",
        title: "Multi-Sector Applications",
        desc: "Works reliably as a mild sweet carrier in flavor premixes, confectionery, and dairy mixes.",
      },
      {
        icon: "factory",
        title: "Food & Pharma Grade Spec",
        desc: "Clean chemical and pH profile (5.85 in 5% solution) aligned with industrial production needs.",
      },
    ],
    analysisTitle: "Physical & Chemical Properties",
    analysisSpecs: [
      { label: "Lactose Purity", value: "≥ 99.3%" },
      { label: "Particle Size", value: "200 Mesh" },
      { label: "Bulk Density", value: "0.74 g/ml" },
      { label: "pH (5% Solution)", value: "5.85" },
      { label: "Allergen Info", value: "Contains Milk" },
    ],
    generalSpecs: [
      { label: "Form", value: "Fine White Powder" },
      { label: "Brand / Make", value: "K-LAC • Ba'emek Advanced Technologies Ltd." },
      { label: "Origin", value: "Israel" },
      { label: "Standard Packaging", value: "25 kg Net Bag" },
      { label: "Grade", value: "Food / Pharma Grade" },
    ],
    faqs: [
      {
        question: "What is K-LAC 2040 Lactose primarily used for?",
        answer:
          "It is widely used in infant nutrition, pharmaceutical tablets, bakery products, confectionery, and dairy formulations.",
      },
      {
        question: "Why does '200 Mesh' matter in dry blending?",
        answer:
          "200-mesh milling produces a very fine, even particle size that mixes uniformly in dry powders and excipient blends.",
      },
      {
        question: "Where is K-LAC Lactose imported from?",
        answer:
          "It is manufactured in Israel and imported in original sealed 25 kg multi-wall bags.",
      },
      {
        question: "Is it suitable for both food and pharma applications?",
        answer:
          "Yes — ≥ 99.3% purity and free-flowing 200-mesh consistency support food-grade and pharmaceutical formulation needs.",
      },
      {
        question: "How is it packaged and stored?",
        answer:
          "Supplied in 25 kg bags; store unopened in a clean, cool, and dry warehouse.",
      },
    ],
  },
  {
    key: "mullins-lactose",
    filterGroup: "lactose",
    category: "Dairy Ingredient",
    eyebrow: "Imported USA Dairy",
    title: "Mullins Whey Lactose 200 Mesh",
    subtitle: "High Purity. Excellent Flowability.",
    make: "Mullins Whey Inc.",
    origin: "USA",
    desc: "Edible-grade crystalline alpha-lactose monohydrate imported from the USA, milled to 200 mesh for uniform dry blending, clean mild sweetness, and dependable bakery browning.",
    overview: [
      "Mullins Whey Lactose is produced from fresh sweet whey via controlled concentration, crystallization, separation, and drying in the United States.",
      "Milled finely to 200 mesh with moisture held at ≤ 5.0%, it flows cleanly across production lines while supporting uniform dry mixes and golden bakery crust browning.",
    ],
    image: "/mullins-whey-lactose.webp",
    path: "/food-ingredients/lactose/mullins-whey-lactose-200-mesh",
    keyMetric: { label: "Particle Size", value: "200 Mesh" },
    trade: {
      packaging: "25 Kg Bag",
      minOrder: "100 Kg",
      market: "Pan-India Supply",
      shelfLabel: "Storage",
      shelfLife: "Cool & Dry",
    },
    highlights: [
      "Lactose (Dry Basis) ≥ 99.0%",
      "200 Mesh Fine Powder",
      "Imported From USA",
      "Clean Hopper Flowability",
      "Enhances Bakery Browning",
      "Moisture ≤ 5.0% & Ash ≤ 0.3%",
    ],
    applications: [
      "Bakery, Biscuits & Confectionery",
      "Dairy Formulations & Mixes",
      "Seasoning & Dry Powder Blends",
    ],
    certs: ["Food Grade", "Imported", "USA Origin"],
    benefits: [
      {
        icon: "droplet",
        title: "Fine Dispersibility",
        desc: "200-mesh granulation blends evenly without gritty texture in dry powders and dairy fillings.",
      },
      {
        icon: "factory",
        title: "Natural Bakery Browning",
        desc: "Supports attractive golden crust coloration and balanced toast aroma in commercial baked goods.",
      },
      {
        icon: "shield",
        title: "Mild Flavor Profile",
        desc: "Provides light clean sweetness that supports seasonings and dairy flavors without overpowering them.",
      },
      {
        icon: "beaker",
        title: "Dairy Standardization",
        desc: "Helps standardize solids and mouthfeel cleanly in dairy and confectionery recipes.",
      },
      {
        icon: "package",
        title: "Consistent Bulk Density",
        desc: "Moisture controlled to ≤ 5.0% promotes reliable pouring and automated batching.",
      },
      {
        icon: "globe",
        title: "US Edible-Dairy Grade",
        desc: "Manufactured in the USA under strict food-grade processing specifications.",
      },
    ],
    analysisTitle: "Typical Analysis",
    analysisSpecs: [
      { label: "Lactose (Dry Basis)", value: "≥ 99.0%" },
      { label: "Particle Size", value: "200 Mesh" },
      { label: "Moisture", value: "≤ 5.0%" },
      { label: "Ash", value: "≤ 0.3%" },
      { label: "pH (10% Solution)", value: "4.5 – 7.5" },
    ],
    generalSpecs: [
      { label: "Form", value: "Fine Crystalline Powder" },
      { label: "Brand / Make", value: "Mullins Whey Inc." },
      { label: "Origin", value: "USA" },
      { label: "Standard Packaging", value: "25 kg Kraft Bag" },
      { label: "Grade", value: "Edible / Food Grade" },
    ],
    faqs: [
      {
        question: "What makes Mullins Whey Lactose 200 Mesh suitable for food manufacturing?",
        answer:
          "Fine 200-mesh milling delivers uniform mixing, smooth flowability, and clean mild sweetness across dry powder blends and dairy applications.",
      },
      {
        question: "Does it help improve crust browning in baked products?",
        answer:
          "Yes — lactose participates naturally in baking browning reactions for golden-brown crusts.",
      },
      {
        question: "Where is Mullins Whey Lactose imported from?",
        answer:
          "It is produced in the United States and supplied in sealed 25 kg multi-wall bags.",
      },
      {
        question: "Does it contain milk allergens?",
        answer:
          "Yes, lactose is derived from cow's milk whey and must be labeled as a milk allergen.",
      },
      {
        question: "How should it be stored?",
        answer:
          "Store sealed bags in a cool, dry place away from ambient humidity.",
      },
    ],
  },
  {
    key: "micellar-casein-85",
    filterGroup: "dairy-proteins",
    category: "Slow-Release Protein",
    eyebrow: "Imported Spain Dairy",
    title: "Micellar Casein 85 (InLeit)",
    subtitle: "Sustained Release. Superior Nutrition.",
    make: "InLeit",
    origin: "Spain",
    desc: "Native milk protein isolate imported from Spain preserving intact casein micelles. Offers ≥ 85.0% protein, slow amino release, low fat (≤ 1.5%), and clean dairy flavor.",
    overview: [
      "Micellar Casein 85 (InLeit) is extracted from fresh milk using membrane microfiltration without harsh acid precipitation, keeping its native micellar casein structure intact.",
      "Valued for slow sustained amino acid digestion and high heat stability, it performs reliably in overnight protein shakes, meal replacements, bars, and functional dairy beverages.",
    ],
    image: "/macellar-casein.jpeg",
    path: "/food-ingredients/micellar-casein-85",
    keyMetric: { label: "Protein (DM)", value: "≥ 85.0%" },
    trade: {
      packaging: "20 Kg / 25 Kg Bag",
      minOrder: "100 Kg",
      market: "Pan-India Supply",
      shelfLabel: "Shelf Life",
      shelfLife: "24 Months",
    },
    highlights: [
      "Protein ≥ 85.0% (Typical 86.34%)",
      "Slow Sustained Amino Release",
      "Low Fat (≤ 1.5%)",
      "Good Heat Stability",
      "Clean, Bland Dairy Taste",
      "Imported From Spain",
    ],
    applications: [
      "Overnight Protein & Meal Replacements",
      "Ready-to-Drink Beverages & Yogurts",
      "High-Protein Bars & Dairy Mixes",
    ],
    certs: ["Slow Release", "High Protein", "Imported Spain"],
    benefits: [
      {
        icon: "dumbbell",
        title: "Sustained Protein Release",
        desc: "Digests gradually over several hours, making it popular for night-time recovery and meal replacement blends.",
      },
      {
        icon: "droplet",
        title: "Creamy Body & Emulsification",
        desc: "Contributes rich texture and stable viscosity across shakes, cultured dairy, and bars.",
      },
      {
        icon: "shield",
        title: "Native Micellar Structure",
        desc: "Cold microfiltration avoids acid precipitation to retain intact dairy protein micelles.",
      },
      {
        icon: "factory",
        title: "Process Heat Stability",
        desc: "Handles commercial pasteurization and beverage heat processing cleanly.",
      },
      {
        icon: "beaker",
        title: "Natural Calcium & Amino Source",
        desc: "Provides native dairy calcium alongside essential amino acids in a low-fat matrix.",
      },
      {
        icon: "globe",
        title: "Clean Bland Profile",
        desc: "Neutral dairy taste blends smoothly with cocoa, vanilla, and cereal flavors.",
      },
    ],
    analysisTitle: "Typical Analysis",
    analysisSpecs: [
      { label: "Protein (Dry Basis)", value: "≥ 85.0% (86.34%)" },
      { label: "Protein (As Is)", value: "81.60%" },
      { label: "Lactose", value: "5.43%" },
      { label: "Fat", value: "≤ 1.5% (0.77%)" },
      { label: "Moisture", value: "≤ 5.0%" },
      { label: "Ash", value: "≤ 8.0%" },
      { label: "pH (10% Solution)", value: "6.5 – 7.2" },
    ],
    generalSpecs: [
      { label: "Form", value: "Fine Spray-Dried Powder" },
      { label: "Color", value: "White to Creamy" },
      { label: "Brand / Origin", value: "InLeit • Spain" },
      { label: "Flavor", value: "Clean, Bland Dairy" },
      { label: "Standard Packaging", value: "20 kg / 25 kg Bag" },
      { label: "Shelf Life", value: "24 Months" },
    ],
    faqs: [
      {
        question: "How does Micellar Casein 85 differ from Whey Protein?",
        answer:
          "Whey protein digests rapidly, while Micellar Casein digests slowly over several hours for sustained amino acid availability.",
      },
      {
        question: "Is it suitable for beverage heat processing?",
        answer:
          "Yes — intact native casein micelles provide strong heat stability during liquid processing.",
      },
      {
        question: "What is the protein content of Micellar Casein 85?",
        answer:
          "Guaranteed ≥ 85.0% dry basis (typical 86.34% dry basis, 81.60% as is) with ≤ 1.5% fat.",
      },
      {
        question: "Does it have a clean taste profile?",
        answer:
          "Yes, it has a clean, bland dairy flavor suited for flavored shakes and nutrition bars.",
      },
      {
        question: "How is it supplied for commercial buyers?",
        answer:
          "Supplied in 20 kg / 25 kg multi-wall liner bags with a 24-month shelf life when stored cool and dry.",
      },
    ],
  },
  {
    key: "l-carnitine-base",
    filterGroup: "amino-sports",
    category: "Amino Acid",
    eyebrow: "Food & Nutraceutical Grade",
    title: "L-Carnitine Base",
    subtitle: "Metabolic Support. Clear Solubility. 99% Assay.",
    make: "Imported",
    origin: "Imported",
    desc: "High-purity (99.0%–101.0%) L-Carnitine Base white crystalline powder with free water solubility, designed for sports nutrition drinks, liquid shots, and capsule blends.",
    overview: [
      "L-Carnitine Base is the pure, concentrated non-salt form of L-Carnitine widely formulated into metabolic support blends, pre-workouts, and sports nutrition products.",
      "Presented as a fine white crystalline powder that dissolves freely in water, it suits both clear functional beverages and dry capsule/powder blends.",
    ],
    image: "/l-carnitine-base.webp",
    path: "/food-ingredients/l-carnitine-base",
    keyMetric: { label: "Assay Purity", value: "99.0–101%" },
    trade: {
      packaging: "25 Kg Drum / Carton",
      minOrder: "25 Kg",
      market: "Pan-India Supply",
      shelfLabel: "Storage",
      shelfLife: "Sealed Cool & Dry",
    },
    highlights: [
      "99.0%–101.0% Active Assay",
      "Freely Water Soluble",
      "Clear Liquid Compatibility",
      "High Active Concentration",
      "Food & Nutraceutical Grade",
      "Verified Specific Rotation",
    ],
    applications: [
      "Sports Drinks & Liquid Shots",
      "Weight Management Formulations",
      "Pre-Workout & Endurance Blends",
    ],
    certs: ["Food Grade", "High Purity", "Soluble"],
    benefits: [
      {
        icon: "zap",
        title: "Cellular Energy Transport",
        desc: "Plays a key role in transporting long-chain fatty acids in sports and metabolic nutrition formulas.",
      },
      {
        icon: "droplet",
        title: "Freely Soluble in Water",
        desc: "Dissolves cleanly in water for ready-to-drink fitness shots and clear sports beverages.",
      },
      {
        icon: "shield",
        title: "High Concentration Form",
        desc: "Pure L-Carnitine Base supplies higher active content per gram than salted tartrate forms.",
      },
      {
        icon: "factory",
        title: "Formulation Flexibility",
        desc: "Compatible with liquid concentrates, effervescent mixes, tablets, and powder tubs.",
      },
      {
        icon: "beaker",
        title: "Tight Analytical Spec",
        desc: "Controlled for specific rotation (-29.0° to -32.0°), moisture (≤ 4.0%), and low residue (≤ 0.5%).",
      },
      {
        icon: "globe",
        title: "Food & Nutraceutical Grade",
        desc: "Supplied in lined 25 kg drums suited for commercial sports supplement production.",
      },
    ],
    analysisTitle: "Typical Analysis",
    analysisSpecs: [
      { label: "Assay (on dry basis)", value: "99.0% – 101.0%" },
      { label: "Specific Rotation", value: "-29.0° to -32.0°" },
      { label: "Water (Loss on Drying)", value: "≤ 4.0%" },
      { label: "Residue on Ignition", value: "≤ 0.5%" },
      { label: "pH (5% Solution)", value: "5.5 – 9.5" },
    ],
    generalSpecs: [
      { label: "Appearance", value: "White Crystalline Powder" },
      { label: "Odor", value: "Slight characteristic odor" },
      { label: "Solubility", value: "Freely soluble in water" },
      { label: "Standard Packaging", value: "25 kg Drum / Carton" },
      { label: "Storage", value: "Cool, dry, tightly sealed" },
    ],
    faqs: [
      {
        question: "What is L-Carnitine Base primarily used for?",
        answer:
          "It is widely formulated into sports nutrition beverages, liquid energy shots, pre-workouts, and metabolic health supplements.",
      },
      {
        question: "Why must drums remain tightly sealed?",
        answer:
          "L-Carnitine Base is hygroscopic and absorbs air moisture, so tight sealing in a cool, dry storage area keeps it free-flowing.",
      },
      {
        question: "Is it soluble in water for liquid drinks?",
        answer:
          "Yes — it dissolves freely in water, making it suited for clear beverage concentrates and liquid shots.",
      },
      {
        question: "What are its core specification values?",
        answer:
          "Dry-basis assay is 99.0%–101.0% with specific rotation of -29.0° to -32.0° and loss on drying ≤ 4.0%.",
      },
      {
        question: "What is the standard pack size?",
        answer:
          "Supplied in sealed 25 kg drums or lined cartons across India.",
      },
    ],
  },
  {
    key: "l-glutamine",
    filterGroup: "amino-sports",
    category: "Amino Acid",
    eyebrow: "Food & Supplement Grade",
    title: "L-Glutamine",
    subtitle: "Muscle Recovery. Clean Taste. High Purity.",
    make: "Imported",
    origin: "Imported",
    desc: "Naturally fermented L-Glutamine white crystalline powder (99.0%–101.0% assay) offering neutral taste, ≤ 0.3% loss on drying, and clean water dispersion for recovery formulas.",
    overview: [
      "L-Glutamine is an essential amino acid building block widely formulated into post-workout recovery blends, EAA mixes, and clinical nutrition supplements.",
      "Supplied as a fine white crystalline powder with 99.0%–101.0% assay and odorless, neutral flavor, it integrates smoothly into dry mixes and flavored beverages.",
    ],
    image: "/l-glutamine.webp",
    path: "/food-ingredients/l-glutamine",
    keyMetric: { label: "Assay Purity", value: "99.0–101%" },
    trade: {
      packaging: "25 Kg Drum / Carton",
      minOrder: "25 Kg",
      market: "Pan-India Supply",
      shelfLabel: "Shelf Life",
      shelfLife: "24 Months",
    },
    highlights: [
      "99.0%–101.0% Active Assay",
      "Fermented Production Process",
      "Odorless & Neutral Taste",
      "Smooth Dry-Mix Blending",
      "Low Loss on Drying (≤ 0.3%)",
      "Soluble in Water",
    ],
    applications: [
      "Post-Workout Recovery Powders",
      "Clinical Nutrition Formulations",
      "Functional Foods & Beverages",
    ],
    certs: ["Food Grade", "High Purity"],
    benefits: [
      {
        icon: "heart",
        title: "Recovery Formulation Staple",
        desc: "Popular single-ingredient and stacked amino acid for post-exercise recovery powders.",
      },
      {
        icon: "shield",
        title: "Immune & Clinical Use",
        desc: "Included in sports wellness and specialized clinical nutrition formulations.",
      },
      {
        icon: "droplet",
        title: "Neutral Odorless Taste",
        desc: "Clean flavor lets citrus, berry, or unflavored mixes remain crisp and palatable.",
      },
      {
        icon: "factory",
        title: "Clean Crystalline Flow",
        desc: "Fine free-flowing crystals blend evenly across multi-ingredient powder tubs.",
      },
      {
        icon: "beaker",
        title: "Water Solubility",
        desc: "Soluble in water for intra-workout hydration and ready-to-mix sports drinks.",
      },
      {
        icon: "globe",
        title: "Controlled Analytical Quality",
        desc: "Tight assay (99.0%–101.0%), low ash (≤ 0.1%), and low moisture (≤ 0.3%).",
      },
    ],
    analysisTitle: "Typical Analysis",
    analysisSpecs: [
      { label: "Assay (on dry basis)", value: "99.0% – 101.0%" },
      { label: "Specific Rotation", value: "+6.3° to +7.3°" },
      { label: "Loss on Drying", value: "≤ 0.3%" },
      { label: "Residue on Ignition", value: "≤ 0.1%" },
      { label: "pH (2% Solution)", value: "4.0 – 6.0" },
    ],
    generalSpecs: [
      { label: "Appearance", value: "White Crystalline Powder" },
      { label: "Odor / Taste", value: "Odorless • Neutral" },
      { label: "Solubility", value: "Soluble in water" },
      { label: "Standard Packaging", value: "25 kg Drum / Carton" },
      { label: "Shelf Life", value: "24 Months" },
    ],
    faqs: [
      {
        question: "How is L-Glutamine typically used in nutrition?",
        answer:
          "It is widely formulated into post-workout recovery tubs, EAA/BCAA stacks, intra-workout drinks, and specialized nutrition powders.",
      },
      {
        question: "Does L-Glutamine affect product taste?",
        answer:
          "It is odorless with a clean neutral taste, mixing comfortably with flavored or unflavored formulations.",
      },
      {
        question: "Is it water soluble?",
        answer:
          "Yes — the crystalline powder dissolves cleanly for both dry scoops and liquid beverage applications.",
      },
      {
        question: "What are the key purity specifications?",
        answer:
          "99.0%–101.0% dry-basis assay, +6.3° to +7.3° specific rotation, ≤ 0.3% drying loss, and ≤ 0.1% ignition residue.",
      },
      {
        question: "How is it packed for bulk orders?",
        answer:
          "Supplied in sealed 25 kg drums or cartons with a 24-month shelf life.",
      },
    ],
  },
  {
    key: "potassium-sorbate",
    filterGroup: "specialty",
    category: "Food Preservative",
    eyebrow: "E202 Antimicrobial Solution",
    title: "Potassium Sorbate",
    subtitle: "Effective Preservation. Clean Taste.",
    make: "Imported",
    origin: "Imported",
    desc: "High-purity (99.0%–101.0%) granular Potassium Sorbate (E202) used to inhibit mold and yeast spoilage across baked goods, beverages, dairy, and syrups without altering flavor.",
    overview: [
      "Potassium Sorbate (E202) is a widely adopted food preservative used to inhibit yeast and mold growth in commercial food, dairy, and beverage processing.",
      "Supplied as dust-free white granules/crystals that dissolve freely in water, it works effectively across slightly acidic to near-neutral food systems (up to pH 6.5).",
    ],
    image: "/potassium-sorbate.webp",
    path: "/food-ingredients/potassium-sorbate",
    keyMetric: { label: "E202 Purity", value: "99.0–101%" },
    trade: {
      packaging: "25 Kg Carton / Bag",
      minOrder: "25 Kg",
      market: "Pan-India Supply",
      shelfLabel: "Shelf Life",
      shelfLife: "24 Months",
    },
    highlights: [
      "99.0%–101.0% Active Assay",
      "Effective up to pH 6.5",
      "Odorless & Tasteless Profile",
      "Low-Dust Granular Form",
      "Freely Water Soluble",
      "Food Additive E202",
    ],
    applications: [
      "Bakery Goods, Cakes & Pastries",
      "Fruit Juices, Syrups & Jams",
      "Dairy Products & Liquid Supplements",
    ],
    certs: ["Food Grade", "E202", "Preservative"],
    benefits: [
      {
        icon: "clock",
        title: "Shelf Life Stability",
        desc: "Helps slow yeast and mold spoilage during retail storage and commercial distribution.",
      },
      {
        icon: "shield",
        title: "Broad Fungal Control",
        desc: "Targets common spoilage yeasts and molds across baked goods, sauces, and concentrates.",
      },
      {
        icon: "droplet",
        title: "Freely Soluble Granules",
        desc: "Dissolves swiftly in water for accurate liquid metering during processing.",
      },
      {
        icon: "factory",
        title: "Clean Granular Handling",
        desc: "Granular texture minimizes airborne dust during weighing and batch mixing.",
      },
      {
        icon: "beaker",
        title: "Effective Near Neutral pH",
        desc: "Maintains antimicrobial action up to pH 6.5, suitable for bakery batters and dairy.",
      },
      {
        icon: "globe",
        title: "Zero Flavor Interference",
        desc: "Remains odorless and tasteless at standard commercial usage rates.",
      },
    ],
    analysisTitle: "Typical Analysis",
    analysisSpecs: [
      { label: "Assay (on dry basis)", value: "99.0% – 101.0%" },
      { label: "Loss on Drying", value: "≤ 1.0%" },
      { label: "Acidity / Alkalinity", value: "Passes Test (Neutral)" },
      { label: "Heavy Metals (as Pb)", value: "≤ 10 ppm" },
      { label: "E-Number", value: "E202" },
    ],
    generalSpecs: [
      { label: "Appearance", value: "White Granules / Crystals" },
      { label: "Odor", value: "Odorless" },
      { label: "Solubility", value: "Freely soluble in water" },
      { label: "Standard Packaging", value: "25 kg Carton / Bag" },
      { label: "Shelf Life", value: "24 Months" },
    ],
    faqs: [
      {
        question: "How does Potassium Sorbate compare to Sodium Benzoate?",
        answer:
          "Potassium Sorbate remains effective up to a slightly higher pH (up to pH 6.5) and offers a cleaner taste profile in many beverages and baked foods.",
      },
      {
        question: "Does it change food taste or aroma?",
        answer:
          "When applied within standard food-processing levels, it is odorless and tasteless.",
      },
      {
        question: "Why choose granular Potassium Sorbate?",
        answer:
          "Granules pour cleanly with less airborne dust while dissolving easily in water.",
      },
      {
        question: "Where is Potassium Sorbate commonly applied?",
        answer:
          "Packaged bakery items, fruit juices, syrups, cheese spreads, jams, and sauces.",
      },
      {
        question: "What packaging is available?",
        answer:
          "Supplied in 25 kg cartons or lined bags with a 24-month shelf life.",
      },
    ],
  },
  {
    key: "vital-wheat-gluten",
    filterGroup: "plant-proteins",
    category: "Plant Protein",
    eyebrow: "Bakery & Plant-Based Protein",
    title: "Vital Wheat Gluten",
    subtitle: "Dough Elasticity. Volume. Plant Protein.",
    make: "Imported",
    origin: "Imported",
    desc: "Concentrated natural wheat protein (75.0%–80.0% protein, ≥ 150% water absorption) built to enhance dough viscoelasticity, bread loaf volume, pasta bite, and plant-based texture.",
    overview: [
      "Vital Wheat Gluten is the insoluble protein core isolated from washed wheat flour and dried gently to maintain elasticity and hydration capacity.",
      "Used across bakeries to strengthen flour doughs and boost loaf spring, and across plant-based food manufacturing to build fibrous chewy texture in meat alternatives.",
    ],
    image: "/vital-wheat-gluten.webp",
    path: "/food-ingredients/vital-wheat-gluten",
    keyMetric: { label: "Protein Content", value: "75–80%" },
    trade: {
      packaging: "25 Kg Kraft Bag",
      minOrder: "100 Kg",
      market: "Pan-India Supply",
      shelfLabel: "Shelf Life",
      shelfLife: "24 Months",
    },
    highlights: [
      "Protein 75.0%–80.0% (N × 5.7)",
      "Water Absorption ≥ 150%",
      "Improves Dough Elasticity",
      "Supports Bread Loaf Volume",
      "Plant-Based Seitan & Meat Base",
      "95% Passes 60 Mesh",
    ],
    applications: [
      "Bakery (Breads, Buns & Rolls)",
      "Plant-Based Meat Alternatives (Seitan)",
      "Pasta, Noodles & High-Protein Snacks",
    ],
    certs: ["Food Grade", "High Protein", "Plant-Based"],
    benefits: [
      {
        icon: "wheat",
        title: "Dough Strengthening",
        desc: "Improves gas retention, mixing tolerance, and loaf volume in whole-grain and commercial doughs.",
      },
      {
        icon: "factory",
        title: "Plant-Meat Texture",
        desc: "Forms cohesive fibrous texture suited for vegetarian meat alternatives and extruded products.",
      },
      {
        icon: "droplet",
        title: "High Water Absorption (≥ 150%)",
        desc: "Retains hydration during baking and cooking for improved crumb softness and yield.",
      },
      {
        icon: "shield",
        title: "Natural Protein Fortification",
        desc: "Elevates protein percentages in breakfast cereals, wraps, bagels, and snack batters.",
      },
      {
        icon: "beaker",
        title: "Pasta & Noodle Resilience",
        desc: "Reduces surface starch loss and improves firm texture in extruded noodles and pasta.",
      },
      {
        icon: "globe",
        title: "Functional Food Binding",
        desc: "Provides clean natural structural binding across baked and specialty feed applications.",
      },
    ],
    analysisTitle: "Typical Analysis",
    analysisSpecs: [
      { label: "Protein (N × 5.7, DB)", value: "75.0% – 80.0%" },
      { label: "Water Absorption Rate", value: "≥ 150%" },
      { label: "Moisture", value: "≤ 8.0%" },
      { label: "Ash", value: "≤ 1.0%" },
      { label: "Fat", value: "≤ 2.0%" },
    ],
    generalSpecs: [
      { label: "Appearance", value: "Light Cream to Yellowish Powder" },
      { label: "Odor / Taste", value: "Bland, characteristic wheat" },
      { label: "Granulation", value: "95% passes 60 mesh" },
      { label: "Allergen Info", value: "Contains Wheat / Gluten" },
      { label: "Standard Packaging", value: "25 kg Multi-wall Kraft Bag" },
      { label: "Shelf Life", value: "24 Months" },
    ],
    faqs: [
      {
        question: "How does Vital Wheat Gluten improve baking?",
        answer:
          "Adding Vital Wheat Gluten strengthens weak or high-bran flours, boosting gas retention, oven spring, and finished loaf volume.",
      },
      {
        question: "Why is ≥ 150% water absorption useful?",
        answer:
          "Strong water binding helps keep baked crumb softer while yielding tender structure in plant-based meat formulations.",
      },
      {
        question: "Is it used in vegan meat alternatives?",
        answer:
          "Yes — it is a core structural ingredient in seitan and meatless patties and sausages.",
      },
      {
        question: "Does it contain allergens?",
        answer:
          "Yes, it is concentrated wheat protein and carries a wheat/gluten allergen declaration.",
      },
      {
        question: "How should kraft bags be stored?",
        answer:
          "Keep sealed bags in a cool, dry storage facility away from moisture for up to 24 months.",
      },
    ],
  },
  {
    key: "pea-protein-80",
    filterGroup: "plant-proteins",
    category: "Plant Protein",
    eyebrow: "Plant-Based Protein",
    title: "Pea Protein (80%)",
    subtitle: "Clean Label. Allergen-Free Protein.",
    make: "Imported",
    origin: "Imported",
    desc: "Concentrated yellow pea protein powder offering ≥ 80.0% protein, mild clean flavor, and dairy-free / soy-free / gluten-free standing for vegan nutrition and food blends.",
    overview: [
      "Pea Protein (80%) is water-extracted from select non-GMO yellow peas to isolate concentrated plant protein (≥ 80% dry basis) with smooth 100-mesh powder consistency.",
      "Naturally free of dairy, lactose, soy, and gluten, it allows nutrition and plant-based food brands to formulate vegan shakes, bars, and meat alternatives.",
    ],
    image: "/pea-protein-80.webp",
    path: "/food-ingredients/pea-protein-80",
    keyMetric: { label: "Protein Content", value: "≥ 80.0%" },
    trade: {
      packaging: "20 Kg / 25 Kg Bag",
      minOrder: "100 Kg",
      market: "Pan-India Supply",
      shelfLabel: "Shelf Life",
      shelfLife: "24 Months",
    },
    highlights: [
      "High Protein (≥ 80.0%)",
      "100% Plant-Based & Vegan",
      "Free of Dairy, Soy & Gluten",
      "Natural BCAA Content",
      "100 Mesh Fine Granulation",
      "Mild, Clean Flavor Profile",
    ],
    applications: [
      "Vegan Protein Powders & Bars",
      "Plant-Based Meat Alternatives",
      "Dairy-Free Drinks & Yogurts",
    ],
    certs: ["Vegan", "Food Grade", "Non-GMO"],
    benefits: [
      {
        icon: "leaf",
        title: "Dairy, Soy & Gluten Free",
        desc: "Supports clean-label vegan formulas suited for consumers avoiding milk, soy, or gluten.",
      },
      {
        icon: "droplet",
        title: "Water Binding & Emulsification",
        desc: "Aids moisture retention and smooth texture in vegan patties, desserts, and shakes.",
      },
      {
        icon: "shield",
        title: "Rich in BCAAs & Arginine",
        desc: "Supplies plant-derived branched-chain amino acids and iron for active nutrition products.",
      },
      {
        icon: "beaker",
        title: "Lactose-Free Digestibility",
        desc: "Ideal dairy-free protein alternative with neutral sensory balance.",
      },
      {
        icon: "factory",
        title: "Uniform 100-Mesh Blending",
        desc: "Flows smoothly in dry powder mixes, baked goods, and protein bar doughs.",
      },
      {
        icon: "globe",
        title: "Sustainable Crop Source",
        desc: "Derived from yellow field peas as a resource-efficient plant protein ingredient.",
      },
    ],
    analysisTitle: "Typical Analysis",
    analysisSpecs: [
      { label: "Protein (Dry Basis)", value: "≥ 80.0%" },
      { label: "Moisture", value: "≤ 8.0%" },
      { label: "Ash", value: "≤ 8.0%" },
      { label: "Fat", value: "≤ 3.0%" },
      { label: "pH (10% Solution)", value: "6.0 – 8.0" },
    ],
    generalSpecs: [
      { label: "Appearance", value: "Light Yellow Powder" },
      { label: "Odor / Taste", value: "Bland, mild characteristic pea" },
      { label: "Granulation", value: "100 mesh" },
      { label: "Allergen Profile", value: "Dairy, Soy & Gluten Free" },
      { label: "Standard Packaging", value: "20 kg / 25 kg Bag" },
      { label: "Shelf Life", value: "24 Months" },
    ],
    faqs: [
      {
        question: "Is Pea Protein 80% free of dairy and soy?",
        answer:
          "Yes — it is naturally free from dairy, lactose, gluten, and soy.",
      },
      {
        question: "How is the flavor in finished drinks?",
        answer:
          "Mild processing keeps the note clean and bland, blending well with cocoa, coffee, vanilla, or spice profiles.",
      },
      {
        question: "Can it be blended with rice protein?",
        answer:
          "Yes — combining pea and rice proteins balances amino acid profiles across plant protein blends.",
      },
      {
        question: "Is it suitable for vegan meat alternatives?",
        answer:
          "Yes, its water-retention and emulsifying properties help bind vegan burgers and extruded plant meats.",
      },
      {
        question: "What packaging is supplied?",
        answer:
          "Stocked in 20 kg / 25 kg bags with 24-month shelf life under cool dry storage.",
      },
    ],
  },
  {
    key: "isolated-soy-protein",
    filterGroup: "plant-proteins",
    category: "Plant Protein",
    eyebrow: "High-Protein Plant Isolate",
    title: "Isolated Soy Protein (90%)",
    subtitle: "High Protein Density. Functional Binding.",
    make: "Imported",
    origin: "Imported",
    desc: "Refined Soy Protein Isolate offering ≥ 90.0% protein, strong fat emulsification, high water binding, and neutralized taste for food processing and nutrition mixes.",
    overview: [
      "Isolated Soy Protein undergoes aqueous extraction from defatted soy flour to strip away fats and carbohydrates, leaving ≥ 90% concentrated plant protein.",
      "Known for strong gelling, water binding, and neutralized clean taste, it performs reliably across processed foods, plant-based burgers, protein bars, and vegan beverages.",
    ],
    image: "/isolated-soy-protein.webp",
    path: "/food-ingredients/isolated-soy-protein",
    keyMetric: { label: "Protein Content", value: "≥ 90.0%" },
    trade: {
      packaging: "20 Kg Bag",
      minOrder: "100 Kg",
      market: "Pan-India Supply",
      shelfLabel: "Shelf Life",
      shelfLife: "24 Months",
    },
    highlights: [
      "Very High Protein (≥ 90.0%)",
      "Complete Plant Amino Profile",
      "Strong Gel & Emulsification",
      "High Water Binding Capacity",
      "Neutralized Clean Flavor",
      "100 Mesh Fine Powder",
    ],
    applications: [
      "Processed Meat & Food Binders",
      "Vegan Burgers & Dairy Alternatives",
      "High-Protein Shakes & Nutrition Bars",
    ],
    certs: ["Food Grade", "High Protein", "Plant-Based"],
    benefits: [
      {
        icon: "droplet",
        title: "Emulsification Stability",
        desc: "Helps bind fat and moisture evenly during cooking to maintain product structure.",
      },
      {
        icon: "beaker",
        title: "Moisture Retention",
        desc: "Supports succulence and production yield across cooked and extruded foods.",
      },
      {
        icon: "factory",
        title: "Firm Gel Texture",
        desc: "Builds sliceable resilience in processed foods and plant-based alternatives.",
      },
      {
        icon: "shield",
        title: "Low Fat & Carb Profile",
        desc: "Delivers ≥ 90% protein density with ≤ 1.0% fat for lean formulations.",
      },
      {
        icon: "dumbbell",
        title: "Complete Plant Amino Profile",
        desc: "Supplies all essential amino acids for plant-based sports and meal powders.",
      },
      {
        icon: "globe",
        title: "Neutral Taste Integration",
        desc: "Mild flavor integrates smoothly into beverages, bars, and savory mixes.",
      },
    ],
    analysisTitle: "Typical Analysis",
    analysisSpecs: [
      { label: "Protein (Dry Basis)", value: "≥ 90.0%" },
      { label: "Moisture", value: "≤ 7.0%" },
      { label: "Ash", value: "≤ 6.0%" },
      { label: "Fat", value: "≤ 1.0%" },
      { label: "pH (10% Solution)", value: "6.5 – 7.5" },
    ],
    generalSpecs: [
      { label: "Appearance", value: "Light Yellow to White Powder" },
      { label: "Odor / Taste", value: "Bland, neutralized characteristic" },
      { label: "Granulation", value: "100 mesh" },
      { label: "Allergen Info", value: "Contains Soy" },
      { label: "Standard Packaging", value: "20 kg Bag" },
      { label: "Shelf Life", value: "24 Months" },
    ],
    faqs: [
      {
        question: "What makes Isolated Soy Protein ≥ 90% useful in food processing?",
        answer:
          "Concentrating protein past 90% while removing carbohydrates delivers strong water binding, emulsification, and texture firmness.",
      },
      {
        question: "Does it leave a strong soy taste?",
        answer:
          "Extraction and neutralization help minimize raw soy notes, leaving a mild neutral profile.",
      },
      {
        question: "Does it provide all essential amino acids?",
        answer:
          "Yes — soy protein isolate provides a complete essential amino acid profile among plant proteins.",
      },
      {
        question: "What applications use Isolated Soy Protein?",
        answer:
          "Food binders, plant-based burgers, protein bars, extruded snacks, and protein powder mixes.",
      },
      {
        question: "What packaging is supplied?",
        answer:
          "Supplied in sealed 20 kg moisture-protected bags with a 24-month shelf life.",
      },
    ],
  },
  {
    key: "creatine-monohydrate",
    filterGroup: "amino-sports",
    category: "Sports Nutrition",
    eyebrow: "Micronized 200 Mesh",
    title: "Creatine Monohydrate",
    subtitle: "Strength. Power. 200 Mesh Micronized.",
    make: "Imported",
    origin: "Imported",
    desc: "High-purity micronized Creatine Monohydrate (≥ 99.5% assay, 200 Mesh) with low impurity limits (DCD ≤ 50 ppm, heavy metals ≤ 10 ppm) for sports nutrition formulations.",
    overview: [
      "Creatine Monohydrate is one of the most widely used sports nutrition ingredients supporting cellular ATP energy during high-intensity strength and power activity.",
      "Micronized finely to 200 Mesh with ≥ 99.5% assay and clean odorless taste, it suspends cleanly in shakers and mixes smoothly into pre-workouts, jars, and tablets.",
    ],
    image: "/creatine-monohydrate.webp",
    path: "/food-ingredients/creatine-monohydrate",
    keyMetric: { label: "Assay / Mesh", value: "≥ 99.5% • 200M" },
    trade: {
      packaging: "25 Kg Carton / Drum",
      minOrder: "25 Kg",
      market: "Pan-India Supply",
      shelfLabel: "Shelf Life",
      shelfLife: "36 Months",
    },
    highlights: [
      "Assay Purity ≥ 99.5%",
      "Micronized 200 Mesh Size",
      "Dicyandiamide (DCD) ≤ 50 ppm",
      "Heavy Metals ≤ 10 ppm",
      "Odorless & Tasteless Crystal",
      "Food & Supplement Grade",
    ],
    applications: [
      "Pre- & Post-Workout Supplements",
      "Standalone Creatine & Mass Gainers",
      "Capsules & Effervescent Formulas",
    ],
    certs: ["Food Grade", "High Purity", "200 Mesh"],
    benefits: [
      {
        icon: "zap",
        title: "Cellular ATP Support",
        desc: "Supports phosphocreatine regeneration for high-intensity training bursts and sprint output.",
      },
      {
        icon: "dumbbell",
        title: "Strength & Power Formulas",
        desc: "Core active ingredient in global athletic performance, power, and conditioning stacks.",
      },
      {
        icon: "droplet",
        title: "Smooth 200-Mesh Suspension",
        desc: "Fine micronized granulation reduces gritty residue in shaker bottles and drinks.",
      },
      {
        icon: "factory",
        title: "Odorless & Tasteless Blending",
        desc: "Mixes cleanly into unflavored jars or flavored pre-workout tubs without altering taste.",
      },
      {
        icon: "shield",
        title: "Controlled Impurity Profile",
        desc: "Strict limits on DCD (≤ 50 ppm), heavy metals (≤ 10 ppm), and residue on ignition (≤ 0.1%).",
      },
      {
        icon: "globe",
        title: "Extended 36-Month Stability",
        desc: "Free-flowing crystalline powder stays stable up to 36 months in sealed storage.",
      },
    ],
    analysisTitle: "Typical Analysis",
    analysisSpecs: [
      { label: "Assay (Creatine Monohydrate)", value: "≥ 99.5%" },
      { label: "Loss on Drying", value: "≤ 12.0%" },
      { label: "Residue on Ignition", value: "≤ 0.1%" },
      { label: "Dicyandiamide (DCD)", value: "≤ 50 ppm" },
      { label: "Heavy Metals (as Pb)", value: "≤ 10 ppm" },
    ],
    generalSpecs: [
      { label: "Appearance", value: "Fine White Crystalline Powder" },
      { label: "Odor / Taste", value: "Odorless / Tasteless" },
      { label: "Granulation", value: "200 Mesh (Micronized)" },
      { label: "Standard Packaging", value: "25 kg Carton / Drum" },
      { label: "Shelf Life", value: "36 Months" },
    ],
    faqs: [
      {
        question: "Why does '200 Mesh' matter in Creatine Monohydrate?",
        answer:
          "200 Mesh indicates ultra-fine micronization so particles suspend smoothly and reduce gritty settling in beverages.",
      },
      {
        question: "Does it change the flavor of pre-workout mixes?",
        answer:
          "No — it is odorless and virtually tasteless, keeping flavored formulations crisp.",
      },
      {
        question: "Who typically orders bulk Creatine Monohydrate?",
        answer:
          "Sports nutrition manufacturers producing standalone creatine tubs, pre-workouts, intra-workouts, and mass gainers.",
      },
      {
        question: "What are the purity and impurity specifications?",
        answer:
          "Assay purity is ≥ 99.5% with DCD ≤ 50 ppm, heavy metals ≤ 10 ppm, and residue on ignition ≤ 0.1%.",
      },
      {
        question: "What is the shelf life and packaging?",
        answer:
          "Supplied in 25 kg cartons/drums with a 36-month shelf life when sealed away from moisture.",
      },
    ],
  },
];

export function getIngredientByKey(key) {
  return (
    CATALOG_INGREDIENTS.find((item) => item.key === key) ||
    CATALOG_INGREDIENTS.find((item) => item.benefits.length > 0) ||
    CATALOG_INGREDIENTS[0]
  );
}

export function getRelatedIngredients(currentKey, limit = 4) {
  const current = getIngredientByKey(currentKey);
  const pool = CATALOG_INGREDIENTS.filter(
    (item) => item.key !== currentKey && item.benefits.length > 0
  );
  const sameGroup = pool.filter((item) => item.filterGroup === current.filterGroup);
  const others = pool.filter((item) => item.filterGroup !== current.filterGroup);
  return [...sameGroup, ...others].slice(0, limit);
}
