/** Quick navigation items for featured Nirvana Nuts makhana flavours. */
export const MAKHANA_QUICK_LINKS = [
  {
    name: "Plain Classic",
    tag: "Oil-Free",
    href: "/plain-makhana",
    image: "/makhana-product-image/plain classic makhana 1st image.webp",
  },
  {
    name: "Modern Spicy",
    tag: "Bold Masala",
    href: "/modern-spicy-makhana",
    image: "/makhana-product-image/Modern Spicy Makhana 1st image.png",
  },
  {
    name: "Sweet Gourmet",
    tag: "Light Caramel",
    href: "/sweet-makhana",
    image: "/makhana-product-image/Sweet Makhana 1st image.webp",
  },
  {
    name: "Fusion Spicy",
    tag: "Tangy Herb",
    href: "/fusion-makhana",
    image: "/makhana-product-image/Fusion Spicy makhana 1st image.webp",
  },
];

/** Resolves a storefront route path for a given product display name. */
export function getProductHref(name) {
  const n = (name || "").toLowerCase();
  if (n.includes("plain")) return "/plain-makhana";
  if (n.includes("modern")) return "/modern-spicy-makhana";
  if (n.includes("sweet")) return "/sweet-makhana";
  if (n.includes("fusion")) return "/fusion-makhana";
  if (n.includes("whey") || n.includes("wpc")) {
    return "/food-ingredients/whey-protein/whey-protein-concentrate-80-instant-entc";
  }
  return "/";
}

/** Resolves a verified local thumbnail for signature makhana items, falling back cleanly. */
export function resolveProductImage(name, fallback) {
  const n = (name || "").toLowerCase();
  if (n.includes("plain")) {
    return "/makhana-product-image/plain classic makhana 1st image.webp";
  }
  if (n.includes("modern")) {
    return "/makhana-product-image/Modern Spicy Makhana 1st image.png";
  }
  if (n.includes("sweet")) {
    return "/makhana-product-image/Sweet Makhana 1st image.webp";
  }
  if (n.includes("fusion")) {
    return "/makhana-product-image/Fusion Spicy makhana 1st image.webp";
  }
  return fallback || "/nirvana-logo.avif";
}

/**
 * Determines whether a product (or specific pack variant) is available for purchase.
 * Missing/blank numeric stock on legacy variant objects defaults to available when product.inStock is true.
 */
export function hasProductStock(product, variant = null) {
  if (!product?.inStock) return false;

  const isVariantAvailable = (v) => {
    if (!v) return true;
    if (v.stock === undefined || v.stock === null || v.stock === "") {
      return true;
    }
    return Number(v.stock) > 0;
  };

  if (variant) {
    return isVariantAvailable(variant);
  }

  if (Array.isArray(product?.variants) && product.variants.length > 0) {
    return product.variants.some(isVariantAvailable);
  }

  return true;
}
