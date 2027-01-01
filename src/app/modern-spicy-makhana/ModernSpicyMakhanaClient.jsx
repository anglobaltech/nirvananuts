"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Flame,
  FlaskConicalOff,
  Gift,
  Heart,
  Leaf,
  Minus,
  Package,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
  Wheat,
  Zap,
} from "lucide-react";
import {
  collection,
  getDocs,
} from "firebase/firestore";

import {
  addToWishlist,
  removeFromWishlist,
  subscribeWishlist,
} from "@/customerService/wishlistService";
import { addItemToCart } from "@/customerService/cartService";
import { hasProductStock } from "@/lib/storefrontCatalog";
import { auth, db } from "@/lib/firebase";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const DEFAULT_MODERN_SPICY_IMAGES = [
  "/makhana-product-image/Modern Spicy Makhana 1st image.png",
  "/makhana-product-image/Modern Spicy Makhana 2nd image.png",
  "/makhana-product-image/Modern Spicy Makhana 3rd image.webp",
  "/makhana-product-image/Modern Spicy Makhana 4th image.webp",
];

const buyBoxTrustTiles = [
  { icon: Leaf, label: "100% Natural" },
  { icon: FlaskConicalOff, label: "Zero Preservatives" },
  { icon: Wheat, label: "High in Protein" },
  { icon: Heart, label: "Rich in Fiber" },
  { icon: Flame, label: "Roasted, Not Fried" },
];

const productDetailTabs = [
  {
    id: "description",
    label: "Product Description",
    heading: "About Modern Spicy Makhana",
    body: "Nirvana Nuts Modern Spicy Makhana pairs jumbo-grade lotus seeds (Euryale ferox) from trusted Bihar and Mithila farms with vibrant, slow-toasted Indian spices for a crisp gourmet punch.",
    secondaryNote:
      "Every small lot is slow-roasted under controlled heat without a drop of palm oil so fine red chili, cracked black pepper, and zesty herbs coat every airy fox nut cleanly — crafted for evening chai cravings, office desks, and fitness-friendly snacking.",
    facts: [
      { label: "Seed Grade", value: "Jumbo Handpicked" },
      { label: "Roasting", value: "Slow Oil-Free" },
      { label: "Taste Profile", value: "Bold & Zesty" },
      { label: "Texture", value: "Airy & Crisp" },
    ],
    highlights: [
      "Real Indian Spice Blend",
      "Guilt-Free, Light Crunch",
      "Rich in Protein & Fiber",
      "Zero Trans Fat & Palm Oil",
      "Zero Artificial Colors",
    ],
  },
  {
    id: "nutrition",
    label: "Nutritional Information",
    heading: "Nutritional Profile (Per 100g)",
    body: "Naturally balanced plant macronutrients slow-roasted without deep frying — delivering sustained plant protein, dietary fiber, and bold spice warmth without refined-oil heaviness.",
    secondaryNote:
      "Rich in dietary magnesium, potassium, and spice antioxidants while staying low in saturated fat, making Modern Spicy Makhana a clean everyday alternative to deep-fried chips and namkeen.",
    facts: [
      { label: "Energy", value: "356 kcal" },
      { label: "Protein", value: "9.5 g" },
      { label: "Carbohydrates", value: "74.2 g" },
      { label: "Total Fat", value: "1.8 g" },
    ],
    highlights: [
      "Zero Trans Fats",
      "Low Fat vs Fried Snacks",
      "Rich in Magnesium & Iron",
      "Sustained Daily Energy",
      "Cholesterol-Free Snack",
    ],
  },
  {
    id: "ingredients",
    label: "Ingredients",
    heading: "Pure & Honest Ingredients",
    body: "Made from 100% popped jumbo white fox nuts (Euryale ferox) tumbled lightly with slow-roasted Indian red chili, black pepper, roasted cumin, tangy amchur, herbs, and mineral rock salt.",
    secondaryNote:
      "Zero palm oil, zero synthetic red colors, zero hydrogenated fats, and zero MSG — just clean kitchen spices bonded evenly onto crunchy roasted lotus seeds.",
    facts: [
      { label: "Main Base", value: "100% Fox Nuts" },
      { label: "Seasoning", value: "Clean Indian Spices" },
      { label: "Added Oils", value: "Zero Palm Oil" },
      { label: "Preservatives", value: "Zero Added" },
    ],
    highlights: [
      "Single-Origin Lotus Seeds",
      "Real Pantry Spice Seasoning",
      "Gluten-Free & Vegan",
      "Zero Artificial Dyes",
      "Zero MSG & Chemical Binders",
    ],
  },
  {
    id: "storage",
    label: "Storage & Shelf Life",
    heading: "Freshness, Storage & Packaging",
    body: "Every spiced batch is graded and sealed below 5% moisture inside multi-layer high-barrier pouches that lock in vibrant chili aroma and fresh crispness.",
    secondaryNote:
      "Press excess air out and reseal the zip lock tightly after each serving, storing in a cool, dry cupboard away from direct sunlight for up to 12 months. Bulk retail & B2B consignments ship nationwide.",
    facts: [
      { label: "Pack Sizes", value: "250g & 500g" },
      { label: "Moisture", value: "< 5% Crisp Lock" },
      { label: "Shelf Life", value: "12 Months" },
      { label: "Storage", value: "Cool & Dry" },
    ],
    highlights: [
      "High-Barrier Aroma Lock",
      "Fresh Small-Batch Roast",
      "Bulk B2B Supply Ready",
      "Pan-India Dispatch",
      "Resealable Fresh Zip",
    ],
  },
];

const featureHighlights = [
  {
    icon: Flame,
    tag: "Bold Seasoning",
    title: "Real Indian Spices",
    desc: "Handpicked Mithila fox nuts coated evenly with clean red chili, pepper, and aromatic spices — zero artificial flavor dust.",
    footerLabel: "Zero MSG Added",
  },
  {
    icon: ShieldCheck,
    tag: "Quality Control",
    title: "Hygienic & Lab Sorted",
    desc: "Multi-stage cleaning, jumbo optical size-grading, and moisture-controlled sealing protect both crunch and spice aroma.",
    footerLabel: "Export-Grade QC",
  },
  {
    icon: Heart,
    tag: "Clean Fuel",
    title: "Guilt-Free Spice Fix",
    desc: "Naturally rich in plant protein and fiber with a fraction of the fat of fried chips for mindful office and evening cravings.",
    footerLabel: "Roasted, Not Fried",
  },
  {
    icon: Package,
    tag: "Retail & B2B",
    title: "Flexible Pack Sizes",
    desc: "Available in resealable 250g and 500g pouches alongside institutional pantry and wholesale supply across India.",
    footerLabel: "Pan-India Delivery",
  },
];

const relatedFlavors = [
  {
    name: "Plain Classic Makhana",
    desc: "Slow-roasted natural fox nuts crafted for light everyday crunch.",
    img: "/makhana-product-image/plain classic makhana  2nd image.webp",
    link: "/plain-makhana",
    current: false,
  },
  {
    name: "Sweet Gourmet Makhana",
    desc: "Delicately caramelized warmth made for guilt-free indulgence.",
    img: "/makhana-product-image/Sweet Makhana 2nd image.webp",
    link: "/sweet-makhana",
    current: false,
  },
  {
    name: "Fusion Spicy Makhana",
    desc: "Bold Indian spices blended smoothly on airy popped lotus seeds.",
    img: "/makhana-product-image/Fusion Spicy Makhana 2nd image.webp",
    link: "/fusion-makhana",
    current: false,
  },
  {
    name: "Modern Spicy Makhana",
    desc: "Slow-roasted fox nuts tossed in vibrant, aromatic Indian spices.",
    img: "/makhana-product-image/Modern Spicy Makhana 3rd image.webp",
    link: "/modern-spicy-makhana",
    current: true,
  },
];

const customerReviews = [
  {
    initial: "R",
    name: "Rohit Sharma",
    review:
      "Just the right kick of Indian spices with zero greasy fingers at my work desk. Way lighter than regular namkeen with evening chai.",
  },
  {
    initial: "N",
    name: "Neha Verma",
    review:
      "Seasoning coats every lotus seed evenly instead of settling at the bottom of the bag. Actually tastes like real kitchen spices.",
  },
  {
    initial: "A",
    name: "Amit Patel",
    review:
      "Ordered a multi-pack after trying one pouch — crisp roast, lively masala notes, and doesn't feel heavy even after a full bowl.",
  },
];

const faqs = [
  {
    category: "Product & Nutrition",
    tag: "Craft & Spice",
    question: "What makes Modern Spicy Makhana different from plain makhana?",
    answer:
      "Modern Spicy Makhana starts with the same jumbo Bihar & Mithila lotus seeds (Euryale ferox), slow-roasted without palm oil, and lightly tumbled with aromatic red chili, black pepper, roasted cumin, and tangy kitchen spices for a lively gourmet kick.",
  },
  {
    category: "Product & Nutrition",
    tag: "Clean Label",
    question: "Are the spices and seasonings 100% natural without MSG or palm oil?",
    answer:
      "Yes — every batch of Modern Spicy Makhana is roasted oil-free and seasoned cleanly with real Indian spices and mineral salt. We never use hydrogenated palm oil, synthetic food dyes, artificial flavor enhancers, or MSG.",
  },
  {
    category: "Product & Nutrition",
    tag: "Nutrition",
    question: "Is Modern Spicy Makhana healthier than fried chips and namkeen?",
    answer:
      "Per 100g, Modern Spicy Makhana provides roughly 356 kcal, 9.5g plant protein, and only 1.8g fat compared to 30g+ fat in deep-fried potato chips. It delivers satisfying crunch and spice heat with zero trans fats.",
  },
  {
    category: "Product & Nutrition",
    tag: "Serving Ideas",
    question: "How can I enjoy Modern Spicy Makhana at work or home?",
    answer:
      "Eat it straight out of the zip pouch with evening tea or coffee, pack a handful for pre/post-gym snacks or road trips, or scatter over tomato soup and warm salads as a high-protein crunchy crouton swap.",
  },
  {
    category: "Storage & Orders",
    tag: "Pack Sizes",
    question: "Which pack weights and bulk order options are available?",
    answer:
      "You can shop Modern Spicy Makhana in resealable 250gm and 500gm pouches above with multi-pack tier discounts, or request corporate pantry cartons and wholesale bulk quantities via our Contact Us page.",
  },
  {
    category: "Storage & Orders",
    tag: "Shelf Life",
    question: "What is the shelf life and best storage method?",
    answer:
      "Sealed below 5% moisture in multi-layer barrier pouches, unopened packs stay fresh for 12 months. After opening, press out excess air, zip tightly closed, and keep in a cool, dry place away from moisture.",
  },
  {
    category: "Storage & Orders",
    tag: "Crispness Tip",
    question: "How can I restore crunch if humidity softens left-open makhana?",
    answer:
      "Because authentic oil-free fox nuts have an airy porous crumb, humid monsoon air can slightly soften exposed pieces. Warm-tossing them in a dry heavy pan on low flame for 60 seconds restores fresh crunch immediately.",
  },
  {
    category: "Storage & Orders",
    tag: "Delivery & B2B",
    question: "How long does delivery take across India?",
    answer:
      "Retail orders ship pan-India with an estimated 2–4 day delivery window and free shipping above ₹999. Multi-pack quantity tiers unlock automatic extra percentage savings directly in the buy box above.",
  },
];

const faqCategories = ["All", "Product & Nutrition", "Storage & Orders"];

function sanitizeModernName(rawName) {
  if (!rawName || typeof rawName !== "string") return "Modern Spicy Makhana";
  if (/modern\s*(savory(\s*flavors?)?|flavored)?\s*makhana/i.test(rawName)) {
    return "Modern Spicy Makhana";
  }
  return rawName.trim();
}

export default function ModernSpicyMakhanaPage() {
  const router = useRouter();
  const [active, setActive] = useState(DEFAULT_MODERN_SPICY_IMAGES[0]);
  const [activeInfoTab, setActiveInfoTab] = useState("description");
  const [faqCategory, setFaqCategory] = useState("All");
  const [openIndex, setOpenIndex] = useState(0);
  const [product, setProduct] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [images, setImages] = useState(DEFAULT_MODERN_SPICY_IMAGES);
  const [wish, setWish] = useState(false);

  const basePrice = selectedVariant?.price || 0;
  const productDiscount = product?.discount || 0;

  const sortedTiers = product?.tieredDiscounts
    ? [...product.tieredDiscounts].sort((a, b) => a.qty - b.qty)
    : [];

  const matchedTier = product?.tieredDiscounts
    ?.filter((t) => quantity >= t.qty)
    ?.sort((a, b) => b.qty - a.qty)[0];

  const tierDiscount = matchedTier?.discount || 0;
  const totalDiscount = productDiscount + tierDiscount;

  const discountedPrice = Math.round(
    basePrice - (basePrice * totalDiscount) / 100
  );
  const totalPrice = discountedPrice * quantity;

  const nextTier = sortedTiers.find((t) => t.qty > quantity);
  const isMaxDiscount = sortedTiers.length > 0 && !nextTier;

  const displayTitle = sanitizeModernName(product?.name);
  const titleWords = displayTitle.split(/\s+/);
  const titleAccent = titleWords.length > 1 ? titleWords.pop() : "";
  const titleLead = titleWords.join(" ");

  const cleanDescription =
    product?.description
      ?.replace(/modern savory(\s*flavors?)?|modern flavored/gi, "Modern Spicy")
      ?.trim() ||
    "Slow-roasted crisp lotus seeds infused with bold Indian spices — packed with plant protein, fiber, and wholesome crunch for guilt-free snacking.";

  const currentTabData =
    productDetailTabs.find((t) => t.id === activeInfoTab) || productDetailTabs[0];

  const filteredFaqs =
    faqCategory === "All"
      ? faqs
      : faqs.filter((item) => item.category === faqCategory);

  const handleFaqCategoryChange = (category) => {
    setFaqCategory(category);
    setOpenIndex(0);
  };

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const isProductInStock = hasProductStock(product, selectedVariant);

  const handleAction = async (type) => {
    if (!isProductInStock) return;

    try {
      const item = {
        docId: product.docId,
        name: displayTitle,
        mainImage: active || DEFAULT_MODERN_SPICY_IMAGES[0],
        selectedWeight: selectedVariant?.label || "Default",
        price: Number(basePrice),
        qty: Number(quantity),
        tieredDiscounts: product?.tieredDiscounts || product?.buyMoreSaveMore || [],
      };

      if (type === "cart") {
        await addItemToCart(item);
        toast.success("Added to cart successfully!");
        return;
      }

      if (type === "buyNow") {
        const checkoutPayload = {
          items: [item],
          checkoutSource: "buyNow",
        };

        sessionStorage.setItem(
          "directCheckoutItem",
          JSON.stringify(checkoutPayload)
        );

        toast.success("Redirecting to checkout...");
        router.push("/cart");
      }
    } catch (error) {
      console.log("Action Execution Failure:", error);
      toast.error("Something went wrong");
    }
  };

  const handleWishlist = async () => {
    try {
      if (!product?.docId) return;

      if (wish) {
        await removeFromWishlist(product.docId);
        setWish(false);
        toast.info("Removed from wishlist");
        return;
      }

      const wishlistItems = await new Promise((resolve) => {
        const unsub = subscribeWishlist((items) => {
          resolve(items);
          unsub();
        });
      });

      const alreadyExists = wishlistItems.some(
        (item) => String(item.id) === String(product.docId)
      );

      if (alreadyExists) {
        toast.info("Already in wishlist");
        setWish(true);
        return;
      }

      await addToWishlist({
        id: product.docId,
        docId: product.docId,
        title: displayTitle,
        description: cleanDescription,
        image: active || DEFAULT_MODERN_SPICY_IMAGES[0],
        mainImage: active || DEFAULT_MODERN_SPICY_IMAGES[0],
        variants: product.variants || [],
        tieredDiscounts:
          product.tieredDiscounts || product.buyMoreSaveMore || [],
        stock: product.inStock ?? true,
        rating: product.rating || 4.9,
        price: Number(basePrice || 0),
      });

      setWish(true);
      toast.success("Added to wishlist");
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  useEffect(() => {
    if (!product?.docId) return;

    const checkWishlist = (items) => {
      const exists = items.some(
        (i) => String(i.id) === String(product.docId)
      );
      setWish(!!exists);
    };

    const unsub = subscribeWishlist(checkWishlist);
    return () => unsub && unsub();
  }, [product?.docId]);

  useEffect(() => {
    AOS.init({ duration: 900, once: true, easing: "ease-out-cubic" });
  }, []);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const snapshot = await getDocs(collection(db, "products"));
        const data = snapshot.docs.map((docItem) => ({
          docId: docItem.id,
          ...docItem.data(),
        }));

        const modernProduct = data.find(
          (p) =>
            p.category?.toLowerCase() === "modern-spicy-makhana" ||
            p.category?.toLowerCase() === "modern-makhana" ||
            (p.name || "").toLowerCase().includes("modern")
        );

        if (modernProduct) {
          setProduct(modernProduct);
          setImages(DEFAULT_MODERN_SPICY_IMAGES);
          setActive(DEFAULT_MODERN_SPICY_IMAGES[0]);

          if (modernProduct?.variants && modernProduct.variants.length > 0) {
            setSelectedVariant(modernProduct.variants[0]);
          }
        }
      } catch (error) {
        console.error("Firebase Product Error:", error);
        toast.error("Failed to load product");
      }
    };

    fetchProduct();
  }, []);

  return (
    <main className="min-h-screen w-full bg-[#FFF8EF] text-[#2D1B16] font-sans overflow-x-clip">
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="light"
      />

      {/* FIRST SECTION: GALLERY, BUY BOX & TRUST HIGHLIGHTS */}
      <section
        className="relative w-full py-6 sm:py-7 lg:py-8 px-4 sm:px-6 lg:px-8 border-b border-[#DECBB3] overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #F6E0CB 0%, #FBF5EA 46%, #F4E7D4 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#EFC9A2]/45 blur-3xl z-0"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute -bottom-24 right-0 w-96 h-96 rounded-full bg-[#EAD3B5]/40 blur-3xl z-0"
        />
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 xl:gap-7 items-center">
            {/* LEFT SIDE: THUMBNAIL RAIL + BALANCED SQUARE MAIN IMAGE */}
            <div className="xl:col-span-6">
              <div className="max-w-[600px] mx-auto xl:ml-auto xl:mr-0 w-full flex flex-col-reverse min-[520px]:flex-row gap-3 min-[520px]:gap-3.5 items-stretch min-[520px]:items-center">
                {/* 4 Vertical Thumbnails */}
                <div className="min-[520px]:w-[82px] lg:w-[88px] xl:w-[98px] shrink-0 grid grid-cols-4 min-[520px]:grid-cols-1 gap-2.5 min-[520px]:gap-3">
                  {images.slice(0, 4).map((img, i) => {
                    const isActiveThumb = active === img;
                    return (
                      <button
                        type="button"
                        key={i}
                        onClick={() => setActive(img)}
                        aria-label={`View product angle ${i + 1}`}
                        className={`relative aspect-square rounded-xl overflow-hidden bg-[#FFFFFF] border transition-all duration-200 cursor-pointer p-0.5 ${
                          isActiveThumb
                            ? "border-[#8E3B0E] ring-2 ring-[#E5A93B]/45 shadow-sm"
                            : "border-[#E6D3BC] hover:border-[#C78F52]"
                        }`}
                      >
                        <div className="relative w-full h-full rounded-[9px] overflow-hidden bg-[#FAF1E4]">
                          <Image
                            src={img}
                            alt={`Modern Spicy Makhana view ${i + 1}`}
                            fill
                            unoptimized
                            sizes="100px"
                            className="object-cover object-center"
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Main Square White-Framed Photo */}
                <div className="flex-1 bg-[#FFFFFF] p-2.5 rounded-[24px] border border-[#E6D3BC] shadow-[0_16px_38px_rgba(92,34,8,0.09)]">
                  <div className="relative aspect-square w-full rounded-[18px] overflow-hidden bg-[#FAF1E4]">
                    <Image
                      src={active || DEFAULT_MODERN_SPICY_IMAGES[0]}
                      alt={displayTitle}
                      fill
                      priority
                      unoptimized
                      sizes="(max-width: 1024px) 84vw, 500px"
                      className="object-cover object-center transition-all duration-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE: ESPRESSO PRICE BAR, PACK SELECTOR, INLINE PILLS & 5 BADGES */}
            <div className="xl:col-span-6">
              <div className="max-w-[575px] mx-auto xl:ml-0 xl:mr-auto w-full space-y-3 sm:space-y-3.5">
                {/* Badge + Rating + Wishlist */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#F6EBDD] border border-[#E6D3BC] text-[10px] sm:text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#762B18]">
                        Signature Spiced Range
                      </span>

                      <div className="flex items-center gap-1.5">
                        <div
                          className="flex items-center gap-0.5"
                          aria-label="Rated 4.9 out of 5"
                        >
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={13}
                              className="fill-[#E5A93B] text-[#E5A93B]"
                            />
                          ))}
                        </div>
                        <span className="text-[12px] font-bold text-[#2D1B16]">
                          4.9/5
                        </span>
                        <span className="text-[11.5px] text-[#75665D]">
                          (980+ Reviews)
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleWishlist}
                      aria-label={wish ? "Remove from wishlist" : "Add to wishlist"}
                      title={wish ? "Remove from wishlist" : "Add to wishlist"}
                      className="w-8 h-8 rounded-full bg-[#FFFFFF] hover:bg-[#FFF2F0] border border-[#E6D3BC] hover:border-[#B94720] flex items-center justify-center shrink-0 transition-all duration-200 cursor-pointer shadow-2xs"
                    >
                      <Heart
                        size={15}
                        strokeWidth={1.9}
                        className={`transition-colors ${
                          wish ? "fill-[#E61E25] text-[#E61E25]" : "text-[#5E4A3E]"
                        }`}
                      />
                    </button>
                  </div>

                  <h1 className="font-serif text-[28px] sm:text-[34px] lg:text-[36px] font-bold text-[#2D1B16] tracking-tight leading-[1.08]">
                    {titleLead}{" "}
                    {titleAccent && (
                      <span className="italic text-[#8E3B0E]">{titleAccent}</span>
                    )}
                  </h1>

                  <p className="text-[13px] sm:text-[13.5px] text-[#5E4A3E] leading-snug">
                    {cleanDescription}
                  </p>
                </div>

                {/* Signature Dark-Espresso Price + Bulk Discount Card */}
                <div
                  className="rounded-2xl px-4 sm:px-5 py-3 sm:py-3.5 text-[#FFFFFF] shadow-[0_12px_28px_rgba(92,34,8,0.18)] grid grid-cols-1 min-[520px]:grid-cols-12 gap-2.5 min-[520px]:gap-0 items-center divide-y divide-[#FFFFFF]/15 min-[520px]:divide-y-0 min-[520px]:divide-x min-[520px]:divide-[#FFFFFF]/20"
                  style={{
                    background:
                      "linear-gradient(105deg, #5C2208 0%, #6D290B 55%, #551E06 100%)",
                  }}
                >
                  <div className="min-[520px]:col-span-6 min-[520px]:pr-4 pb-2 min-[520px]:pb-0">
                    <span className="block text-[11px] text-[#F6EBDD]/85 font-medium">
                      Price per pack
                    </span>
                    <div className="flex items-center flex-wrap gap-2 mt-0.5">
                      <span className="font-serif text-[26px] sm:text-[30px] font-bold text-[#FFFFFF] leading-none">
                        {basePrice > 0 ? `₹${discountedPrice}` : "—"}
                      </span>

                      {totalDiscount > 0 && basePrice > 0 && (
                        <>
                          <span className="text-[14px] line-through font-medium text-[#F6EBDD]/60">
                            ₹{basePrice}
                          </span>
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#FFE4B5] text-[#4A2511] text-[10.5px] font-bold tracking-wide">
                            {totalDiscount}% OFF
                          </span>
                        </>
                      )}

                      {quantity > 1 && basePrice > 0 && (
                        <span className="text-[11.5px] text-[#F6BD35] font-semibold">
                          (Total: ₹{totalPrice})
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="min-[520px]:col-span-6 min-[520px]:pl-4 pt-2 min-[520px]:pt-0 flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-full bg-[#FFFFFF]/12 border border-[#F6BD35]/35 text-[#F6BD35] flex items-center justify-center shrink-0">
                      <Gift size={16} strokeWidth={1.8} />
                    </span>
                    <div className="min-w-0">
                      {sortedTiers.length > 0 ? (
                        isMaxDiscount ? (
                          <>
                            <span className="block text-[10.5px] text-[#F6EBDD]/85">
                              Tier Savings Unlocked
                            </span>
                            <span className="block text-[14px] font-bold text-[#F6BD35]">
                              Max {totalDiscount}% OFF
                            </span>
                          </>
                        ) : (
                          nextTier && (
                            <>
                              <span className="block text-[11px] text-[#F6EBDD]/85">
                                Add {nextTier.qty - quantity} more for
                              </span>
                              <span className="block text-[14px] font-bold text-[#FFFFFF] leading-tight">
                                {nextTier.discount}% OFF
                              </span>
                            </>
                          )
                        )
                      ) : (
                        <>
                          <span className="block text-[11px] text-[#F6EBDD]/85">
                            Direct Farm Freshness
                          </span>
                          <span className="block text-[13.5px] font-bold text-[#FFFFFF] leading-tight">
                            Slow Roasted Daily
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Select Pack Size */}
                {product?.variants && product.variants.length > 0 && (
                  <div>
                    <span className="block text-[12px] font-semibold text-[#5E4A3E] mb-1.5">
                      Select Pack Size
                    </span>
                    <div
                      className={`grid gap-2.5 ${
                        product.variants.length <= 2
                          ? "grid-cols-2"
                          : product.variants.length === 3
                          ? "grid-cols-2 min-[480px]:grid-cols-3"
                          : "grid-cols-2 min-[520px]:grid-cols-4"
                      }`}
                    >
                      {product.variants.map((variant, index) => {
                        const isSelected = selectedVariant?.label === variant.label;
                        return (
                          <button
                            type="button"
                            key={index}
                            onClick={() => {
                              setSelectedVariant(variant);
                              setQuantity(1);
                            }}
                            className={`px-3.5 py-2 rounded-xl border text-left transition-all duration-200 cursor-pointer ${
                              isSelected
                                ? "border-[#5C2208] bg-[#5C2208] text-[#FFFFFF] shadow-[0_6px_16px_rgba(92,34,8,0.16)]"
                                : "border-[#E6D3BC] bg-[#FFFFFF] text-[#2D1B16] hover:border-[#B94720]"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[12.5px] font-bold leading-tight truncate">
                                {variant.label}
                              </span>
                              {isSelected && (
                                <span className="w-4 h-4 rounded-full bg-[#F6EBDD] text-[#5C2208] flex items-center justify-center shrink-0">
                                  <Check size={10} strokeWidth={3} />
                                </span>
                              )}
                            </div>
                            {variant.price ? (
                              <span
                                className={`block text-[11px] mt-0.5 font-medium ${
                                  isSelected ? "text-[#F6EBDD]/90" : "text-[#75665D]"
                                }`}
                              >
                                ₹{variant.price}
                              </span>
                            ) : null}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Inline Quantity + Add to Cart + Buy Now Row */}
                <div>
                  <span className="block text-[12px] font-semibold text-[#5E4A3E] mb-1.5">
                    Quantity
                  </span>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="inline-flex items-center bg-[#FFFFFF] border border-[#E6D3BC] rounded-full p-1 h-10 shrink-0 shadow-2xs">
                      <button
                        type="button"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        aria-label="Decrease quantity"
                        className="w-8 h-8 rounded-full hover:bg-[#FAF1E4] text-[#5E4A3E] flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <Minus size={13} strokeWidth={2.2} />
                      </button>
                      <span className="w-7 text-center text-[13.5px] font-bold text-[#2D1B16]">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity(quantity + 1)}
                        aria-label="Increase quantity"
                        className="w-8 h-8 rounded-full hover:bg-[#FAF1E4] text-[#5E4A3E] flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <Plus size={13} strokeWidth={2.2} />
                      </button>
                    </div>

                    {!isProductInStock ? (
                      <button
                        type="button"
                        disabled
                        className="flex-1 min-w-[200px] h-10 rounded-full bg-[#EFECE8] border border-[#DFD8CE] text-[#75665D] font-semibold text-[13px] cursor-not-allowed px-5"
                      >
                        {product ? "Currently Out Of Stock" : "Loading Availability..."}
                      </button>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => handleAction("cart")}
                          className="flex-1 min-w-[130px] h-10 rounded-full bg-[#FFFFFF] hover:bg-[#FAF1E4] border border-[#DFC4A6] hover:border-[#8E3B0E] text-[#2D1B16] flex items-center justify-center gap-2 font-semibold text-[13px] px-4 transition-all duration-200 cursor-pointer"
                        >
                          <ShoppingCart size={14} strokeWidth={2} className="text-[#8E3B0E]" />
                          <span>Add to Cart</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleAction("buyNow")}
                          className="flex-1 min-w-[120px] h-10 rounded-full bg-gradient-to-r from-[#A63F14] to-[#B94720] hover:from-[#8C330E] hover:to-[#A13A17] text-[#FFFFFF] flex items-center justify-center gap-2 font-semibold text-[13px] px-4 shadow-[0_8px_18px_rgba(166,63,20,0.24)] transition-all duration-200 cursor-pointer"
                        >
                          <Zap size={14} strokeWidth={2} className="text-[#F6BD35]" />
                          <span>Buy Now</span>
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {/* Delivery & Bulk Wholesale Strip */}
                <div className="rounded-2xl bg-[#FAF2E7] border border-[#EADBC8] grid grid-cols-1 min-[560px]:grid-cols-2 divide-y min-[560px]:divide-y-0 min-[560px]:divide-x divide-[#E6D3BC]">
                  <div className="px-3.5 py-2.5 flex items-center gap-2.5">
                    <Truck size={18} strokeWidth={1.7} className="text-[#8E3B0E] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[12px] font-bold text-[#2D1B16] leading-tight">
                        Estimated Delivery: 2–4 Days
                      </p>
                      <p className="text-[10.5px] text-[#75665D] mt-0.5 truncate">
                        Free Shipping on orders above ₹999
                      </p>
                    </div>
                  </div>

                  <Link
                    href="/contact-us"
                    className="px-3.5 py-2.5 flex items-center gap-2.5 hover:bg-[#F5E9DA]/60 transition-colors rounded-b-2xl min-[560px]:rounded-b-none min-[560px]:rounded-r-2xl group"
                  >
                    <Package size={18} strokeWidth={1.7} className="text-[#8E3B0E] shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="text-[12px] font-bold text-[#2D1B16] group-hover:text-[#8E3B0E] transition-colors leading-tight">
                        Bulk &amp; Wholesale Enquiry
                      </p>
                      <p className="text-[10.5px] text-[#75665D] mt-0.5 truncate">
                        Custom orders, MOQ &amp; distribution support
                      </p>
                    </div>
                    <ArrowRight
                      size={13}
                      className="text-[#8E3B0E] shrink-0 group-hover:translate-x-0.5 transition-transform"
                    />
                  </Link>
                </div>

                {/* 5 Square Nutrition Highlight Tiles */}
                <div className="grid grid-cols-2 min-[380px]:grid-cols-3 min-[560px]:grid-cols-5 gap-2 pt-0.5">
                  {buyBoxTrustTiles.map((item) => {
                    const TileIcon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className="rounded-xl bg-[#F4EAD9]/80 border border-[#EADBC8] py-2.5 px-1.5 flex flex-col items-center justify-center text-center gap-1"
                      >
                        <TileIcon size={16} strokeWidth={1.75} className="text-[#8E3B0E]" />
                        <span className="text-[10.5px] font-semibold text-[#2D1B16] leading-tight">
                          {item.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: TABBED PRODUCT OVERVIEW CARD */}
      <section
        className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#E2CEB4]"
        style={{
          background: "linear-gradient(180deg, #EFE0CB 0%, #F7EBDC 100%)",
        }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="bg-[#FFFFFF] border border-[#E2CEB4] rounded-[24px] shadow-[0_18px_42px_rgba(92,34,8,0.09)] overflow-hidden">
            {/* Interactive Tab Strip */}
            <div className="px-4 pt-4 sm:px-7 sm:pt-5 border-b border-[#EFE3D4] flex flex-wrap gap-1.5 sm:gap-2 bg-[#FFFFFF]">
              {productDetailTabs.map((tab) => {
                const isSelected = activeInfoTab === tab.id;
                return (
                  <button
                    type="button"
                    key={tab.id}
                    onClick={() => setActiveInfoTab(tab.id)}
                    className={`px-4 sm:px-5 py-2.5 rounded-t-xl text-[12.5px] sm:text-[13px] transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-[#5C2208] text-[#FFFFFF] font-semibold shadow-2xs"
                        : "bg-[#F6EFE6] hover:bg-[#EFE2D3] text-[#4E3B30] font-medium"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tab Content & Wooden Makhana Bowl Grid */}
            <div className="p-6 sm:p-8 lg:py-9 lg:pl-8 lg:pr-5 grid grid-cols-1 lg:grid-cols-12 xl:grid-cols-[minmax(0,1.38fr)_minmax(0,0.9fr)_260px] gap-6 sm:gap-7 items-center">
              <div className="lg:col-span-7 xl:col-span-1 space-y-3">
                <h2 className="font-serif text-[21px] sm:text-[24px] font-bold text-[#2D1B16]">
                  {currentTabData.heading}
                </h2>
                <p className="text-[13.5px] sm:text-[14.5px] text-[#4E3B30] leading-relaxed">
                  {currentTabData.body}
                </p>
                {currentTabData.secondaryNote && (
                  <p className="text-[13px] sm:text-[13.5px] text-[#6B5649] leading-relaxed">
                    {currentTabData.secondaryNote}
                  </p>
                )}

                {currentTabData.facts.length > 0 && (
                  <div className="grid grid-cols-2 min-[560px]:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-2.5 pt-2">
                    {currentTabData.facts.map((fact) => (
                      <div
                        key={fact.label}
                        className="rounded-xl bg-[#FAF2E7] border border-[#EADBC8] px-3 py-2.5"
                      >
                        <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#8E3B0E]">
                          {fact.label}
                        </span>
                        <span className="block font-serif text-[13.5px] sm:text-[14.5px] font-bold text-[#2D1B16] mt-0.5 leading-snug">
                          {fact.value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="lg:col-span-5 xl:col-span-1">
                <div className="bg-[#FAF1E4] border border-[#EADBC8] rounded-2xl p-4 sm:p-5">
                  <h3 className="font-sans text-[13.5px] font-bold text-[#762B18] mb-3.5">
                    Key Highlights
                  </h3>
                  <ul className="space-y-2.5">
                    {currentTabData.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-2.5 text-[12.5px] sm:text-[13px] font-medium text-[#2D1B16]"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#B94720]/15 text-[#B94720] flex items-center justify-center shrink-0">
                          <Check size={12} strokeWidth={2.5} />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="hidden xl:flex xl:col-span-1 items-center justify-center">
                <Image
                  src="/modern-spicy-overview-bowl.png"
                  alt="Slow-roasted Nirvana Nuts Modern Spicy Makhana served in a carved wooden bowl"
                  width={877}
                  height={723}
                  unoptimized
                  className="w-full max-w-[240px] xl:max-w-[280px] h-auto object-contain select-none mix-blend-multiply"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: WHY CHOOSE MODERN SPICY MAKHANA (DARK ROASTED COCOA & GOLD) */}
      <section
        className="relative py-14 sm:py-18 lg:py-20 px-4 sm:px-6 lg:px-8 border-b border-[#6A351A] overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, #4A1E09 0%, #3E1807 58%, #52220B 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-[#F6BD35]/10 blur-3xl z-0"
        />
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12" data-aos="fade-up">
            <div className="inline-flex items-center justify-center gap-3 mb-2.5">
              <span className="h-px w-10 sm:w-14 bg-[#F6BD35]/60" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F6BD35]">
                Pure Spice &amp; Crunch
              </span>
              <span className="h-px w-10 sm:w-14 bg-[#F6BD35]/60" />
            </div>

            <h2 className="font-serif text-[28px] sm:text-[36px] lg:text-[40px] font-bold text-[#FFFFFF] tracking-tight leading-tight">
              Why Choose{" "}
              <span className="italic text-[#F6BD35]">Modern Spicy Makhana?</span>
            </h2>

            <p className="mt-3 text-[13.5px] sm:text-[15px] text-[#F6EBDD]/85 leading-relaxed">
              From direct Mithila lotus pond sourcing to oil-free slow roasting and clean Indian spices — every handful delivers honest taste without compromise.
            </p>
          </div>

          <div className="grid grid-cols-1 min-[560px]:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
            {featureHighlights.map((item, idx) => {
              const FeatIcon = item.icon;
              return (
                <div
                  key={item.title}
                  data-aos="fade-up"
                  data-aos-delay={idx * 60}
                  className="bg-[#FFFFFF]/8 backdrop-blur-sm border border-[#F6BD35]/22 rounded-[22px] p-5 sm:p-6 shadow-[0_14px_32px_rgba(18,6,1,0.24)] hover:bg-[#FFFFFF]/12 hover:border-[#F6BD35]/60 hover:-translate-y-0.5 transition-all duration-300 group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="w-11 h-11 rounded-full bg-[#F6BD35]/15 border border-[#F6BD35]/35 text-[#F6BD35] group-hover:bg-[#F6BD35] group-hover:text-[#2D1B16] flex items-center justify-center transition-colors duration-300">
                        <FeatIcon size={19} strokeWidth={1.85} />
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FFFFFF]/10 border border-[#F6BD35]/20 text-[10px] font-semibold uppercase tracking-wider text-[#F6BD35]">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="font-serif text-[18px] font-bold text-[#FFFFFF] mb-2 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[13px] text-[#F6EBDD]/88 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-[#F6BD35]/15 flex items-center justify-between text-[11px] font-semibold text-[#F6BD35]">
                    <span>{item.footerLabel}</span>
                    <span className="w-5 h-[2px] rounded-full bg-[#F6BD35]/70 group-hover:w-8 transition-all duration-300" />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 sm:mt-10 rounded-2xl bg-[#FFFFFF]/7 border border-[#F6BD35]/22 px-5 py-4 flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-[12.5px] sm:text-[13px] text-[#F6EBDD]">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#F6BD35]" />
                Real Indian Spice Blends
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#F6BD35]" />
                Oil-Free Slow Roasting
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#F6BD35]" />
                Batch Moisture Tested (&lt; 5%)
              </span>
            </div>

            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#F6BD35] hover:bg-[#e5aa25] text-[#2D1B16] text-[12.5px] font-bold transition-colors shrink-0"
            >
              <span>Bulk &amp; Wholesale Quotes</span>
              <ArrowRight size={14} strokeWidth={2.2} />
            </Link>
          </div>
        </div>
      </section>

      {/* EXPLORE OTHER FLAVORS */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-[#FFFDF9] border-b border-[#E8D9C7]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-7 sm:mb-8" data-aos="fade-up">
            <div className="inline-flex items-center justify-center gap-3 mb-2">
              <span className="h-px w-8 sm:w-12 bg-[#D4A45A]" />
              <span className="text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-[#762B18]">
                Complete Range
              </span>
              <span className="h-px w-8 sm:w-12 bg-[#D4A45A]" />
            </div>

            <h2 className="font-serif text-[26px] sm:text-[32px] lg:text-[34px] font-bold text-[#2D1B16] tracking-tight">
              Explore More{" "}
              <span className="italic text-[#8E3B0E]">Products</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 min-[540px]:grid-cols-2 xl:grid-cols-4 gap-3.5 sm:gap-4">
            {relatedFlavors.map((item, idx) => (
              <div
                key={item.name}
                data-aos="fade-up"
                data-aos-delay={idx * 60}
                className="group bg-[#FFFDF8] border border-[#E6D3BC] rounded-[18px] p-2.5 shadow-[0_6px_18px_rgba(92,34,8,0.05)] hover:border-[#C78F52] hover:shadow-[0_12px_26px_rgba(92,34,8,0.09)] transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-square rounded-[13px] overflow-hidden bg-[#FAF1E4]">
                  <Image
                    src={item.img}
                    alt={item.name}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 220px"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                <div className="px-2 pt-3 pb-1.5 flex flex-col flex-1">
                  <h3 className="font-serif text-[15.5px] font-bold text-[#2D1B16] leading-snug">
                    {item.name}
                  </h3>
                  <p className="text-[11.5px] text-[#5E4A3E] mt-1 leading-relaxed flex-1">
                    {item.desc}
                  </p>
                  <Link
                    href={item.link}
                    className={`mt-3 w-full py-2 px-3 rounded-full text-[12px] font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 ${
                      item.current
                        ? "bg-[#F6EBDD] border border-[#DFC4A6] text-[#762B18]"
                        : "bg-[#762B18] hover:bg-[#5C2208] text-[#FFFFFF]"
                    }`}
                  >
                    <span>{item.current ? "Viewing Now" : "Explore Product"}</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VERIFIED CUSTOMER REVIEWS */}
      <section
        className="py-12 sm:py-16 px-4 sm:px-6 lg:px-10 border-b border-[#DECBB3]"
        style={{
          background: "linear-gradient(180deg, #EFE0CB 0%, #F7EBDC 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10" data-aos="fade-up">
            <div>
              <div className="inline-flex items-center gap-3 mb-2">
                <span className="w-8 h-[2.5px] rounded-full bg-[#D4A45A]" />
                <span className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#762B18]">
                  Customer Reviews
                </span>
              </div>
              <h2 className="font-serif text-[28px] sm:text-[36px] font-bold text-[#2D1B16] tracking-tight">
                Loved by Healthy{" "}
                <span className="italic text-[#8E3B0E]">Snack Lovers</span>
              </h2>
            </div>

            <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#FAF2E7] border border-[#EADBC8] self-start lg:self-end">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className="fill-[#E5A93B] text-[#E5A93B]"
                  />
                ))}
              </div>
              <span className="text-[13px] font-bold text-[#2D1B16]">
                4.9 / 5
              </span>
              <span className="text-[12px] text-[#75665D]">
                (980+ Reviews)
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {customerReviews.map((item, index) => (
              <div
                key={item.name}
                data-aos="fade-up"
                data-aos-delay={index * 70}
                className="bg-[#FFFFFF] border border-[#E2CEB4] rounded-[22px] p-6 shadow-[0_10px_26px_rgba(92,34,8,0.07)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          className="fill-[#E5A93B] text-[#E5A93B]"
                        />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#EEF7E6] text-[#4C731D] text-[11px] font-semibold">
                      <CheckCircle2 size={11} />
                      Verified Buyer
                    </span>
                  </div>

                  <p className="text-[13.5px] text-[#4E3B30] leading-relaxed italic">
                    &ldquo;{item.review}&rdquo;
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E8D9C7] flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-[#8E3B0E] text-[#FFFFFF] font-serif font-bold text-[14px] flex items-center justify-center shrink-0">
                    {item.initial}
                  </span>
                  <div>
                    <p className="font-serif text-[15px] font-bold text-[#2D1B16] leading-tight">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-[#75665D]">
                      Modern Spicy Customer
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS */}
      <section className="relative bg-[#FFF9F2] py-10 sm:py-12 px-4 sm:px-6 lg:px-8 border-b border-[#E8D9C7] overflow-x-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#F6BD35]/10 blur-3xl z-0"
        />

        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-6 sm:mb-7" data-aos="fade-up">
            <div className="inline-flex items-center justify-center gap-3 mb-2">
              <span className="h-px w-8 sm:w-12 bg-[#D4A45A]" />
              <span className="text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-[#762B18]">
                Got Questions?
              </span>
              <span className="h-px w-8 sm:w-12 bg-[#D4A45A]" />
            </div>

            <h2 className="font-serif text-[26px] sm:text-[32px] lg:text-[34px] font-bold tracking-tight text-[#2D1B16]">
              Frequently Asked{" "}
              <span className="text-[#762B18]">Questions</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 mb-5 sm:mb-6">
            {faqCategories.map((cat) => {
              const isSelected = faqCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleFaqCategoryChange(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-[12px] sm:text-[12.5px] font-semibold border transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-[#762B18] border-[#762B18] text-[#FFFFFF] shadow-[0_6px_14px_rgba(118,43,24,0.18)]"
                      : "bg-[#FFFFFF]/90 border-[#E8D9C7] text-[#5E4A3E] hover:border-[#B94720]/55 hover:text-[#762B18]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="space-y-2.5 sm:space-y-3">
            {filteredFaqs.map((faq, index) => {
              const isOpen = openIndex === index;
              const numLabel = String(index + 1).padStart(2, "0");

              return (
                <div
                  key={faq.question}
                  className={`rounded-2xl border overflow-hidden transition-all duration-300 ${
                    isOpen
                      ? "bg-[#FFFFFF] border-[#B94720]/70 shadow-[0_12px_26px_rgba(118,43,24,0.08)]"
                      : "bg-[#FFFFFF]/90 border-[#E8D9C7] hover:border-[#B94720]/50 hover:bg-[#FFFFFF]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-3.5 text-left px-4 py-3.5 sm:px-5 sm:py-3.5 cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-7 h-7 rounded-lg text-[11.5px] font-bold flex items-center justify-center shrink-0 transition-colors duration-300 ${
                          isOpen
                            ? "bg-[#762B18] text-[#FFFFFF]"
                            : "bg-[#F6EBDD] text-[#8E3B0E] border border-[#E8D5C1]"
                        }`}
                      >
                        {numLabel}
                      </span>
                      <span className="font-sans text-[14px] sm:text-[15px] font-semibold text-[#2D1B16] tracking-[-0.01em] leading-snug">
                        {faq.question}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-[10.5px] font-medium border transition-colors ${
                          isOpen
                            ? "bg-[#F6EBDD] border-[#DFC4A6] text-[#762B18]"
                            : "bg-[#FFF8EF] border-[#EBD8C3] text-[#75665D]"
                        }`}
                      >
                        {faq.tag}
                      </span>

                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                          isOpen
                            ? "bg-[#762B18] text-[#FFFFFF] rotate-45"
                            : "bg-[#FFF8EF] border border-[#E8D9C7] text-[#75665D]"
                        }`}
                      >
                        <Plus size={13} strokeWidth={2.2} />
                      </span>
                    </div>
                  </button>

                  <div
                    className={`transition-all duration-300 ease-in-out overflow-hidden ${
                      isOpen
                        ? "max-h-[260px] border-t border-[#F0E2D2]"
                        : "max-h-0"
                    }`}
                  >
                    <div className="px-4 py-3.5 sm:px-5 sm:py-4 bg-gradient-to-br from-[#FFFDF9] to-[#F7EBDD]/40">
                      <p className="text-[#5E4A3E] font-normal text-[13px] sm:text-[14px] leading-relaxed pl-3 border-l-2 border-[#E5A922]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org/",
            "@type": "Product",
            name: displayTitle,
            image: [
              "https://www.nirvananuts.in/makhana-product-image/Modern%20Spicy%20Makhana%201st%20image.png",
            ],
            description: cleanDescription,
            brand: {
              "@type": "Brand",
              name: "Nirvana Nuts",
            },
            offers: {
              "@type": "Offer",
              priceCurrency: "INR",
              price: String(discountedPrice || "249"),
              availability: product?.inStock
                ? "https://schema.org/InStock"
                : "https://schema.org/OutOfStock",
              url: "https://www.nirvananuts.in/modern-spicy-makhana",
            },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "980",
            },
          }),
        }}
      />
    </main>
  );
}
