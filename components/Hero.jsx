"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Leaf,
  ShieldCheck,
  Heart,
  Dumbbell,
  ChevronLeft,
  ChevronRight,
  Sprout,
  Layers,
  Zap,
  Package,
} from "lucide-react";
import EverydayLivingBanner from "./EverydayLivingBanner";
import AOS from "aos";
import "aos/dist/aos.css";
import ProductCard from "@/dynamicProductCard/ProductCard";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";
import { toast } from "react-toastify";

const heroTrustItems = [
  { label: "Natural Goodness", type: "leaf" },
  { label: "Farm Sourced", type: "sprout" },
  { label: "Crunchy & Wholesome", type: "lotus" },
  { label: "Quality Assured", type: "shield" },
];

const dryfruits = [
  {
    name: "Plain Classic",
    subtitle: "Crisp & Natural",
    image: "/salted makhana.avif",
    alt: "Plain Classic Makhana healthy roasted fox nuts snack India",
    link: "/plain-makhana",
    iconType: "leaf",
  },
  {
    name: "Modern Spicy",
    subtitle: "Spicy & Flavourful",
    image: "/modern savory flavors makhana.avif",
    alt: "Modern Spicy Makhana flavored fox nuts healthy snack India",
    link: "/modern-spicy-makhana",
    iconType: "bowl",
  },
  {
    name: "Sweet Gourmet",
    subtitle: "Lightly Sweetened",
    image: "/sweet flavors makhana.avif",
    alt: "Sweet Gourmet Makhana healthy fox nuts dessert snack India",
    link: "/sweet-makhana",
    iconType: "cubes",
  },
  {
    name: "Fusion Spicy",
    subtitle: "Bold & Spicy",
    image: "/Fusion.avif",
    alt: "Fusion Spicy Makhana masala fox nuts healthy snack India",
    link: "/fusion-makhana",
    iconType: "chili",
  },
];

const flavorMoods = [
  {
    id: "modern-spicy",
    tabLabel: "Modern Spicy",
    title: "Modern Spicy Collection",
    tagline: "Crisp lotus seeds dusted with bold Indian spices & zesty herb notes.",
    highlightLabel: "Zero Palm Oil",
    crunchScore: 5,
    intensityLabel: "Spice Depth",
    intensityScore: 4,
    href: "/modern-spicy-makhana",
    ctaLabel: "Explore Modern Spicy",
  },
  {
    id: "spicy",
    tabLabel: "Fiery Masala",
    title: "Fusion Spicy Collection",
    tagline: "Slow-roasted kernels glazed in bold smoky spices & fiery masala blends.",
    highlightLabel: "Real Spices",
    crunchScore: 5,
    intensityLabel: "Spice Kick",
    intensityScore: 5,
    href: "/fusion-makhana",
    ctaLabel: "Explore Fusion Spicy",
  },
  {
    id: "sweet",
    tabLabel: "Light Caramel",
    title: "Sweet Gourmet Collection",
    tagline: "Delicate golden-roasted crunch kissed with wholesome caramel sweetness.",
    highlightLabel: "Light Indulgence",
    crunchScore: 5,
    intensityLabel: "Sweetness",
    intensityScore: 4,
    href: "/sweet-makhana",
    ctaLabel: "Explore Sweet Makhana",
  },
];

const faqs = [
  {
    category: "Makhana & Health",
    tag: "Product Guide",
    question: "What is Nirvana Nuts Makhana?",
    answer:
      "Nirvana Nuts Makhana is a premium quality roasted fox nut snack made from carefully sourced lotus seeds. It is light, crunchy, protein-rich, and available in Classic Salted, Modern Spicy, Sweet Gourmet, and Fusion Spicy flavors.",
  },
  {
    category: "Orders & Bulk B2B",
    tag: "20kg Wholesale",
    question: "Do you offer Bulk Whey Protein (20kg)?",
    answer:
      "Yes, we offer high-quality Bulk Whey Protein in 20kg packaging suitable for gyms, supplement brands, and bulk buyers. It contains high protein concentration, excellent mixability, and supports muscle growth and recovery.",
  },
  {
    category: "Makhana & Health",
    tag: "Nutrition",
    question: "What are the benefits of makhana?",
    answer:
      "Makhana is rich in protein, fiber, and antioxidants. It helps in weight loss, improves heart health, and is a perfect healthy snack.",
  },
  {
    category: "Orders & Bulk B2B",
    tag: "Availability",
    question: "Where to buy makhana online in India?",
    answer:
      "You can buy premium makhana online in India from Nirvana Nuts with multiple flavors and fast delivery.",
  },
  {
    category: "Makhana & Health",
    tag: "Clean Eating",
    question: "Is Nirvana Nuts Makhana healthy?",
    answer:
      "Absolutely. Makhana is low in calories, rich in protein, fiber, and antioxidants. It is gluten-free and ideal for weight management, heart health, and healthy snacking.",
  },
  {
    category: "Orders & Bulk B2B",
    tag: "Shipping",
    question: "How long does delivery take?",
    answer:
      "We typically deliver within 3–7 business days across India. Bulk orders may require 5–10 business days depending on quantity and location.",
  },
  {
    category: "Makhana & Health",
    tag: "Lab Tested",
    question: "Are your products natural and safe?",
    answer:
      "Yes. All Nirvana Nuts products are made with premium ingredients, hygienically processed, and quality tested to ensure safety and freshness.",
  },
];

const initialReviews = [
  {
    id: 1,
    name: "Shivam Sharma",
    location: "Delhi, India",
    rating: 5,
    text: "Excellent customer service and top-notch products. Nirvana Nuts has become my go-to brand for healthy snacking.",
  },
  {
    id: 2,
    name: "Soniya Verma",
    location: "Meerut, India",
    rating: 4,
    text: "The Classic Salted Makhana were delicious and fresh. A little more discount on bulk orders would make it perfect.",
  },
  {
    id: 3,
    name: "Sandeep Singh",
    location: "Ghaziabad, India",
    rating: 5,
    text: "Nirvana Nuts is the best! I buy their makhana regularly and the quality is always top-notch — very delicious.",
  },
  {
    id: 4,
    name: "Priya Mehta",
    location: "Noida, India",
    rating: 5,
    text: "Fusion Spicy makhana were fresh and crunchy. Nirvana Nuts never disappoints!",
  },
  {
    id: 5,
    name: "Arjun Malhotra",
    location: "Bengaluru, India",
    rating: 5,
    text: "The Modern Spicy Makhana were perfectly crunchy and fresh. Nirvana Nuts is my trusted brand for healthy office snacks.",
  },
  {
    id: 6,
    name: "Neha Kapoor",
    location: "Pune, India",
    rating: 4,
    text: "I loved the Sweet Gourmet Makhana. Great flavors and guilt-free snacking — will definitely order again!",
  },
  {
    id: 7,
    name: "Rohit Agarwal",
    location: "Jaipur, India",
    rating: 5,
    text: "Premium makhana with amazing taste and quality. Nirvana Nuts delivers farm-fresh products every single time.",
  },
  {
    id: 8,
    name: "Meera Joshi",
    location: "Chennai, India",
    rating: 5,
    text: "The makhana was light, crunchy, and delicious. Perfect for evening snacks and family get-togethers.",
  },
  {
    id: 9,
    name: "Karan Singh",
    location: "Hyderabad, India",
    rating: 4,
    text: "Fusion Spicy Makhana were fresh and packed with flavor. Nirvana Nuts is reliable for premium quality healthy snacks.",
  },
  {
    id: 10,
    name: "Ananya Desai",
    location: "Ahmedabad, India",
    rating: 5,
    text: "I ordered Classic Salted makhana and they were simply amazing. Healthy, tasty, and delivered on time — highly recommended!",
  },
];

const proteinImages = [
  {
    src: "/valley-queen-cutout.png",
    alt: "Valley Queen WPC 80% Instantized 20kg bulk whey protein bag",
    label: "Valley Queen",
  },
  {
    src: "/entc-cutout.png",
    alt: "ENTC Whey Protein Concentrate 80 Instant 20kg commercial bag",
    label: "ENTC WPC 80",
  },
  {
    src: "/sunpro-cutout.png",
    alt: "Sunpro Instant Whey Protein Concentrate WPC 80 20kg bag",
    label: "Sunpro WPC 80",
  },
];

const wheyHighlights = [
  { label: "High Protein Content", iconType: "muscle" },
  { label: "Fast Absorption Formula", iconType: "zap" },
  { label: "Ideal for Bulk & Private Label", iconType: "package" },
  { label: "20kg Commercial Packaging", iconType: "weight" },
];

const Hero = () => {
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const [isHeroPaused, setIsHeroPaused] = useState(false);
  const [heroTouchStartX, setHeroTouchStartX] = useState(null);
  const [activeMood, setActiveMood] = useState("modern-spicy");
  const [activeWheyFeature, setActiveWheyFeature] = useState(0);
  const [proteinSliderIndex, setProteinSliderIndex] = useState(0);
  const [isProteinPaused, setIsProteinPaused] = useState(false);
  const [activeIndices, setActiveIndices] = useState([0]);
  const [faqCategory, setFaqCategory] = useState("All");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviews, setReviews] = useState(initialReviews);
  const [current, setCurrent] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [isReviewPaused, setIsReviewPaused] = useState(false);

  const totalHeroSlides = 2;

  const nextHeroSlide = () => {
    setActiveHeroSlide((prev) => (prev + 1) % totalHeroSlides);
  };

  const prevHeroSlide = () => {
    setActiveHeroSlide((prev) => (prev - 1 + totalHeroSlides) % totalHeroSlides);
  };

  const handleHeroTouchStart = (e) => {
    setHeroTouchStartX(e.touches[0].clientX);
  };

  const handleHeroTouchEnd = (e) => {
    if (heroTouchStartX === null) return;
    const diff = heroTouchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) nextHeroSlide();
      else prevHeroSlide();
    }
    setHeroTouchStartX(null);
  };

  useEffect(() => {
    if (isHeroPaused) return;
    const heroTimer = setInterval(() => {
      setActiveHeroSlide((prev) => (prev + 1) % totalHeroSlides);
    }, 6500);
    return () => clearInterval(heroTimer);
  }, [isHeroPaused]);

  const currentMood =
    flavorMoods.find((mood) => mood.id === activeMood) || flavorMoods[0];

  useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  useEffect(() => {
    if (isProteinPaused) return;
    const timer = setInterval(() => {
      setProteinSliderIndex((prev) => (prev + 1) % proteinImages.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isProteinPaused]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const querySnapshot = await getDocs(collection(db, "products"));
        const data = querySnapshot.docs.map((doc) => ({
          ...doc.data(),
          docId: doc.id,
        }));
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
        toast.error("Failed to load products");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const faqCategories = ["All", "Makhana & Health", "Orders & Bulk B2B"];
  const filteredFaqs =
    faqCategory === "All"
      ? faqs
      : faqs.filter((item) => item.category === faqCategory);

  const handleFaqCategoryChange = (category) => {
    setFaqCategory(category);
    setActiveIndices([0]);
  };

  const toggleFAQ = (index) => {
    setActiveIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  useEffect(() => {
    setReviews(initialReviews);

    const updateCards = () => {
      if (window.innerWidth >= 1024) setCardsPerView(3);
      else if (window.innerWidth >= 768) setCardsPerView(2);
      else setCardsPerView(1);
    };

    updateCards();
    window.addEventListener("resize", updateCards);
    return () => window.removeEventListener("resize", updateCards);
  }, []);

  const totalReviewCount = reviews.length;
  const totalDots = Math.max(1, Math.ceil(totalReviewCount / cardsPerView));
  const visibleReviews =
    totalReviewCount > 0
      ? Array.from({ length: Math.min(cardsPerView, totalReviewCount) }, (_, offset) => {
          return reviews[(current + offset) % totalReviewCount];
        })
      : [];

  useEffect(() => {
    if (totalReviewCount === 0 || isReviewPaused) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % totalReviewCount);
    }, 5000);
    return () => clearInterval(interval);
  }, [totalReviewCount, isReviewPaused]);

  return (
    <div className="min-h-screen w-full bg-[#FFF8EF] text-[#2D1B16] font-sans antialiased overflow-x-clip">
      {/* Hero Carousel */}
      <section className="relative w-full bg-[#5b1b04] overflow-hidden">
        <div
          className="relative w-full overflow-hidden"
          onMouseEnter={() => setIsHeroPaused(true)}
          onMouseLeave={() => setIsHeroPaused(false)}
          onTouchStart={handleHeroTouchStart}
          onTouchEnd={handleHeroTouchEnd}
          role="region"
          aria-roledescription="carousel"
          aria-label="Nirvana Nuts Featured Hero Banners"
        >
          <div
            className="flex items-stretch transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${activeHeroSlide * 100}%)` }}
          >
            <EverydayLivingBanner
              ctaHref="/#featured-products"
              eyebrow="Classic Plain Makhana"
              headingAs="h1"
              prioritizeImage
              useAos={false}
              inSlider
            />

            <div
              className="relative w-full shrink-0 xl:h-[505px] 2xl:h-[540px] overflow-hidden"
              style={{
                background:
                  "linear-gradient(100deg, #164402 0%, #215704 34%, #1a4902 66%, #174401 100%)",
              }}
            >
              <div className="px-4 pt-3.5 min-[520px]:px-6 min-[520px]:pt-5 xl:hidden">
                <div className="relative w-full aspect-[16/9] max-w-[560px] mx-auto rounded-[18px] overflow-hidden border border-[#F6BD35]/30 shadow-[0_14px_32px_rgba(10,32,2,0.34)] bg-[#143B02]">
                  <Image
                    src="/modern-savory-makhana-home.webp"
                    alt="Nirvana Nuts Modern Spicy Makhana pouch and spiced fox nuts bowl"
                    fill
                    sizes="(max-width: 1023px) 94vw, 560px"
                    className="object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-12 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(20,59,2,0) 0%, rgba(12,36,2,0.36) 100%)",
                    }}
                  />
                  <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#102E03]/80 backdrop-blur-md border border-[#F6BD35]/40 text-[10px] font-semibold text-[#FFF8EF] tracking-wide shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F6BD35]" />
                    Artisan Spice Roast
                  </div>
                </div>
              </div>

              <div
                className="hidden xl:block absolute left-0 top-0 bottom-0 aspect-[12/5] z-0 pointer-events-none"
                style={{
                  WebkitMaskImage:
                    "linear-gradient(90deg, #000 0%, #000 14%, transparent 20.5%)",
                  maskImage:
                    "linear-gradient(90deg, #000 0%, #000 14%, transparent 20.5%)",
                }}
              >
                <Image
                  src="/hero-page-banner4.png"
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="85vw"
                  className="object-cover object-center brightness-[1.2] contrast-[1.03]"
                />
              </div>

              <div
                className="hidden xl:block absolute right-0 top-0 bottom-0 aspect-[12/5] z-0 pointer-events-none"
                style={{
                  WebkitMaskImage:
                    "linear-gradient(90deg, transparent 0%, transparent 18.5%, #000 25%, #000 100%)",
                  maskImage:
                    "linear-gradient(90deg, transparent 0%, transparent 18.5%, #000 25%, #000 100%)",
                }}
              >
                <Image
                  src="/hero-page-banner4.png"
                  alt="Nirvana Nuts Modern Spicy Makhana pouch and spiced fox nuts in lotus pond setting"
                  fill
                  sizes="85vw"
                  className="object-cover object-center"
                />
              </div>

              <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 pt-4 pb-16 min-[520px]:pt-5 min-[520px]:pb-16 xl:py-0 xl:h-full flex items-center">
                <div className="w-full max-w-[560px] mx-auto xl:mx-0 xl:max-w-[555px] 2xl:max-w-[605px]">
                  <div className="inline-flex items-center gap-2.5 mb-2 min-[520px]:mb-3">
                    <span className="w-7 min-[520px]:w-8 h-[3px] rounded-full bg-[#F6BD35]" />
                    <span className="text-[#F6BD35] font-semibold uppercase tracking-[0.18em] text-[10.5px] min-[520px]:text-[11.5px]">
                      Modern Spicy Makhana
                    </span>
                  </div>

                  <h2 className="font-serif font-bold text-[25px] min-[400px]:text-[28px] min-[540px]:text-[35px] lg:text-[40px] xl:text-[48px] 2xl:text-[54px] text-[#FFFFFF] leading-[1.1] tracking-tight drop-shadow-[0_2px_10px_rgba(10,32,2,0.45)]">
                    Bold Indian Spices,
                    <br />
                    Slow-Roasted for
                    <br />
                    <span className="text-[#F6BD35]">
                      Fiery{" "}
                      <span className="relative inline-block pb-2">
                        Modern Crunch
                        <svg
                          viewBox="0 0 280 18"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          aria-hidden="true"
                          className="absolute left-0 -bottom-1 w-[96%] h-3"
                        >
                          <path
                            d="M3 12C68 4 195 2 277 9"
                            stroke="#F6BD35"
                            strokeWidth="5.5"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                    </span>
                  </h2>

                  <p className="mt-2.5 min-[520px]:mt-3 text-[13.5px] min-[520px]:text-[15.5px] xl:text-[16px] font-normal text-[#FFF8EF]/95 leading-relaxed max-w-[490px] xl:max-w-[545px]">
                    Handpicked from nature&apos;s lotus ponds and slow-roasted with bold gourmet spices — crisp, protein-rich masala makhana crafted for fearless everyday cravings without oil or frying.
                  </p>

                  <div className="mt-4 min-[520px]:mt-5">
                    <Link
                      href="/modern-spicy-makhana"
                      className="group inline-flex items-center gap-2.5 bg-[#FFF8EF] hover:bg-[#F6BD35] text-[#2D1B16] text-[13px] xl:text-[14px] font-semibold px-5 py-2.5 min-[520px]:px-6 xl:px-7 xl:py-3 rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition-all duration-300"
                    >
                      <span>Shop Modern Spicy</span>
                      <ArrowRight
                        size={15}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </Link>
                  </div>

                  <div className="mt-4 min-[520px]:mt-5 w-full max-w-[490px] xl:max-w-[530px] 2xl:max-w-[565px] bg-[#FFF8EF]/95 backdrop-blur-xs border border-[#E8D9C7] rounded-xl sm:rounded-2xl shadow-md px-2.5 py-2.5 min-[560px]:px-2 min-[560px]:py-2 xl:py-2.5 grid grid-cols-2 min-[560px]:grid-cols-4 gap-y-2.5 gap-x-2 min-[560px]:gap-0 min-[560px]:divide-x min-[560px]:divide-[#E8D9C7]">
                    <div className="flex items-center justify-start min-[560px]:justify-center gap-2 px-1.5 py-0.5">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="w-4 h-4 xl:w-5 xl:h-5 text-[#B94720] shrink-0"
                      >
                        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                      </svg>
                      <span className="text-[11px] xl:text-[12px] font-semibold leading-tight text-[#2D1B16]">
                        Artisan
                        <br />
                        Spices
                      </span>
                    </div>

                    <div className="flex items-center justify-start min-[560px]:justify-center gap-2 px-1.5 py-0.5">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="w-4 h-4 xl:w-5 xl:h-5 text-[#B94720] shrink-0"
                      >
                        <path d="M10 2v7.31" />
                        <path d="M14 9.3V1.99" />
                        <path d="M8.5 2h7" />
                        <path d="M14 9.3a6.5 6.5 0 1 1-4 0" />
                        <path d="M6 16h12" />
                      </svg>
                      <span className="text-[11px] xl:text-[12px] font-semibold leading-tight text-[#2D1B16]">
                        High in
                        <br />
                        Protein
                      </span>
                    </div>

                    <div className="flex items-center justify-start min-[560px]:justify-center gap-2 px-1.5 py-0.5">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="w-4 h-4 xl:w-5 xl:h-5 text-[#B94720] shrink-0"
                      >
                        <path d="M12 12c1.8-2.2 2-4.8.4-6.8-.4 1.6-1.4 2.6-2.4 3.2.2-1.8-.4-3.6-2-5.4 0 2.6-1.8 4.4-2 6.8-.2 2.4 1.4 4.2 3.5 4.2" />
                        <path d="M5 17h14c-.6 2.3-3.2 4-7 4s-6.4-1.7-7-4Z" />
                      </svg>
                      <span className="text-[11px] xl:text-[12px] font-semibold leading-tight text-[#2D1B16]">
                        Roasted,
                        <br />
                        Not Fried
                      </span>
                    </div>

                    <div className="flex items-center justify-start min-[560px]:justify-center gap-2 px-1.5 py-0.5">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="w-4 h-4 xl:w-5 xl:h-5 text-[#B94720] shrink-0"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 6v12" />
                        <path d="M9.5 9c1.5.5 2.5 1.8 2.5 3" />
                        <path d="M14.5 9c-1.5.5-2.5 1.8-2.5 3" />
                        <path d="M6 18 18 6" />
                      </svg>
                      <span className="text-[11px] xl:text-[12px] font-semibold leading-tight text-[#2D1B16]">
                        Gluten
                        <br />
                        Free
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-2.5 sm:bottom-3.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 bg-[#2D1B16]/55 backdrop-blur-md border border-[#FFF8EF]/20 rounded-full px-2.5 py-1 shadow-[0_6px_18px_rgba(0,0,0,0.22)]">
            <button
              type="button"
              onClick={prevHeroSlide}
              aria-label="Previous hero banner"
              className="w-6 h-6 rounded-full flex items-center justify-center text-[#FFF8EF]/85 hover:text-[#FFFFFF] hover:bg-[#FFF8EF]/15 transition-colors cursor-pointer"
            >
              <ChevronLeft size={14} strokeWidth={2.2} />
            </button>

            <div className="flex items-center gap-1.5 px-1">
              {[0, 1].map((idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveHeroSlide(idx)}
                  aria-label={`Show banner ${idx + 1}`}
                  aria-current={activeHeroSlide === idx ? "true" : "false"}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    activeHeroSlide === idx
                      ? "w-6 bg-[#F6BD35]"
                      : "w-2 bg-[#FFF8EF]/50 hover:bg-[#FFF8EF]/85"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={nextHeroSlide}
              aria-label="Next hero banner"
              className="w-6 h-6 rounded-full flex items-center justify-center text-[#FFF8EF]/85 hover:text-[#FFFFFF] hover:bg-[#FFF8EF]/15 transition-colors cursor-pointer"
            >
              <ChevronRight size={14} strokeWidth={2.2} />
            </button>
          </div>
        </div>

        <div className="relative z-20 w-full bg-[#FFF8EF] text-[#2D1B16] border-t border-b border-[#E8D9C7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 sm:py-4 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-0 lg:divide-x lg:divide-[#E8D9C7]">
            {heroTrustItems.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-center gap-2.5 px-2 py-0.5"
              >
                {item.type === "leaf" && (
                  <Leaf size={19} strokeWidth={1.8} className="text-[#762B18] shrink-0" />
                )}
                {item.type === "sprout" && (
                  <Sprout size={19} strokeWidth={1.8} className="text-[#762B18] shrink-0" />
                )}
                {item.type === "lotus" && (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="w-[19px] h-[19px] text-[#762B18] shrink-0"
                  >
                    <path d="M12 4c2.2 3.2 2.2 6.8 0 10-2.2-3.2-2.2-6.8 0-10Z" />
                    <path d="M6.2 7.5c2.7 1.3 4.6 3.7 5.8 6.5-3 .2-5.4-1.5-5.8-6.5Z" />
                    <path d="M17.8 7.5c-.4 5-2.8 6.7-5.8 6.5 1.2-2.8 3.1-5.2 5.8-6.5Z" />
                    <path d="M3.5 13.5c3.2-.5 6 .6 8.5 2.5-3.4 1.3-6.5.5-8.5-2.5Z" />
                    <path d="M20.5 13.5c-2 3-5.1 3.8-8.5 2.5 2.5-1.9 5.3-3 8.5-2.5Z" />
                    <path d="M7 19h10" />
                  </svg>
                )}
                {item.type === "shield" && (
                  <ShieldCheck size={19} strokeWidth={1.8} className="text-[#762B18] shrink-0" />
                )}
                <span className="text-[13px] sm:text-[14px] xl:text-[15px] font-medium text-[#2D1B16] whitespace-nowrap">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Makhana Varieties */}
      <section
        id="makhana-varieties"
        data-aos="fade-up"
        className="relative bg-[#FFF8EF] py-10 sm:py-12 lg:py-16 overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 520"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none z-0"
        >
          <path
            d="M0 0H210C155 68 85 98 0 120V0Z"
            fill="#F6EBDD"
            fillOpacity="0.65"
          />
          <path
            d="M1440 0V145C1345 120 1295 65 1265 0H1440Z"
            fill="#F6EBDD"
            fillOpacity="0.7"
          />
          <path
            d="M0 445C145 438 250 475 340 520H0V445Z"
            fill="#F3DFC6"
            fillOpacity="0.65"
          />
          <path
            d="M1440 410V520H980C1110 472 1275 420 1440 410Z"
            fill="#F1D5B3"
            fillOpacity="0.72"
          />
        </svg>

        <div className="relative z-10 max-w-6xl mx-auto px-4 xs:px-5 sm:px-6">
          <div className="text-center mb-10 sm:mb-12">
            <div className="inline-flex items-center justify-center gap-3 mb-2.5">
              <span className="h-px w-8 sm:w-12 bg-[#B94720]/45" />
              <span className="text-[#B94720] font-semibold uppercase tracking-[0.22em] text-[11px] sm:text-[12px]">
                Signature Collection
              </span>
              <span className="h-px w-8 sm:w-12 bg-[#B94720]/45" />
            </div>
            <h2 className="font-serif text-[28px] sm:text-[34px] lg:text-[38px] font-bold tracking-tight text-[#2D1B16] mb-2.5">
              Shop by Makhana Variety
            </h2>
            <p className="text-[#75665D] font-normal max-w-2xl mx-auto text-[14px] sm:text-[15.5px] leading-relaxed">
              A wholesome selection of makhana, from everyday classics to exciting flavours.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-9 sm:gap-x-8 sm:gap-y-10 lg:gap-10 text-center">
            {dryfruits.map((item, index) => (
              <Link
                key={item.name}
                href={item.link}
                data-aos="fade-up"
                data-aos-delay={index * 90}
                className="group flex flex-col items-center focus:outline-hidden"
              >
                <div className="relative mb-7">
                  <div className="relative p-2 sm:p-2.5 rounded-full border border-[#D8B598]/75 group-hover:border-[#B94720] transition-colors duration-300">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-px rounded-full border border-transparent border-t-[#D8A57E]/80 border-r-[#D8A57E]/50 rotate-12 group-hover:rotate-45 transition-transform duration-500"
                    />
                    <div className="relative w-32 h-32 sm:w-40 sm:h-40 xl:w-44 xl:h-44 rounded-full overflow-hidden bg-[#F6EBDD] ring-4 ring-[#FFFFFF] shadow-[0_12px_28px_rgba(118,43,24,0.10)]">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 425px) 42vw, (max-width: 1024px) 22vw, 200px"
                        className="object-cover object-[50%_58%] scale-[1.24] transition-transform duration-500 group-hover:scale-[1.31]"
                      />
                    </div>
                  </div>

                  <div className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#FFFFFF] border border-[#E8D9C7] shadow-[0_6px_16px_rgba(45,27,22,0.12)] flex items-center justify-center group-hover:-translate-y-0.5 transition-transform duration-300">
                    {item.iconType === "leaf" && (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                        className="w-5 h-5"
                      >
                        <path
                          d="M19 4C12.5 4.2 6.8 8.3 6.2 15.2C6 17.5 6.8 19.2 8.2 19.8C13.8 21.8 19.4 16.5 19.8 9.2C19.9 7.2 19.6 5.4 19 4Z"
                          fill="#86AD52"
                          fillOpacity="0.28"
                          stroke="#5B7E2F"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M5 20.5C7.8 17.4 11.4 13.5 16.5 8.5"
                          stroke="#5B7E2F"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                        />
                      </svg>
                    )}

                    {item.iconType === "bowl" && (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                        className="w-5 h-5"
                      >
                        <path
                          d="M9 5.5V7.5M12 4.5V7.5M15 5.5V7.5"
                          stroke="#B94720"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                        <path
                          d="M4.5 11.5H19.5C19.1 15.6 15.9 18.5 12 18.5C8.1 18.5 4.9 15.6 4.5 11.5Z"
                          fill="#B94720"
                          fillOpacity="0.16"
                          stroke="#9E3B19"
                          strokeWidth="1.6"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M9.5 18.5H14.5"
                          stroke="#9E3B19"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                        />
                      </svg>
                    )}

                    {item.iconType === "cubes" && (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                        className="w-5 h-5"
                      >
                        <path
                          d="M12 4.5L16.5 6.8V11.2L12 13.5L7.5 11.2V6.8L12 4.5Z"
                          fill="#C76933"
                          fillOpacity="0.16"
                          stroke="#9E481F"
                          strokeWidth="1.4"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M8.5 11.8L12 13.6L15.5 11.8"
                          stroke="#9E481F"
                          strokeWidth="1.3"
                        />
                        <path
                          d="M6.2 13.5L10.2 15.5V19.2L6.2 17.2V13.5Z"
                          stroke="#9E481F"
                          strokeWidth="1.4"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M17.8 13.5L13.8 15.5V19.2L17.8 17.2V13.5Z"
                          stroke="#9E481F"
                          strokeWidth="1.4"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}

                    {item.iconType === "chili" && (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                        className="w-5 h-5"
                      >
                        <path
                          d="M15.8 7.8C17.2 7.2 18.5 6 18.7 4.4"
                          stroke="#4C7A2B"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                        />
                        <path
                          d="M14.2 8.2C16.8 9.2 17.8 12.2 15.7 15.4C13.7 18.5 9.2 20.1 5.6 19.2C5.1 19.1 4.9 18.5 5.3 18.1C7.6 16.3 9.7 13.5 10.6 10.6C11.2 8.6 12.7 7.6 14.2 8.2Z"
                          fill="#DC4A1E"
                          stroke="#B33410"
                          strokeWidth="1.4"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </div>
                </div>

                <h3 className="font-sans text-[16px] sm:text-[18px] font-bold tracking-tight text-[#2D1B16] group-hover:text-[#762B18] transition-colors">
                  {item.name}
                </h3>
                <p className="text-[13px] sm:text-[14px] font-normal text-[#75665D] mt-0.5">
                  {item.subtitle}
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-10 sm:mt-12 text-center">
            <Link
              href="/#featured-products"
              className="group inline-flex items-center gap-2.5 bg-[#5C2208] hover:bg-[#762B18] text-[#FFFFFF] text-[14px] sm:text-[15px] font-semibold px-7 py-3 rounded-full shadow-[0_10px_24px_rgba(92,34,8,0.22)] transition-all duration-300"
            >
              <span>Explore All Makhana</span>
              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Flavor Studio */}
      <section
        data-aos="fade-up"
        className="relative w-full overflow-hidden border-t border-[#E8D9C7]"
        style={{
          background:
            "linear-gradient(100deg, #5f2204 0%, #6c2706 36%, #602304 100%)",
        }}
      >
        <div className="relative w-full xl:h-[505px] 2xl:h-[540px]">
          <div className="px-4 pt-5 min-[520px]:px-6 xl:hidden">
            <div className="relative w-full aspect-[16/9] max-w-[560px] mx-auto rounded-[18px] overflow-hidden border border-[#F6BD35]/30 shadow-[0_14px_32px_rgba(20,6,1,0.34)] bg-[#481803]">
              <Image
                src={
                  activeMood === "sweet"
                    ? "/sweet-makhana-home.webp"
                    : activeMood === "spicy"
                    ? "/fusion-makhana-home.webp"
                    : "/modern-savory-makhana-home.webp"
                }
                alt={currentMood.title}
                fill
                sizes="(max-width: 1023px) 94vw, 560px"
                className="object-cover object-center transition-opacity duration-300"
              />
            </div>
          </div>

          <div
            className="hidden xl:block absolute right-0 top-0 bottom-0 aspect-[1755/896] z-0 pointer-events-none"
            style={{
              WebkitMaskImage:
                "linear-gradient(90deg, transparent 0%, #000 12%, #000 100%)",
              maskImage:
                "linear-gradient(90deg, transparent 0%, #000 12%, #000 100%)",
            }}
          >
            <Image
              src="/hero-page-banner2.png"
              alt="Slow-roasted flavored makhana tossing into a ceramic bowl with gourmet spices"
              fill
              sizes="85vw"
              className="object-cover object-center"
            />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 pt-4 pb-8 sm:pt-5 sm:pb-10 xl:py-0 xl:h-full flex items-center">
            <div className="w-full xl:max-w-[485px] 2xl:max-w-[540px]">
              <span className="inline-flex items-center gap-2 text-[#F6BD35] font-semibold uppercase tracking-[0.2em] text-[11px] sm:text-[12px] mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F6BD35]" />
                Slow-Roasted Craft • Find Your Crunch
              </span>

              <h2 className="font-serif font-bold text-[26px] min-[420px]:text-[30px] min-[540px]:text-[34px] xl:text-[40px] 2xl:text-[44px] text-[#FFFFFF] leading-[1.1] tracking-tight">
                One Pure Seed.{" "}
                <span className="italic text-[#F6BD35]">Three Bold</span> Moods.
              </h2>

              <div
                role="tablist"
                aria-label="Choose your makhana flavor mood"
                className="mt-4 inline-flex flex-wrap gap-2"
              >
                {flavorMoods.map((mood) => {
                  const isActive = mood.id === activeMood;
                  return (
                    <button
                      key={mood.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveMood(mood.id)}
                      className={`px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-[12px] sm:text-[13px] font-semibold transition-all duration-200 cursor-pointer ${
                        isActive
                          ? "bg-[#FFF8EF] text-[#2D1B16] shadow-[0_6px_16px_rgba(0,0,0,0.22)]"
                          : "bg-[#FFFFFF]/10 text-[#FFF8EF]/90 border border-[#FFF8EF]/20 hover:bg-[#FFFFFF]/18"
                      }`}
                    >
                      {mood.tabLabel}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 bg-[#2D1B16]/60 backdrop-blur-md border border-[#FFF8EF]/15 rounded-2xl p-4 sm:p-5 shadow-[0_18px_40px_rgba(20,6,1,0.35)]">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="font-serif text-[19px] sm:text-[21px] font-semibold text-[#FFFFFF]">
                    {currentMood.title}
                  </h3>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] bg-[#B94720]/35 text-[#F6BD35] border border-[#F6BD35]/30 px-2.5 py-0.5 rounded-full">
                    {currentMood.highlightLabel}
                  </span>
                </div>

                <p className="text-[13px] sm:text-[14px] text-[#FFF8EF]/90 leading-relaxed mb-4">
                  {currentMood.tagline}
                </p>

                <div className="grid grid-cols-2 gap-4 mb-4 pt-3 border-t border-[#FFF8EF]/12">
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-wider text-[#E8D9C7] mb-1.5">
                      <span>Air-Roasted Crunch</span>
                      <span className="text-[#F6BD35]">{currentMood.crunchScore}/5</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#FFFFFF]/15 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#F6BD35] transition-all duration-500"
                        style={{ width: `${(currentMood.crunchScore / 5) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-wider text-[#E8D9C7] mb-1.5">
                      <span>{currentMood.intensityLabel}</span>
                      <span className="text-[#F6BD35]">{currentMood.intensityScore}/5</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#FFFFFF]/15 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#B94720] transition-all duration-500"
                        style={{ width: `${(currentMood.intensityScore / 5) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3.5">
                  <Link
                    href={currentMood.href}
                    className="group inline-flex items-center gap-2 bg-[#FFF8EF] hover:bg-[#F6BD35] text-[#2D1B16] text-[13px] font-semibold px-5 py-2.5 rounded-full shadow-md transition-all duration-200"
                  >
                    <span>{currentMood.ctaLabel}</span>
                    <ArrowRight
                      size={14}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </Link>

                  <Link
                    href="/plain-makhana"
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#FFF8EF]/85 hover:text-[#F6BD35] transition-colors"
                  >
                    <span>Or try Plain Classic</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section
        id="featured-products"
        data-aos="fade-up"
        className="py-12 sm:py-16 lg:py-20 px-4 xs:px-5 sm:px-6 bg-gradient-to-b from-[#F6EBDD]/60 via-[#FFF8EF] to-[#FFF8EF] border-t border-[#E8D9C7] scroll-mt-32"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <span className="inline-block text-[#762B18] font-bold uppercase tracking-[0.22em] text-[11px] sm:text-[12px] mb-2">
              Handpicked Best Sellers
            </span>
            <div className="flex items-center justify-center gap-3 sm:gap-5 mb-3">
              <svg
                viewBox="0 0 56 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="hidden xs:block w-8 sm:w-12 h-4 text-[#D96A29] shrink-0"
              >
                <path
                  d="M22 3H54"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path
                  d="M4 8H54"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M22 13H54"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>

              <h2 className="font-serif text-[26px] sm:text-[34px] lg:text-[38px] font-bold tracking-tight text-[#2D1B16]">
                Premium Makhana at Best Price
              </h2>

              <svg
                viewBox="0 0 56 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="hidden xs:block w-8 sm:w-12 h-4 text-[#D96A29] shrink-0"
              >
                <path
                  d="M2 3H34"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path
                  d="M2 8H52"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M2 13H34"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <p className="text-[#75665D] font-normal max-w-2xl mx-auto text-[14px] sm:text-[15.5px] leading-relaxed">
              Nirvana Nuts offers high-quality fox nuts snacks rich in protein and fiber.
              <br className="hidden sm:inline" /> Crafted for discerning everyday lifestyles.
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 min-[600px]:grid-cols-2 min-[1140px]:grid-cols-4 gap-5 sm:gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="bg-[#FFFFFF] rounded-[22px] h-[395px] w-full max-w-[298px] mx-auto animate-pulse border border-[#E8D9C7]"
                >
                  <div className="h-48 bg-[#F6EBDD] rounded-t-[22px]" />
                  <div className="p-5 space-y-3">
                    <div className="h-5 bg-[#F6EBDD] rounded-lg w-3/4" />
                    <div className="h-3 bg-[#FFF8EF] rounded-lg w-full" />
                    <div className="h-3 bg-[#FFF8EF] rounded-lg w-2/3" />
                    <div className="h-10 bg-[#F6EBDD] rounded-xl w-full mt-4" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 min-[600px]:grid-cols-2 min-[1140px]:grid-cols-4 gap-5 sm:gap-6">
              {Array.isArray(products) &&
                products.filter(Boolean).map((product, index) => (
                  <div
                    key={product.docId}
                    data-aos="fade-up"
                    data-aos-delay={index * 90}
                    className="transition-all duration-400 hover:-translate-y-1.5"
                  >
                    <ProductCard product={product} />
                  </div>
                ))}
            </div>
          )}

          <div className="text-center mt-12" data-aos="fade-up">
            <Link
              href="/food-ingredients"
              className="group inline-flex items-center gap-2 bg-[#762B18] hover:bg-[#B94720] text-[#FFFFFF] text-[14px] xl:text-[15px] font-semibold tracking-[0.08em] uppercase px-8 py-3.5 rounded-full transition-all duration-300 shadow-md"
            >
              View All Products
              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Bulk Whey Protein */}
      <section
        data-aos="fade-up"
        className="relative pt-7 pb-10 sm:pt-8 sm:pb-12 lg:pt-8 lg:pb-13 px-4 sm:px-6 lg:px-10 xl:px-14 border-t border-b border-[#E8D9C7] overflow-hidden"
        style={{
          background:
            "linear-gradient(125deg, #FBF4EB 0%, #F3E0CC 48%, #FAF0E4 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-[18%] w-72 h-[140%] rotate-12 bg-gradient-to-b from-[#FFFFFF]/45 via-[#FFFFFF]/15 to-transparent blur-xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-[36%] w-40 h-[140%] rotate-12 bg-gradient-to-b from-[#FFFFFF]/35 via-[#FFFFFF]/10 to-transparent blur-xl"
        />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-5 items-center">
            <div className="lg:col-span-4 text-center lg:text-left" data-aos="fade-right">
              <span className="inline-flex items-center gap-2 bg-[#FFFDF9]/85 border border-[#E6CEB6] rounded-full px-3.5 py-1.5 text-[11.5px] sm:text-[12px] font-medium text-[#5C2A14] shadow-xs mb-4">
                <Layers size={14} className="text-[#964212] shrink-0" />
                <span>Commercial Tier • B2B Imports</span>
              </span>

              <h2 className="font-serif font-bold text-[30px] min-[420px]:text-[34px] min-[560px]:text-[40px] xl:text-[46px] text-[#2D1B16] leading-[1.08] tracking-tight mb-4">
                Bulk Whey
                <br />
                Protein <span className="italic text-[#8C3D12]">20kg</span>
              </h2>

              <p className="text-[14px] sm:text-[15px] font-normal text-[#5E4A3E] leading-relaxed max-w-md mx-auto lg:mx-0 mb-6">
                Buy bulk whey protein in India with ≥ 80% protein concentration. Ideal for gyms, supplement brands, and fitness businesses looking for certified wholesale supply.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <Link
                  href="/contact-us"
                  className="group inline-flex items-center gap-2 bg-gradient-to-r from-[#8E3B0E] to-[#B0521D] hover:from-[#762B18] hover:to-[#964212] text-[#FFFFFF] text-[13px] sm:text-[13.5px] font-semibold px-5 py-2.5 rounded-full shadow-[0_10px_22px_rgba(142,59,14,0.28)] transition-all duration-300"
                >
                  <span>Request Bulk Quote</span>
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  href="/food-ingredients"
                  className="group inline-flex items-center gap-2 bg-[#FFFDF9]/85 hover:bg-[#FFFFFF] border border-[#964212]/45 hover:border-[#8C3D12] text-[#4A2511] text-[13px] sm:text-[13.5px] font-semibold px-4.5 py-2.5 rounded-full shadow-xs transition-all duration-300"
                >
                  <span>View All Ingredients</span>
                  <ArrowRight
                    size={14}
                    className="text-[#8C3D12] transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>

            <div
              className="lg:col-span-4 flex items-center justify-center relative py-2"
              data-aos="zoom-in"
              data-aos-delay="120"
            >
              <div className="relative w-[250px] h-[250px] min-[400px]:w-[300px] min-[400px]:h-[300px] xl:w-[355px] xl:h-[345px] flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="absolute w-[220px] h-[220px] min-[400px]:w-[265px] min-[400px]:h-[265px] xl:w-[310px] xl:h-[310px] rounded-full bg-gradient-to-br from-[#F4DFC7] via-[#DFB48E] to-[#C88E60] opacity-85 shadow-inner"
                />

                <div
                  aria-hidden="true"
                  className="absolute bottom-5 w-44 sm:w-52 h-4 bg-[#6C3718]/20 blur-md rounded-full"
                />

                <svg
                  viewBox="0 0 360 340"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-20"
                >
                  <path
                    d="M 290 25 A 185 185 0 0 1 290 315"
                    stroke="rgba(255,255,255,0.65)"
                    strokeWidth="1.4"
                  />
                  {[
                    { cx: 317, cy: 64 },
                    { cx: 339, cy: 132 },
                    { cx: 340, cy: 204 },
                    { cx: 320, cy: 274 },
                  ].map((pt, idx) =>
                    activeWheyFeature === idx ? (
                      <g key={idx}>
                        <circle
                          cx={pt.cx}
                          cy={pt.cy}
                          r="7"
                          fill="#FFFFFF"
                          stroke="#964212"
                          strokeWidth="2.5"
                        />
                        <circle cx={pt.cx} cy={pt.cy} r="2.5" fill="#964212" />
                      </g>
                    ) : (
                      <circle
                        key={idx}
                        cx={pt.cx}
                        cy={pt.cy}
                        r="3.2"
                        fill="#A85627"
                        fillOpacity="0.8"
                      />
                    )
                  )}
                </svg>

                <svg
                  viewBox="0 0 360 150"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="absolute inset-x-0 top-[43%] -translate-y-1/2 w-full h-32 pointer-events-none z-20"
                >
                  <defs>
                    <linearGradient id="wheySwirl" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#FFF8EF" stopOpacity="0" />
                      <stop offset="28%" stopColor="#FFE9BD" stopOpacity="0.88" />
                      <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.95" />
                      <stop offset="82%" stopColor="#F6BD35" stopOpacity="0.7" />
                      <stop offset="100%" stopColor="#FFF8EF" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 24 44 C 14 94, 240 128, 336 86"
                    stroke="url(#wheySwirl)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>

                <div
                  className="relative w-[215px] h-[270px] sm:w-[245px] sm:h-[305px] xl:w-[265px] xl:h-[325px] z-10"
                  onMouseEnter={() => setIsProteinPaused(true)}
                  onMouseLeave={() => setIsProteinPaused(false)}
                >
                  {proteinImages.map((bag, idx) => (
                    <div
                      key={bag.src}
                      aria-hidden={proteinSliderIndex !== idx}
                      className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                        proteinSliderIndex === idx
                          ? "opacity-100 scale-100"
                          : "opacity-0 scale-95 pointer-events-none"
                      }`}
                    >
                      <Image
                        src={bag.src}
                        alt={bag.alt}
                        fill
                        sizes="(max-width: 768px) 245px, 285px"
                        className="object-contain object-center drop-shadow-[0_18px_26px_rgba(92,42,20,0.22)]"
                      />
                    </div>
                  ))}
                </div>

                <div
                  className="absolute -bottom-2 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 bg-[#FFFDF9]/85 backdrop-blur-xs border border-[#E8D9C7] rounded-full px-2.5 py-1 shadow-xs"
                  onMouseEnter={() => setIsProteinPaused(true)}
                  onMouseLeave={() => setIsProteinPaused(false)}
                >
                  {proteinImages.map((bag, idx) => (
                    <button
                      key={bag.label}
                      type="button"
                      onClick={() => setProteinSliderIndex(idx)}
                      aria-label={`Show ${bag.label}`}
                      title={bag.label}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        proteinSliderIndex === idx
                          ? "w-5 bg-[#964212]"
                          : "w-1.5 bg-[#C88E60]/55 hover:bg-[#964212]/70"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div
              className="lg:col-span-4 flex flex-col gap-3 sm:gap-3.5 relative z-10"
              data-aos="fade-left"
              data-aos-delay="180"
            >
              {wheyHighlights.map((feat, idx) => {
                const isActive = activeWheyFeature === idx;
                const staggerClass =
                  idx === 1 || idx === 2 ? "lg:ml-6" : "lg:mr-4";
                return (
                  <button
                    key={feat.label}
                    type="button"
                    onMouseEnter={() => setActiveWheyFeature(idx)}
                    onClick={() => setActiveWheyFeature(idx)}
                    className={`group flex items-center justify-between gap-3 px-4 py-3 sm:px-5 sm:py-3.5 rounded-full text-left transition-all duration-300 cursor-pointer ${staggerClass} ${
                      isActive
                        ? "bg-gradient-to-r from-[#8E3B0E] to-[#B6561F] text-[#FFFFFF] shadow-[0_12px_26px_rgba(142,59,14,0.28)]"
                        : "bg-[#FFFDF9]/90 hover:bg-[#FFFFFF] border border-[#E8D9C7] text-[#2D1B16] shadow-[0_4px_14px_rgba(118,43,24,0.05)] hover:border-[#C27848]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isActive
                            ? "text-[#FFFFFF]"
                            : "text-[#964212]"
                        }`}
                      >
                        {feat.iconType === "muscle" && (
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                            className="w-5 h-5"
                          >
                            <path d="M12.5 5.5c1.6-1 3.7-.3 4.3 1.4.4 1.1.1 2.4-.7 3.2L15 11.2c2.2-.2 4.3 1.3 4.6 3.5.3 2.5-1.7 4.8-4.2 4.8H8.5C5.5 19.5 4 17 4.2 14c.2-2.6 1.5-5.6 4.2-7.5 1.3-.9 2.7-1.4 4.1-1Z" />
                            <path d="M9.5 13.5c1-.8 2.4-1 3.5-.4" />
                          </svg>
                        )}
                        {feat.iconType === "zap" && <Zap size={18} strokeWidth={1.8} />}
                        {feat.iconType === "package" && <Package size={18} strokeWidth={1.8} />}
                        {feat.iconType === "weight" && (
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                            className="w-5 h-5"
                          >
                            <circle cx="12" cy="5.5" r="2.2" />
                            <path d="M6.8 9h10.4l1.6 10.5a1.5 1.5 0 0 1-1.5 1.7H6.7a1.5 1.5 0 0 1-1.5-1.7L6.8 9Z" />
                            <path d="M10.5 14.5h3" />
                          </svg>
                        )}
                      </span>

                      <span className="text-[13.5px] sm:text-[14.5px] font-semibold tracking-tight">
                        {feat.label}
                      </span>
                    </div>

                    {isActive && (
                      <span className="w-7 h-7 rounded-full bg-[#FFFFFF]/20 flex items-center justify-center shrink-0">
                        <ArrowRight size={14} className="text-[#FFFFFF]" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-7 sm:mt-8 bg-[#FFFDF9]/92 backdrop-blur-sm border border-[#E8D9C7] rounded-2xl shadow-[0_8px_28px_rgba(118,43,24,0.06)] px-4 sm:px-6 py-4 sm:py-5 grid grid-cols-2 lg:grid-cols-4 gap-y-5 gap-x-4 lg:gap-0 lg:divide-x lg:divide-[#E8D9C7]">
            <div className="flex items-center justify-center gap-3 px-2">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="w-7 h-7 text-[#964212] shrink-0"
              >
                <rect x="6" y="4" width="12" height="3" rx="1" />
                <path d="M5.5 7.5h13a1.5 1.5 0 0 1 1.5 1.5v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9a1.5 1.5 0 0 1 1.5-1.5Z" />
                <path d="M8.5 12.5h7" />
                <path d="M8.5 16h4.5" />
              </svg>
              <div>
                <p className="text-[14px] sm:text-[15px] font-bold text-[#2D1B16] leading-tight">
                  ≥ 80%
                </p>
                <p className="text-[12px] sm:text-[12.5px] font-normal text-[#5E4A3E] leading-tight mt-0.5">
                  Protein Concentration
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 px-2">
              <Dumbbell
                size={26}
                strokeWidth={1.75}
                className="text-[#964212] shrink-0"
              />
              <div>
                <p className="text-[14px] sm:text-[15px] font-bold text-[#2D1B16] leading-tight">
                  Perfect for
                </p>
                <p className="text-[12px] sm:text-[12.5px] font-normal text-[#5E4A3E] leading-tight mt-0.5">
                  Gyms &amp; Fitness Brands
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 px-2">
              <Layers
                size={26}
                strokeWidth={1.75}
                className="text-[#964212] shrink-0"
              />
              <div>
                <p className="text-[14px] sm:text-[15px] font-bold text-[#2D1B16] leading-tight">
                  Consistent
                </p>
                <p className="text-[12px] sm:text-[12.5px] font-normal text-[#5E4A3E] leading-tight mt-0.5">
                  Quality &amp; Supply
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 px-2">
              <ShieldCheck
                size={26}
                strokeWidth={1.75}
                className="text-[#964212] shrink-0"
              />
              <div>
                <p className="text-[14px] sm:text-[15px] font-bold text-[#2D1B16] leading-tight">
                  Trusted
                </p>
                <p className="text-[12px] sm:text-[12.5px] font-normal text-[#5E4A3E] leading-tight mt-0.5">
                  B2B Ingredient
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Story & Heritage Collage */}
      <section
        data-aos="fade-up"
        className="relative bg-[#FFF9F2] py-9 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-10 xl:px-14 border-b border-[#E8D9C7] overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 540"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none z-0"
        >
          <path
            d="M0 0H185C130 62 75 95 0 120V0Z"
            fill="#F6EBDD"
            fillOpacity="0.55"
          />
          <path
            d="M1440 400V540H960C1095 480 1260 420 1440 400Z"
            fill="#F3DFC8"
            fillOpacity="0.65"
          />
        </svg>

        <svg
          viewBox="0 0 120 110"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="hidden sm:block absolute bottom-0 right-2 w-24 h-24 pointer-events-none z-0 opacity-90"
        >
          <path
            d="M115 105C88 92 70 68 62 32C92 42 110 66 115 105Z"
            fill="#6A9433"
          />
          <path
            d="M112 103C82 88 46 82 14 96C38 66 76 62 112 103Z"
            fill="#81AD46"
          />
          <path
            d="M110 100C92 78 82 54 66 36"
            stroke="#4F7422"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 xl:gap-14 items-center relative z-10">
          <div
            className="lg:col-span-6 relative w-full max-w-[555px] mx-auto aspect-square"
            data-aos="fade-right"
          >
            <svg
              viewBox="0 0 220 90"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="absolute left-[5%] -top-[1%] w-[38%] h-auto -rotate-[4deg] pointer-events-none z-0 opacity-95"
            >
              <path
                d="M12 78C26 24 88 2 162 12C196 17 212 36 208 66L16 86Z"
                fill="#BD5121"
              />
            </svg>

            <svg
              viewBox="0 0 140 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="absolute left-[38%] top-0 w-20 sm:w-28 h-20 sm:h-24 -rotate-6 pointer-events-none z-0"
            >
              <path d="M18 106C22 60 54 20 104 8C94 56 64 90 18 106Z" fill="#6F9A36" />
              <path d="M16 108C48 74 92 56 132 62C100 94 56 106 16 108Z" fill="#88B44B" />
              <path d="M22 102C48 70 74 42 98 14" stroke="#4F7321" strokeWidth="1.5" strokeLinecap="round" />
            </svg>

            <svg
              viewBox="0 0 110 110"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="absolute right-[1%] top-[38%] w-16 sm:w-24 h-16 sm:h-24 rotate-12 pointer-events-none z-0"
            >
              <path d="M10 92C26 48 64 20 100 16C84 60 50 84 10 92Z" fill="#77A33E" />
              <path d="M16 94C46 72 78 66 104 72C78 96 42 100 16 94Z" fill="#8DB84F" />
              <path d="M14 88C46 66 72 46 94 22" stroke="#4D7120" strokeWidth="1.4" strokeLinecap="round" />
            </svg>

            <div className="absolute left-[36%] top-[14%] w-[56%] aspect-[0.88/1] rotate-[2.5deg] p-1.5 sm:p-2 bg-[#FFFFFF] ring-1 ring-[#E8D8C6]/75 rounded-[24px] shadow-[0_18px_38px_rgba(45,27,22,0.16)] z-10 overflow-hidden">
              <div className="relative w-full h-full rounded-[18px] overflow-hidden">
                <Image
                  src="/heritage-family-makhana.jpg"
                  alt="Indian family enjoying healthy roasted Nirvana Nuts makhana together"
                  fill
                  sizes="(max-width: 768px) 240px, 340px"
                  className="object-cover object-[50%_62%]"
                />
              </div>
            </div>

            <div className="absolute left-[1%] top-[4%] w-[43%] aspect-square -rotate-[4deg] p-1.5 sm:p-2 bg-[#FFFFFF] ring-1 ring-[#E8D8C6]/75 rounded-[22px] shadow-[0_16px_34px_rgba(45,27,22,0.16)] z-20 overflow-hidden">
              <div className="relative w-full h-full rounded-[16px] overflow-hidden">
                <Image
                  src="/heritage-woman-pouch-v2.jpg"
                  alt="Smiling customer holding authentic Nirvana Nuts Plain Classic Makhana green pouch"
                  fill
                  sizes="(max-width: 768px) 180px, 240px"
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="absolute left-[2%] top-[46%] w-[44%] aspect-square -rotate-[5deg] p-1.5 sm:p-2 bg-[#FFFFFF] ring-1 ring-[#E8D8C6]/75 rounded-[22px] shadow-[0_16px_34px_rgba(45,27,22,0.16)] z-20 overflow-hidden">
              <div className="relative w-full h-full rounded-[16px] overflow-hidden">
                <Image
                  src="/heritage-bowl-makhana.jpg"
                  alt="Crispy roasted white makhana lotus seeds in wooden bowl"
                  fill
                  sizes="(max-width: 768px) 180px, 240px"
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="absolute right-[4%] bottom-[2%] w-[41%] aspect-[4/3] rotate-[3.5deg] p-1.5 sm:p-2 bg-[#FFFFFF] ring-1 ring-[#E8D8C6]/75 rounded-[20px] shadow-[0_16px_32px_rgba(45,27,22,0.16)] z-30 overflow-hidden">
              <div className="relative w-full h-full rounded-[14px] overflow-hidden">
                <Image
                  src="/heritage-woman-saree.jpg"
                  alt="Woman enjoying bowl of roasted Nirvana Nuts makhana at home"
                  fill
                  sizes="(max-width: 768px) 180px, 240px"
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div
              className="absolute top-[3%] right-[9%] sm:right-[11%] z-30 bg-[#FFFBF4]/95 backdrop-blur-sm border-[1.5px] border-[#DFB977] rounded-[18px] px-2.5 py-2 sm:px-4 sm:py-3 shadow-[0_14px_30px_rgba(92,42,20,0.16)] flex items-center gap-1 sm:gap-1.5"
              data-aos="zoom-in"
              data-aos-delay="280"
            >
              <svg
                viewBox="0 0 24 44"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="w-3.5 sm:w-5 h-7 sm:h-9 text-[#C89235] shrink-0"
              >
                <path
                  d="M16 40C8 32 6 16 14 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <ellipse cx="7" cy="14" rx="3" ry="1.8" transform="rotate(-30 7 14)" fill="currentColor" />
                <ellipse cx="6" cy="22" rx="3" ry="1.8" transform="rotate(-15 6 22)" fill="currentColor" />
                <ellipse cx="8" cy="30" rx="3" ry="1.8" transform="rotate(10 8 30)" fill="currentColor" />
                <ellipse cx="13" cy="8" rx="2.6" ry="1.6" transform="rotate(-45 13 8)" fill="currentColor" />
              </svg>

              <div className="text-center px-0.5">
                <p className="font-serif text-[22px] sm:text-[30px] font-bold text-[#762B18] leading-none">
                  6+
                </p>
                <p className="text-[8px] sm:text-[9.5px] tracking-[0.12em] text-[#2D1B16] mt-1 font-bold uppercase leading-tight">
                  Years of
                  <br />
                  Purity
                </p>
              </div>

              <svg
                viewBox="0 0 24 44"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="w-3.5 sm:w-5 h-7 sm:h-9 text-[#C89235] shrink-0 -scale-x-100"
              >
                <path
                  d="M16 40C8 32 6 16 14 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <ellipse cx="7" cy="14" rx="3" ry="1.8" transform="rotate(-30 7 14)" fill="currentColor" />
                <ellipse cx="6" cy="22" rx="3" ry="1.8" transform="rotate(-15 6 22)" fill="currentColor" />
                <ellipse cx="8" cy="30" rx="3" ry="1.8" transform="rotate(10 8 30)" fill="currentColor" />
                <ellipse cx="13" cy="8" rx="2.6" ry="1.6" transform="rotate(-45 13 8)" fill="currentColor" />
              </svg>
            </div>
          </div>

          <div className="lg:col-span-6" data-aos="fade-left" data-aos-delay="180">
            <h2 className="font-serif text-[26px] sm:text-[31px] xl:text-[34px] font-bold text-[#2D1B16] tracking-tight leading-[1.12]">
              Bridging{" "}
              <span className="italic text-[#762B18]">Traditional Nutrition</span>{" "}
              &amp;
              <br />
              Modern Performance
            </h2>

            <div className="w-14 h-[3.5px] bg-[#E5A922] my-3 rounded-full" />

            <p className="text-[#4D3B32] font-normal leading-[1.55] text-[13.5px] sm:text-[14.5px] mb-4 max-w-xl">
              Nirvana Nuts believes healthy snacking and performance nutrition should never compromise on quality; rooted in India&apos;s makhana tradition and plant-based superfoods, it makes carefully roasted snacks for modern lifestyles.
            </p>

            <div className="grid grid-cols-1 min-[560px]:grid-cols-2 gap-3 mb-5">
              <div className="bg-[#F7EBDD]/90 rounded-2xl px-3.5 py-3 border border-[#EBD8C3] flex items-start gap-3 shadow-[0_4px_14px_rgba(118,43,24,0.04)]">
                <div className="w-9 h-9 rounded-xl bg-[#FFFDF9] border border-[#E8D5C1] flex items-center justify-center shrink-0 text-[#8E3B0E]">
                  <Leaf size={17} strokeWidth={1.8} />
                </div>
                <div>
                  <h3 className="font-serif text-[15.5px] sm:text-[16.5px] font-bold text-[#2D1B16] leading-snug mb-0.5">
                    Ethical Sourcing
                  </h3>
                  <p className="text-[#5E4A3E] font-normal text-[12px] sm:text-[12.5px] leading-[1.45]">
                    Our makhana is sourced directly from trusted farmers to ensure premium quality, freshness, and sustainability.
                  </p>
                </div>
              </div>

              <div className="bg-[#F7EBDD]/90 rounded-2xl px-3.5 py-3 border border-[#EBD8C3] flex items-start gap-3 shadow-[0_4px_14px_rgba(118,43,24,0.04)]">
                <div className="w-9 h-9 rounded-xl bg-[#FFFDF9] border border-[#E8D5C1] flex items-center justify-center shrink-0 text-[#8E3B0E]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="w-[17px] h-[17px]"
                  >
                    <path d="M9 3h6" />
                    <path d="M10 3v5.4L5.2 17.2A2 2 0 0 0 7 20h10a2 2 0 0 0 1.8-2.8L14 8.4V3" />
                    <path d="M7.5 14h9" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif text-[15.5px] sm:text-[16.5px] font-bold text-[#2D1B16] leading-snug mb-0.5">
                    Purity Promise
                  </h3>
                  <p className="text-[#5E4A3E] font-normal text-[12px] sm:text-[12.5px] leading-[1.45]">
                    Zero artificial preservatives or fillers — only clean, honest nutrition.
                  </p>
                </div>
              </div>

              <div className="bg-[#F7EBDD]/90 rounded-2xl px-3.5 py-3 border border-[#EBD8C3] flex items-start gap-3 shadow-[0_4px_14px_rgba(118,43,24,0.04)]">
                <div className="w-9 h-9 rounded-xl bg-[#FFFDF9] border border-[#E8D5C1] flex items-center justify-center shrink-0 text-[#8E3B0E]">
                  <ShieldCheck size={17} strokeWidth={1.8} />
                </div>
                <div>
                  <h3 className="font-serif text-[15.5px] sm:text-[16.5px] font-bold text-[#2D1B16] leading-snug mb-0.5">
                    Quality Assurance
                  </h3>
                  <p className="text-[#5E4A3E] font-normal text-[12px] sm:text-[12.5px] leading-[1.45]">
                    Every batch undergoes strict quality testing to ensure safety, consistency, and nutritional accuracy.
                  </p>
                </div>
              </div>

              <div className="bg-[#F7EBDD]/90 rounded-2xl px-3.5 py-3 border border-[#EBD8C3] flex items-start gap-3 shadow-[0_4px_14px_rgba(118,43,24,0.04)]">
                <div className="w-9 h-9 rounded-xl bg-[#FFFDF9] border border-[#E8D5C1] flex items-center justify-center shrink-0 text-[#8E3B0E]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="w-[17px] h-[17px]"
                  >
                    <path d="M12 2 16 4.2v4.6L12 11 8 8.8V4.2L12 2Z" />
                    <path d="M7 11.2 11 13.4V18l-4 2.2-4-2.2v-4.6l4-2.2Z" />
                    <path d="M17 11.2 21 13.4V18l-4 2.2-4-2.2v-4.6l4-2.2Z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif text-[15.5px] sm:text-[16.5px] font-bold text-[#2D1B16] leading-snug mb-0.5">
                    20kg Bulk Supply
                  </h3>
                  <p className="text-[#5E4A3E] font-normal text-[12px] sm:text-[12.5px] leading-[1.45]">
                    We provide lab-tested whey protein in 20kg quantities, suitable for fitness brands and distributors.
                  </p>
                </div>
              </div>
            </div>

            <Link
              href="/about-us"
              className="group inline-flex items-center gap-2 text-[#762B18] hover:text-[#B94720] font-bold text-[14.5px] tracking-tight pb-1 border-b-2 border-[#D49B54] hover:border-[#B94720] transition-colors"
            >
              <span>Discover Our Journey</span>
              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section
        data-aos="fade-up"
        className="relative text-[#FFF8EF] py-10 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-10 xl:px-14 overflow-hidden border-y border-[#F6BD35]/20"
        style={{
          background:
            "linear-gradient(125deg, #2D1106 0%, #4D1D0A 48%, #2E1106 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F6BD35]/45 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#F6BD35]/45 to-transparent"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-16 w-96 h-96 rounded-full bg-[#B94720]/20 blur-3xl z-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-12 w-80 h-80 rounded-full bg-[#F6BD35]/10 blur-3xl z-0"
        />
        <svg
          viewBox="0 0 1440 500"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-20"
        >
          <path d="M0 0H280C205 95 110 145 0 185V0Z" fill="#762B18" />
          <path d="M1440 315C1310 365 1215 430 1140 500H1440V315Z" fill="#762B18" />
          <circle cx="1180" cy="110" r="150" stroke="#F6BD35" strokeWidth="1" strokeDasharray="5 7" />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-12 gap-9 xl:gap-12 items-center">
          <div className="xl:col-span-5" data-aos="fade-right">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="w-8 h-[2.5px] rounded-full bg-[#F6BD35]" />
              <span className="text-[#F6BD35] font-semibold uppercase tracking-[0.2em] text-[11px] sm:text-[12px]">
                Our Commitment
              </span>
            </div>

            <h2 className="font-serif text-[28px] sm:text-[34px] xl:text-[38px] font-bold tracking-tight leading-[1.15] text-[#FFFFFF]">
              The Highest Quality{" "}
              <span className="italic text-[#F6BD35]">Clean Nutrition</span>
            </h2>

            <div className="w-14 h-[3.5px] bg-[#E5A922] my-4 rounded-full" />

            <p className="text-[#EAD7C4] font-normal text-[14px] sm:text-[15.5px] leading-[1.65] mb-7 max-w-xl">
              At Nirvana Nuts, we are committed to delivering premium makhana snacks and high-quality bulk whey protein that support modern, health-conscious lifestyles. Our philosophy blends traditional plant-based nutrition with advanced processing standards.
            </p>

            <div className="grid grid-cols-2 gap-3.5 sm:gap-4 max-w-md">
              <div className="rounded-2xl bg-[#4E1E0B]/85 border border-[#F6BD35]/25 px-4 py-4 shadow-[0_10px_24px_rgba(0,0,0,0.22)]">
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#F6BD35] leading-none">
                  6+
                </p>
                <p className="text-[11px] sm:text-[11.5px] tracking-[0.14em] text-[#EBD9C6] mt-2 font-semibold uppercase">
                  Years of Trust
                </p>
              </div>

              <div className="rounded-2xl bg-[#4E1E0B]/85 border border-[#F6BD35]/25 px-4 py-4 shadow-[0_10px_24px_rgba(0,0,0,0.22)]">
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#F6BD35] leading-none">
                  100%
                </p>
                <p className="text-[11px] sm:text-[11.5px] tracking-[0.14em] text-[#EBD9C6] mt-2 font-semibold uppercase">
                  Natural &amp; Lab Tested
                </p>
              </div>
            </div>
          </div>

          <div
            className="xl:col-span-7 grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5"
            data-aos="fade-left"
            data-aos-delay="180"
          >
            {[
              {
                num: "01",
                icon: Leaf,
                title: "Premium Makhana",
                desc: "We source fox nuts directly from trusted farmers to ensure superior quality, freshness, and authentic nutrition.",
              },
              {
                num: "02",
                icon: Dumbbell,
                title: "20kg Bulk Protein",
                desc: "High-quality whey protein available in 20kg bulk packaging, ideal for gyms, supplement brands, and fitness entities.",
              },
              {
                num: "03",
                icon: Heart,
                title: "Quality & Trust",
                desc: "Every batch undergoes strict quality checks to ensure purity, consistency, and nutritional accuracy.",
              },
              {
                num: "04",
                icon: ShieldCheck,
                title: "No Harmful Additives",
                desc: "No artificial preservatives, no unnecessary fillers — just clean, performance-driven nutrition.",
              },
            ].map((card) => (
              <div
                key={card.num}
                className="group relative overflow-hidden rounded-[22px] p-5 sm:p-6 bg-gradient-to-br from-[#52200C]/90 via-[#441908]/95 to-[#361306] border border-[#F6BD35]/20 hover:border-[#F6BD35]/65 shadow-[0_14px_34px_rgba(0,0,0,0.24)] hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-[#FFF8EF]/10 border border-[#F6BD35]/30 text-[#F6BD35] group-hover:bg-[#F6BD35] group-hover:text-[#2D1B16] group-hover:border-[#F6BD35] flex items-center justify-center transition-all duration-300">
                    <card.icon size={20} strokeWidth={1.85} />
                  </div>
                  <span className="font-serif text-[22px] font-bold text-[#F6BD35]/25 group-hover:text-[#F6BD35]/55 transition-colors select-none">
                    {card.num}
                  </span>
                </div>

                <h3 className="font-serif text-[19px] sm:text-[21px] font-bold mb-2 text-[#FFFFFF] leading-snug">
                  {card.title}
                </h3>

                <p className="text-[#EAD7C4]/90 font-normal text-[13px] sm:text-[13.5px] leading-[1.6]">
                  {card.desc}
                </p>

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#F6BD35]/0 to-transparent group-hover:via-[#F6BD35]/70 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Studio */}
      <section
        data-aos="fade-up"
        className="relative bg-[#FFF9F2] py-10 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-10 xl:px-14 border-b border-[#E8D9C7] overflow-x-clip"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#F6BD35]/10 blur-3xl z-0"
        />
        <svg
          viewBox="0 0 1440 480"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-65"
        >
          <path d="M0 0H260C190 90 100 135 0 175V0Z" fill="#F5E6D3" />
          <path d="M1440 300C1320 345 1230 410 1160 480H1440V300Z" fill="#F4E2CB" />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-12 gap-8 xl:gap-12 items-start">
          <div className="xl:col-span-5 xl:sticky xl:top-24" data-aos="fade-right">
            <div className="inline-flex items-center gap-3 mb-2.5">
              <span className="w-8 h-[2.5px] rounded-full bg-[#B94720]" />
              <span className="text-[#B94720] font-semibold uppercase tracking-[0.2em] text-[11px] sm:text-[12px]">
                Got Questions?
              </span>
            </div>

            <h2 className="font-serif text-[28px] sm:text-[34px] xl:text-[38px] font-bold tracking-tight text-[#2D1B16] leading-[1.14]">
              Frequently Asked{" "}
              <span className="text-[#762B18]">Questions</span>
            </h2>

            <div className="w-14 h-[3.5px] bg-[#E5A922] my-3.5 rounded-full" />

            <p className="text-[#5E4A3E] font-normal text-[14px] sm:text-[15.5px] leading-relaxed mb-6">
              Quick answers on our slow-roasted fox nuts, nutritional benefits, nationwide delivery timelines, and 20kg commercial whey protein supply.
            </p>

            <div className="relative overflow-hidden bg-[#FFFFFF] border border-[#E5CEB3] rounded-[22px] shadow-[0_16px_38px_rgba(118,43,24,0.08)]">
              <div
                aria-hidden="true"
                className="h-1 w-full bg-gradient-to-r from-[#762B18] via-[#B94720] to-[#F6BD35]"
              />

              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <h3 className="font-sans text-[17.5px] sm:text-[19px] font-bold text-[#2D1B16] tracking-[-0.015em] leading-snug">
                    Still have a specific query?
                  </h3>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EEF5E4] border border-[#DCE8C8] text-[11px] font-semibold text-[#5A7A2C] shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6F8F3D] animate-pulse" />
                    Fast Support
                  </span>
                </div>

                <p className="text-[13.5px] text-[#5E4A3E] leading-relaxed mb-5">
                  Reach our team for custom retail hampers, pan-India wholesale orders, or B2B nutrition quotes.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact-us"
                    className="group inline-flex items-center gap-2 bg-[#5C2208] hover:bg-[#762B18] text-[#FFFFFF] text-[13px] font-semibold px-5 py-2.5 rounded-full shadow-[0_6px_16px_rgba(92,34,8,0.2)] transition-all duration-300"
                  >
                    <span>Ask Our Team</span>
                    <ArrowRight
                      size={14}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>

                  <a
                    href="https://wa.me/917782069184"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#FFF8EF] hover:bg-[#F6EBDD] border border-[#DFC4A6] text-[#762B18] text-[12.5px] font-semibold px-4 py-2 rounded-full transition-colors"
                  >
                    <span>WhatsApp Chat</span>
                  </a>
                </div>
              </div>

              <div className="px-5 sm:px-6 py-3 bg-[#F7EBDD]/65 border-t border-[#ECE0D0] flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#5E4A3E]">
                <span className="font-medium">Mon–Sat • 9:30 AM – 6:30 PM IST</span>
                <a
                  href="mailto:info@nirvananuts.in"
                  className="font-semibold text-[#762B18] hover:text-[#B94720] underline underline-offset-4 decoration-[#D49B54]"
                >
                  info@nirvananuts.in
                </a>
              </div>
            </div>
          </div>

          <div className="xl:col-span-7">
            <div className="flex flex-wrap items-center gap-2 mb-4 sm:mb-5">
              {faqCategories.map((cat) => {
                const isSelected = faqCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleFaqCategoryChange(cat)}
                    className={`px-4 py-2 rounded-full text-[12.5px] sm:text-[13px] font-semibold border transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-[#762B18] border-[#762B18] text-[#FFFFFF] shadow-[0_6px_16px_rgba(118,43,24,0.2)]"
                        : "bg-[#FFFFFF]/85 border-[#E8D9C7] text-[#5E4A3E] hover:border-[#B94720]/55 hover:text-[#762B18]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="space-y-3 sm:space-y-3.5">
              {filteredFaqs.map((faq, index) => {
                const isOpen = activeIndices.includes(index);
                const numLabel = String(index + 1).padStart(2, "0");

                return (
                  <div
                    key={faq.question}
                    className={`rounded-2xl border overflow-hidden transition-all duration-300 ${
                      isOpen
                        ? "bg-[#FFFFFF] border-[#B94720]/70 shadow-[0_14px_32px_rgba(118,43,24,0.09)]"
                        : "bg-[#FFFFFF]/90 border-[#E8D9C7] hover:border-[#B94720]/50 hover:bg-[#FFFFFF]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleFAQ(index)}
                      className="w-full flex items-center justify-between gap-4 text-left px-4 py-4 sm:px-6 sm:py-4 focus:outline-hidden cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`w-8 h-8 rounded-xl text-[12px] font-bold flex items-center justify-center shrink-0 transition-colors duration-300 ${
                            isOpen
                              ? "bg-[#762B18] text-[#FFFFFF]"
                              : "bg-[#F6EBDD] text-[#8E3B0E] border border-[#E8D5C1]"
                          }`}
                        >
                          {numLabel}
                        </span>
                        <span className="font-sans text-[15px] sm:text-[16px] font-semibold text-[#2D1B16] tracking-[-0.01em] leading-snug">
                          {faq.question}
                        </span>
                      </div>

                      <div className="flex items-center gap-2.5 shrink-0">
                        <span
                          className={`hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium border transition-colors ${
                            isOpen
                              ? "bg-[#F6EBDD] border-[#DFC4A6] text-[#762B18]"
                              : "bg-[#FFF8EF] border-[#EBD8C3] text-[#75665D]"
                          }`}
                        >
                          {faq.tag}
                        </span>

                        <span
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                            isOpen
                              ? "bg-[#762B18] text-[#FFFFFF] rotate-45"
                              : "bg-[#FFF8EF] border border-[#E8D9C7] text-[#75665D]"
                          }`}
                        >
                          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5" aria-hidden="true">
                            <path d="M8 3.2v9.6M3.2 8h9.6" strokeLinecap="round" />
                          </svg>
                        </span>
                      </div>
                    </button>

                    <div
                      className={`transition-all duration-300 ease-in-out overflow-hidden ${
                        isOpen
                          ? "max-h-[320px] border-t border-[#F0E2D2]"
                          : "max-h-0"
                      }`}
                    >
                      <div className="px-5 py-4 sm:px-6 sm:py-5 bg-gradient-to-br from-[#FFFDF9] to-[#F7EBDD]/40">
                        <p className="text-[#5E4A3E] font-normal text-[13.5px] sm:text-[14.5px] leading-relaxed pl-3.5 border-l-2 border-[#E5A922]">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section
        data-aos="fade-up"
        className="bg-[#FFF8EF] py-10 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-10 xl:px-14"
      >
        <div className="max-w-7xl mx-auto">
          <div
            className="relative rounded-[28px] sm:rounded-[34px] overflow-hidden border border-[#8E3B0E]/20 shadow-[0_24px_56px_rgba(74,25,7,0.16)]"
            style={{
              background:
                "linear-gradient(112deg, #471705 0%, #6A250B 54%, #4B1907 100%)",
            }}
          >
            <svg
              viewBox="0 0 1200 420"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-20"
            >
              <circle cx="960" cy="210" r="240" stroke="#F6BD35" strokeWidth="1.2" strokeDasharray="6 8" />
              <circle cx="960" cy="210" r="175" fill="#F6BD35" fillOpacity="0.14" />
              <path d="M0 350C240 280 420 390 720 365C920 348 1060 285 1200 325V420H0V350Z" fill="#2D1B16" fillOpacity="0.45" />
            </svg>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              <div
                className="lg:col-span-7 px-6 pt-8 pb-4 sm:px-10 sm:pt-10 lg:px-12 xl:px-14 lg:py-12"
                data-aos="fade-right"
              >
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF8EF]/10 border border-[#F6BD35]/35 text-[#F6BD35] font-semibold uppercase tracking-[0.2em] text-[11px] mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F6BD35]" />
                  Get In Touch
                </span>

                <h2 className="font-serif text-[26px] min-[460px]:text-[30px] min-[600px]:text-[36px] xl:text-[42px] font-bold tracking-tight text-[#FFFFFF] leading-[1.12] mb-3.5">
                  Ready for a{" "}
                  <span className="italic text-[#F6BD35]">Healthier</span> Snack?
                </h2>

                <p className="text-[#F6EBDD]/90 font-normal text-[14px] sm:text-[15.5px] max-w-xl leading-relaxed">
                  Have questions about our roasted makhana range or 20kg bulk protein requirements? We&apos;d love to hear from you and craft the right solution.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 mt-6 sm:mt-7">
                  <Link
                    href="/#featured-products"
                    className="group bg-[#F6BD35] hover:bg-[#FFFFFF] text-[#2D1B16] text-[13.5px] sm:text-[14px] font-bold px-7 py-3.5 rounded-full shadow-[0_10px_24px_rgba(0,0,0,0.22)] transition-all duration-300 inline-flex items-center gap-2"
                  >
                    <span>Shop Now</span>
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>

                  <Link
                    href="/contact-us"
                    className="bg-[#FFF8EF]/10 hover:bg-[#FFF8EF]/20 border border-[#FFF8EF]/35 text-[#FFFFFF] text-[13.5px] sm:text-[14px] font-semibold px-7 py-3.5 rounded-full backdrop-blur-xs transition-all duration-300"
                  >
                    Contact Us
                  </Link>
                </div>

                <div className="grid grid-cols-1 xs:grid-cols-3 gap-3 sm:gap-5 mt-7 pt-5 border-t border-[#FFF8EF]/15 text-[12px] sm:text-[12.5px] text-[#F6EBDD]/90">
                  <div className="flex items-center gap-2">
                    <Leaf size={15} className="text-[#F6BD35] shrink-0" />
                    <span>100% Roasted, Never Fried</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={15} className="text-[#F6BD35] shrink-0" />
                    <span>Lab-Tested Purity</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Package size={15} className="text-[#F6BD35] shrink-0" />
                    <span>Retail &amp; 20kg B2B Bulk</span>
                  </div>
                </div>
              </div>

              <div
                className="lg:col-span-5 relative flex flex-col items-center justify-center px-6 pb-8 pt-2 lg:py-8 lg:pr-12"
                data-aos="zoom-in"
                data-aos-delay="120"
              >
                <div className="relative flex items-center justify-center">
                  <div
                    aria-hidden="true"
                    className="absolute w-52 h-52 sm:w-64 sm:h-64 xl:w-72 xl:h-72 rounded-full bg-gradient-to-tr from-[#F6BD35]/30 via-[#B94720]/25 to-[#FFF8EF]/20 blur-xl"
                  />

                  <div className="relative w-[225px] sm:w-[260px] xl:w-[295px] drop-shadow-[0_24px_38px_rgba(20,6,2,0.55)]">
                    <Image
                      src="/footer-makhana-bowl-v3.png"
                      alt="Stoneware bowl filled with slow-roasted Nirvana Nuts makhana"
                      width={772}
                      height={653}
                      unoptimized
                      className="w-full h-auto block object-contain"
                    />
                  </div>

                  <div className="hidden sm:flex items-center gap-2 absolute -top-1 -right-2 xl:-right-4 bg-[#FFFDF8] text-[#2D1B16] border border-[#DFB977] rounded-full px-3.5 py-1.5 shadow-[0_10px_24px_rgba(0,0,0,0.22)]">
                    <Sprout size={14} className="text-[#B94720]" />
                    <span className="text-[11px] font-bold tracking-wide">
                      Farm-Fresh Bihar Harvest
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section
        data-aos="fade-up"
        onMouseEnter={() => setIsReviewPaused(true)}
        onMouseLeave={() => setIsReviewPaused(false)}
        className="relative bg-[#FFF8EF] py-10 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-10 xl:px-14 border-t border-[#E8D9C7] overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[340px] rounded-full bg-[#F6BD35]/10 blur-3xl z-0"
        />
        <svg
          viewBox="0 0 1440 460"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-70"
        >
          <path d="M0 320C140 345 250 400 330 460H0V320Z" fill="#F5E5D1" />
          <path d="M1440 0H1160C1245 70 1335 110 1440 135V0Z" fill="#F6EBDD" />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-8 sm:mb-10">
            <div>
              <div className="inline-flex items-center gap-3 mb-2.5">
                <span className="w-8 h-[2.5px] rounded-full bg-[#B94720]" />
                <span className="text-[#B94720] font-semibold uppercase tracking-[0.2em] text-[11px] sm:text-[12px]">
                  Verified Testimonials
                </span>
              </div>
              <h2 className="font-serif [font-variant-numeric:lining-nums] text-[28px] sm:text-[34px] xl:text-[38px] font-bold tracking-tight text-[#2D1B16] leading-[1.14]">
                Loved by{" "}
                <span className="text-[#762B18] underline decoration-[#F6BD35]/70 decoration-2 underline-offset-4">
                  70K+
                </span>{" "}
                Happy Customers
              </h2>
              <p className="text-[#5E4A3E] font-normal text-[14px] sm:text-[15.5px] mt-2.5 max-w-xl">
                Real words from everyday snack lovers and fitness brands who choose Nirvana Nuts.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between xl:justify-end gap-3.5">
              <div className="inline-flex items-center gap-3.5 bg-[#FFFFFF] border border-[#E5D2BC] rounded-2xl px-4 py-2.5 shadow-[0_8px_22px_rgba(92,34,8,0.06)]">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#762B18] to-[#B94720] text-[#F6BD35] flex items-center justify-center font-sans text-base font-bold shrink-0">
                  ★
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-sans text-[19px] font-extrabold tabular-nums text-[#2D1B16] leading-none">
                      4.9 / 5
                    </span>
                    <span className="text-[#F59E0B] text-[13px] tracking-wider" aria-hidden="true">
                      ★★★★★
                    </span>
                  </div>
                  <p className="text-[11px] font-semibold text-[#75665D] uppercase tracking-wider mt-0.5">
                    70K+ Happy Customers
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setCurrent((prev) => (prev - 1 + totalReviewCount) % totalReviewCount)
                  }
                  aria-label="Previous customer reviews"
                  className="w-10 h-10 rounded-full bg-[#FFFFFF] border border-[#E5D2BC] hover:bg-[#5C2208] hover:text-[#FFFFFF] hover:border-[#5C2208] text-[#2D1B16] shadow-xs flex items-center justify-center cursor-pointer transition-all duration-200"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => setCurrent((prev) => (prev + 1) % totalReviewCount)}
                  aria-label="Next customer reviews"
                  className="w-10 h-10 rounded-full bg-[#FFFFFF] border border-[#E5D2BC] hover:bg-[#5C2208] hover:text-[#FFFFFF] hover:border-[#5C2208] text-[#2D1B16] shadow-xs flex items-center justify-center cursor-pointer transition-all duration-200"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>

          {visibleReviews.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6 items-stretch">
              {visibleReviews.map((rev) => (
                <article
                  key={`${rev.id}-${current}`}
                  className="group relative overflow-hidden rounded-[22px] bg-[#FFFDF9] border border-[#E6D3BC] hover:border-[#B94720]/55 shadow-[0_10px_28px_rgba(92,34,8,0.06)] hover:shadow-[0_18px_38px_rgba(92,34,8,0.11)] flex flex-col justify-between transition-all duration-300"
                >
                  <div
                    aria-hidden="true"
                    className="h-[3px] w-full bg-gradient-to-r from-[#E6D3BC]/65 via-[#B94720]/45 to-[#E6D3BC]/65 group-hover:from-[#762B18] group-hover:via-[#F6BD35] group-hover:to-[#B94720] transition-all duration-300"
                  />

                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div
                          className="flex items-center gap-0.5 text-[14px]"
                          aria-label={`Rated ${rev.rating} out of 5 stars`}
                        >
                          <span className="text-[#F59E0B]">
                            {"★".repeat(rev.rating)}
                          </span>
                          <span className="text-[#E5D3BE]">
                            {"★".repeat(5 - rev.rating)}
                          </span>
                        </div>

                        <svg
                          viewBox="0 0 36 28"
                          fill="currentColor"
                          aria-hidden="true"
                          className="w-7 h-5 shrink-0 text-[#DFC4A6]/75 group-hover:text-[#D4A45A] transition-colors"
                        >
                          <path d="M8.4 13.8C12 13.8 14.8 16.5 14.8 20.1C14.8 23.8 11.9 26.6 8.1 26.6C3.7 26.6 0.6 23.1 0.6 17.6C0.6 9.8 6.1 3.4 13.3 0.9L14.9 4.5C10.5 6.4 7.7 9.9 7.2 13.9C7.6 13.8 8 13.8 8.4 13.8ZM27.6 13.8C31.2 13.8 34 16.5 34 20.1C34 23.8 31.1 26.6 27.3 26.6C22.9 26.6 19.8 23.1 19.8 17.6C19.8 9.8 25.3 3.4 32.5 0.9L34.1 4.5C29.7 6.4 26.9 9.9 26.4 13.9C26.8 13.8 27.2 13.8 27.6 13.8Z" />
                        </svg>
                      </div>

                      <p className="font-sans text-[14.5px] sm:text-[15px] leading-[1.7] text-[#3B2A22]">
                        &ldquo;{rev.text}&rdquo;
                      </p>
                    </div>
                  </div>

                  <header className="px-6 py-4 bg-[#F7EBDD]/60 border-t border-[#EDE0CF] flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#762B18] to-[#B94720] text-[#FFFFFF] flex items-center justify-center font-sans font-bold text-[14px] shadow-xs shrink-0">
                        {rev.name.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-sans text-[14.5px] sm:text-[15px] font-bold text-[#2D1B16] tracking-tight truncate">
                          {rev.name}
                        </h3>
                        <p className="text-[12px] text-[#75665D] font-normal truncate">
                          {rev.location}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#762B18] shrink-0">
                      <ShieldCheck size={13} />
                      Verified
                    </span>
                  </header>
                </article>
              ))}
            </div>
          )}

          <div className="flex justify-center gap-2 mt-8 sm:mt-9">
            {Array.from({ length: totalDots }).map((_, index) => {
              const targetIdx = (index * cardsPerView) % totalReviewCount;
              const isActiveDot =
                Math.floor(current / cardsPerView) === index ||
                (index === totalDots - 1 && current >= (totalDots - 1) * cardsPerView);

              return (
                <button
                  key={index}
                  type="button"
                  onClick={() => setCurrent(targetIdx)}
                  aria-label={`Go to reviews group ${index + 1}`}
                  className={`h-2 rounded-full cursor-pointer transition-all duration-300 ${
                    isActiveDot
                      ? "bg-[#762B18] w-7 shadow-xs"
                      : "bg-[#E2CEB6] w-2 hover:bg-[#B94720]"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
