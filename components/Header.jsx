"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  ShoppingCart,
  UserRound,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  Heart,
  Search,
  LayoutGrid,
  ArrowUpRight,
  LogOut,
  ShieldCheck,
} from "lucide-react";
import { subscribeWishlist } from "@/customerService/wishlistService";
import { subscribeCartCount } from "@/customerService/cartService";
import { doc, getDoc } from "firebase/firestore";
import { signOut } from "firebase/auth";
import { auth, db } from "@/lib/firebase";
import { toast } from "react-toastify";

const SHOP_ALL_RAIL = [
  {
    name: "Plain Makhana",
    image: "/makhana-product-image/plain classic makhana  2nd image.webp",
    alt: "Plain Classic Makhana roasted fox nuts",
    link: "/plain-makhana",
    imgClass: "object-cover object-center",
    wellClass: "bg-[#FAF4EB]",
  },
  {
    name: "Modern Spicy",
    image: "/makhana-product-image/Modern Spicy Makhana 3rd image.webp",
    alt: "Modern Spicy Makhana gourmet fox nuts",
    link: "/modern-spicy-makhana",
    imgClass: "object-cover object-center",
    wellClass: "bg-[#FAF4EB]",
  },
  {
    name: "Sweet Gourmet",
    image: "/makhana-product-image/Sweet Makhana 2nd image.webp",
    alt: "Sweet Gourmet Makhana healthy dessert snack",
    link: "/sweet-makhana",
    imgClass: "object-cover object-center",
    wellClass: "bg-[#FAF4EB]",
  },
  {
    name: "Fusion Spicy",
    image: "/makhana-product-image/Fusion Spicy Makhana 2nd image.webp",
    alt: "Fusion Spicy Makhana roasted fox nuts",
    link: "/fusion-makhana",
    imgClass: "object-cover object-center",
    wellClass: "bg-[#FAF4EB]",
  },
  {
    name: "Whey WPC 80",
    image: "/entc-protein.jpeg",
    alt: "Bulk Whey Protein Concentrate 80 ENTC 20kg",
    link: "/food-ingredients/whey-protein/whey-protein-concentrate-80-instant-entc",
    imgClass: "object-contain p-1.5",
    wellClass: "bg-[#FFFFFF]",
  },
  {
    name: "Micellar Casein",
    image: "/macellar-casein.jpeg",
    alt: "Micellar Casein 85 bulk protein ingredient",
    link: "/food-ingredients/micellar-casein-85",
    imgClass: "object-contain p-1.5",
    wellClass: "bg-[#FFFFFF]",
  },
  {
    name: "Plant Protein",
    image: "/pea-protein-80.webp",
    alt: "Pea Protein 80 plant-based ingredient",
    link: "/food-ingredients/pea-protein-80",
    imgClass: "object-contain p-1.5",
    wellClass: "bg-[#FFFFFF]",
  },
  {
    name: "All Ingredients",
    image: "/food-ingrident-image.webp",
    alt: "Nirvana Nuts wholesale food ingredients catalog",
    link: "/food-ingredients",
    imgClass: "object-cover object-[86%_center] scale-[1.15]",
    wellClass: "bg-[#FBF5EC]",
  },
];

const SEARCH_CATALOG = [
  {
    name: "Classic Plain Makhana",
    category: "Roasted Fox Nuts",
    path: "/plain-makhana",
    image: "/makhana-product-image/plain classic makhana  2nd image.webp",
    keywords: "plain classic salted roasted fox nuts makhana snack",
  },
  {
    name: "Modern Spicy Makhana",
    category: "Roasted Fox Nuts",
    path: "/modern-spicy-makhana",
    image: "/makhana-product-image/Modern Spicy Makhana 3rd image.webp",
    keywords: "modern spicy flavored masala herb makhana fox nuts",
  },
  {
    name: "Sweet Gourmet Makhana",
    category: "Roasted Fox Nuts",
    path: "/sweet-makhana",
    image: "/makhana-product-image/Sweet Makhana 2nd image.webp",
    keywords: "sweet gourmet caramel dessert fox nuts makhana",
  },
  {
    name: "Fusion Spicy Makhana",
    category: "Roasted Fox Nuts",
    path: "/fusion-makhana",
    image: "/makhana-product-image/Fusion Spicy Makhana 2nd image.webp",
    keywords: "fusion spicy peri chili hot masala makhana fox nuts",
  },
  {
    name: "Whey Protein Concentrate 80 Instant (ENTC)",
    category: "Whey Protein • 20 Kg",
    path: "/food-ingredients/whey-protein/whey-protein-concentrate-80-instant-entc",
    image: "/entc-protein.jpeg",
    keywords: "wpc 80 bulk whey protein entc poland 20kg concentrate",
  },
  {
    name: "Whey Protein Concentrate 80 Instant (Valley Queen)",
    category: "Whey Protein • 20 Kg",
    path: "/food-ingredients/whey-protein/whey-protein-concentrate-80-instant-valley-queen",
    image: "/valley-queen-protein.jpeg",
    keywords: "wpc 80 valley queen usa bulk whey protein 20kg",
  },
  {
    name: "Sunpro Instant Protein Concentrate WPC 80",
    category: "Whey Protein • 20 Kg",
    path: "/food-ingredients/whey-protein/sunpro-instant-protein-concentrate-instant-wpc-80",
    image: "/sunpro-whey-protein-concentrate-wpc-80 (1).webp",
    keywords: "sunpro australia whey protein concentrate wpc 80 bulk",
  },
  {
    name: "Lactose (K-Lac 2040)",
    category: "Dairy Ingredient",
    path: "/food-ingredients/lactose/lactose(k-lac)",
    image: "/lactose.jpeg",
    keywords: "lactose k-lac milk sugar 200 mesh dairy",
  },
  {
    name: "Mullins Whey Lactose 200 Mesh",
    category: "Dairy Ingredient",
    path: "/food-ingredients/lactose/mullins-whey-lactose-200-mesh",
    image: "/mullins-whey-lactose.webp",
    keywords: "mullins whey lactose 200 mesh powder",
  },
  {
    name: "Micellar Casein 85",
    category: "Slow-Release Protein",
    path: "/food-ingredients/micellar-casein-85",
    image: "/macellar-casein.jpeg",
    keywords: "micellar casein 85 slow release protein inleit",
  },
  {
    name: "L-Carnitine Base",
    category: "Amino Acid",
    path: "/food-ingredients/l-carnitine-base",
    image: "/l-carnitine-base.webp",
    keywords: "l-carnitine base amino acid metabolism fat loss",
  },
  {
    name: "L-Glutamine",
    category: "Amino Acid",
    path: "/food-ingredients/l-glutamine",
    image: "/l-glutamine.webp",
    keywords: "l-glutamine recovery amino acid supplement",
  },
  {
    name: "Potassium Sorbate",
    category: "Food Preservative",
    path: "/food-ingredients/potassium-sorbate",
    image: "/potassium-sorbate.webp",
    keywords: "potassium sorbate preservative food grade",
  },
  {
    name: "Vital Wheat Gluten",
    category: "Plant Protein",
    path: "/food-ingredients/vital-wheat-gluten",
    image: "/vital-wheat-gluten.webp",
    keywords: "vital wheat gluten bakery protein",
  },
  {
    name: "Pea Protein (80%)",
    category: "Plant Protein",
    path: "/food-ingredients/pea-protein-80",
    image: "/pea-protein-80.webp",
    keywords: "pea protein 80 vegan plant isolate",
  },
  {
    name: "Isolated Soy Protein",
    category: "Plant Protein",
    path: "/food-ingredients/isolated-soy-protein",
    image: "/isolated-soy-protein.webp",
    keywords: "isolated soy protein 90 vegan plant",
  },
  {
    name: "Creatine Monohydrate",
    category: "Sports Nutrition",
    path: "/food-ingredients/creatine-monohydrate",
    image: "/creatine-monohydrate.webp",
    keywords: "creatine monohydrate micronized 200 mesh sports",
  },
];

const ANNOUNCEMENTS = [
  {
    prefix: "Free Shipping now available on orders above ₹499 across ",
    highlight: "ALL INDIA.",
    mobilePrefix: "Free Shipping above ₹499 across ",
    mobileHighlight: "ALL INDIA",
  },
  {
    prefix: "Handpicked Mithila Fox Nuts — ",
    highlight: "PLAIN, MODERN SPICY, SWEET & FUSION MAKHANA.",
    mobilePrefix: "Mithila Fox Nuts — ",
    mobileHighlight: "4 GOURMET FLAVORS",
  },
  {
    prefix: "Direct Commercial B2B Imports — ",
    highlight: "20KG BULK WHEY PROTEIN IN STOCK.",
    mobilePrefix: "Direct B2B Supply — ",
    mobileHighlight: "20KG BULK WHEY IN STOCK",
  },
  {
    prefix: "100% Natural & Lab Tested — ",
    highlight: "ROASTED, NOT FRIED.",
    mobilePrefix: "100% Natural — ",
    mobileHighlight: "ROASTED, NOT FRIED",
  },
];

const MAKHANA_LINKS = [
  {
    name: "Classic Plain Makhana",
    href: "/plain-makhana",
  },
  {
    name: "Modern Spicy Makhana",
    href: "/modern-spicy-makhana",
  },
  {
    name: "Sweet Gourmet Makhana",
    href: "/sweet-makhana",
  },
  {
    name: "Fusion Spicy Makhana",
    href: "/fusion-makhana",
  },
];

const Header = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchWrapperRef = useRef(null);
  const accountMenuRef = useRef(null);
  const shopAllCloseTimer = useRef(null);
  const searchCloseTimer = useRef(null);

  const [authUser, setAuthUser] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [accountOpen, setAccountOpen] = useState(false);

  const [openShopAll, setOpenShopAll] = useState(false);
  const [openFlavored, setOpenFlavored] = useState(false);
  const [openFood, setOpenFood] = useState(false);
  const [openWhey, setOpenWhey] = useState(false);
  const [openLactose, setOpenLactose] = useState(false);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProduct, setMobileProduct] = useState(false);
  const [mobileFoodOpen, setMobileFoodOpen] = useState(false);
  const [mobileWheyOpen, setMobileWheyOpen] = useState(false);
  const [mobileLactoseOpen, setMobileLactoseOpen] = useState(false);

  const [wishlistCount, setWishlistCount] = useState(0);
  const [cartCount, setCartCount] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [announcementIdx, setAnnouncementIdx] = useState(0);

  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  const handleShopAllEnter = () => {
    if (shopAllCloseTimer.current) {
      clearTimeout(shopAllCloseTimer.current);
      shopAllCloseTimer.current = null;
    }
    setOpenShopAll(true);
  };

  const handleShopAllLeave = () => {
    shopAllCloseTimer.current = setTimeout(() => {
      setOpenShopAll(false);
    }, 140);
  };

  const handleSearchEnter = () => {
    if (searchCloseTimer.current) {
      clearTimeout(searchCloseTimer.current);
      searchCloseTimer.current = null;
    }
    setSearchOpen(true);
  };

  const handleSearchLeave = () => {
    searchCloseTimer.current = setTimeout(() => {
      setSearchOpen(false);
    }, 120);
  };

  const foodIngredientsList = [
    {
      name: "Whey Proteins",
      hasSub: true,
      isOpen: openWhey,
      setOpen: setOpenWhey,
      subItems: [
        { name: "Whey Protein Concentrate 80 Instant (ENTC)", path: "/food-ingredients/whey-protein/whey-protein-concentrate-80-instant-entc" },
        { name: "Whey Protein Concentrate 80 Instant (Valley Queen)", path: "/food-ingredients/whey-protein/whey-protein-concentrate-80-instant-valley-queen" },
        { name: "Sunpro Instant Protein Concentrate Instant WPC 80", path: "/food-ingredients/whey-protein/sunpro-instant-protein-concentrate-instant-wpc-80" },
      ],
    },
    {
      name: "Lactose",
      hasSub: true,
      isOpen: openLactose,
      setOpen: setOpenLactose,
      subItems: [
        { name: "Lactose (K-Lac)", path: "/food-ingredients/lactose/lactose(k-lac)" },
        { name: "Mullins Whey Lactose 200 Mesh", path: "/food-ingredients/lactose/mullins-whey-lactose-200-mesh" },
      ],
    },
    { name: "Micellar Casein 85", hasSub: false, path: "/food-ingredients/micellar-casein-85" },
    { name: "L-Carnitine Base", hasSub: false, path: "/food-ingredients/l-carnitine-base" },
    { name: "L-Glutamine", hasSub: false, path: "/food-ingredients/l-glutamine" },
    { name: "Potassium Sorbate", hasSub: false, path: "/food-ingredients/potassium-sorbate" },
    { name: "Vital Wheat Gluten", hasSub: false, path: "/food-ingredients/vital-wheat-gluten" },
    { name: "Pea Protein (80%)", hasSub: false, path: "/food-ingredients/pea-protein-80" },
    { name: "Isolated Soy Protein", hasSub: false, path: "/food-ingredients/isolated-soy-protein" },
    { name: "Creatine Monohydrate", hasSub: false, path: "/food-ingredients/creatine-monohydrate" },
  ];

  const foodIngredientsMobileList = [
    {
      name: "Whey Proteins",
      hasSub: true,
      isOpen: mobileWheyOpen,
      setOpen: setMobileWheyOpen,
      subItems: [
        { name: "Whey Protein Concentrate 80 Instant (ENTC)", path: "/food-ingredients/whey-protein/whey-protein-concentrate-80-instant-entc" },
        { name: "Whey Protein Concentrate 80 Instant (Valley Queen)", path: "/food-ingredients/whey-protein/whey-protein-concentrate-80-instant-valley-queen" },
        { name: "Sunpro Instant Protein Concentrate Instant WPC 80", path: "/food-ingredients/whey-protein/sunpro-instant-protein-concentrate-instant-wpc-80" },
      ],
    },
    {
      name: "Lactose",
      hasSub: true,
      isOpen: mobileLactoseOpen,
      setOpen: setMobileLactoseOpen,
      subItems: [
        { name: "Lactose (K-Lac)", path: "/food-ingredients/lactose/lactose(k-lac)" },
        { name: "Mullins Whey Lactose 200 Mesh", path: "/food-ingredients/lactose/mullins-whey-lactose-200-mesh" },
      ],
    },
    { name: "Micellar Casein 85", hasSub: false, path: "/food-ingredients/micellar-casein-85" },
    { name: "L-Carnitine Base", hasSub: false, path: "/food-ingredients/l-carnitine-base" },
    { name: "L-Glutamine", hasSub: false, path: "/food-ingredients/l-glutamine" },
    { name: "Potassium Sorbate", hasSub: false, path: "/food-ingredients/potassium-sorbate" },
    { name: "Vital Wheat Gluten", hasSub: false, path: "/food-ingredients/vital-wheat-gluten" },
    { name: "Pea Protein (80%)", hasSub: false, path: "/food-ingredients/pea-protein-80" },
    { name: "Isolated Soy Protein", hasSub: false, path: "/food-ingredients/isolated-soy-protein" },
    { name: "Creatine Monohydrate", hasSub: false, path: "/food-ingredients/creatine-monohydrate" },
  ];

  useEffect(() => {
    const unsubWishlist = subscribeWishlist((items) => {
      setWishlistCount(items?.length || 0);
    });
    const unsubCartCount = subscribeCartCount((qty) => {
      setCartCount(qty || 0);
    });

    let isMounted = true;

    const unsubAuth = auth.onAuthStateChanged(async (user) => {
      if (!isMounted) return;

      if (user) {
        setAuthUser(user);
        try {
          const userSnap = await getDoc(doc(db, "users", user.uid));
          if (isMounted) {
            setUserRole(userSnap.exists() ? userSnap.data().role || "customer" : "customer");
          }
        } catch (err) {
          if (isMounted) setUserRole("customer");
        }
      } else {
        setAuthUser(null);
        setUserRole(null);
        setAccountOpen(false);
      }
    });

    return () => {
      isMounted = false;
      unsubWishlist && unsubWishlist();
      unsubCartCount && unsubCartCount();
      unsubAuth && unsubAuth();
      if (shopAllCloseTimer.current) clearTimeout(shopAllCloseTimer.current);
      if (searchCloseTimer.current) clearTimeout(searchCloseTimer.current);
    };
  }, []);

  const handleHeaderLogout = async () => {
    try {
      setAccountOpen(false);
      setMobileOpen(false);
      await signOut(auth);
      toast.success("Signed out successfully");
      if (pathname?.startsWith("/customer") || pathname?.startsWith("/admin")) {
        router.replace("/login");
      }
    } catch (error) {
      toast.error("Failed to sign out");
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setAnnouncementIdx((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchWrapperRef.current && !searchWrapperRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
      if (accountMenuRef.current && !accountMenuRef.current.contains(e.target)) {
        setAccountOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return SEARCH_CATALOG.slice(0, 6);
    return SEARCH_CATALOG.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [searchQuery]);

  const handleSearchSelect = (path) => {
    setSearchOpen(false);
    setSearchQuery("");
    router.push(path);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchResults.length > 0) {
      handleSearchSelect(searchResults[0].path);
    }
  };

  const activeAnnouncement = ANNOUNCEMENTS[announcementIdx];

  return (
    <>
      {/* 1. TOP ANNOUNCEMENT STRIP (12px, Dark Brown #762B18, Mustard Accent #F6BD35) */}
      <div
        className="w-full h-8 bg-[#762B18] text-[#FFFFFF] overflow-hidden relative z-40"
        role="region"
        aria-label="Latest Announcements"
      >
        <div className="h-8 max-w-7xl mx-auto px-3 sm:px-4 flex items-center justify-center text-center">
          <p className="font-sans text-[11px] min-[560px]:text-[12px] font-medium tracking-wide truncate">
            <span className="min-[560px]:hidden">
              {activeAnnouncement.mobilePrefix}
              <span className="text-[#F6BD35] font-semibold tracking-wider">
                {activeAnnouncement.mobileHighlight}
              </span>
            </span>
            <span className="hidden min-[560px]:inline">
              {activeAnnouncement.prefix}
              <span className="text-[#F6BD35] font-semibold tracking-wider">
                {activeAnnouncement.highlight}
              </span>
            </span>
          </p>
        </div>
      </div>

      <header
        className={`sticky top-0 left-0 w-full z-40 transition-shadow duration-300 font-sans ${
          scrolled
            ? "bg-[#FFFFFF]/95 backdrop-blur-md shadow-[0_8px_30px_rgba(45,27,22,0.10)] border-b border-[#E8D9C7]"
            : "bg-[#FFFFFF] border-b border-[#E8D9C7]"
        }`}
      >
        {/* 2. UPPER TIER: FULL ORIGINAL LOGO + LIVE SEARCH + UTILITY ACTIONS */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6" ref={searchWrapperRef}>
          <div className="h-14 sm:h-16 xl:h-[68px] flex items-center justify-between gap-2 sm:gap-4">
            {/* Original Full Brand Logo */}
            <Link
              href="/"
              aria-label="Nirvana Nuts Home"
              className="flex items-center shrink-0 group py-1"
            >
              <Image
                src="/nirvana-logo.avif"
                alt="Nirvana Nuts — Premium Roasted Makhana & Bulk Ingredients Logo"
                width={92}
                height={62}
                priority
                className="h-10 sm:h-12 xl:h-[58px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </Link>

            {/* Desktop Center Live Search Pill */}
            <div
              className="hidden xl:block flex-1 max-w-[540px] relative"
              onMouseEnter={handleSearchEnter}
              onMouseLeave={handleSearchLeave}
            >
              <form onSubmit={handleSearchSubmit} className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchOpen(true);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") setSearchOpen(false);
                  }}
                  placeholder="Search Products — Makhana, Whey Protein, Ingredients..."
                  aria-label="Search Products"
                  className="w-full h-9 pl-5 pr-16 rounded-full bg-[#FFF8EF] hover:bg-[#F6EBDD] focus:bg-[#FFFFFF] text-[14px] font-normal text-[#2D1B16] placeholder:text-[#75665D] border border-[#E8D9C7] focus:border-[#762B18] focus:outline-none focus:ring-2 focus:ring-[#762B18]/15 transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-10 top-1/2 -translate-y-1/2 text-[#75665D] hover:text-[#2D1B16] p-1 cursor-pointer"
                  >
                    <X size={14} />
                  </button>
                )}
                <button
                  type="submit"
                  aria-label="Submit search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#762B18] hover:text-[#B94720] transition-colors cursor-pointer"
                >
                  <Search size={17} strokeWidth={2.2} />
                </button>
              </form>

              {/* Live Search Dropdown */}
              {searchOpen && (
                <div className="absolute left-0 right-0 top-full pt-2 z-50">
                  <div className="bg-[#FFFFFF] rounded-2xl shadow-[0_20px_50px_rgba(45,27,22,0.16)] border border-[#E8D9C7] overflow-hidden">
                    <div className="px-4 py-2.5 bg-[#F6EBDD] border-b border-[#E8D9C7] flex items-center justify-between">
                      <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#2D1B16]">
                        {searchQuery.trim() ? `Matches (${searchResults.length})` : "Popular Selections"}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSearchOpen(false)}
                        className="text-[12px] font-medium text-[#75665D] hover:text-[#B94720] uppercase tracking-wider cursor-pointer"
                      >
                        Close
                      </button>
                    </div>
                    {searchResults.length > 0 ? (
                      <div className="max-h-80 overflow-y-auto divide-y divide-[#E8D9C7]/60">
                        {searchResults.map((item) => (
                          <button
                            key={item.path}
                            type="button"
                            onClick={() => handleSearchSelect(item.path)}
                            className="w-full px-4 py-2.5 flex items-center gap-3 text-left hover:bg-[#FFF8EF] transition-colors cursor-pointer group"
                          >
                            <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#E8D9C7] bg-[#F6EBDD] shrink-0">
                              <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                sizes="40px"
                                className="object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-[14px] font-semibold text-[#2D1B16] group-hover:text-[#B94720] truncate">
                                {item.name}
                              </p>
                              <p className="text-[12px] font-normal text-[#75665D] uppercase tracking-wider">
                                {item.category}
                              </p>
                            </div>
                            <ArrowUpRight size={15} className="text-[#75665D] group-hover:text-[#B94720] shrink-0" />
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="px-4 py-6 text-center text-[13px] font-normal text-[#75665D]">
                        No matching products found. Try &ldquo;Makhana&rdquo;, &ldquo;Whey&rdquo;, or &ldquo;Creatine&rdquo;.
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Right Utility Actions */}
            <div className="flex items-center gap-1.5 sm:gap-3 xl:gap-4 shrink-0">
              <Link
                href="/#featured-products"
                className="hidden xl:inline-flex items-center gap-1.5 text-[14px] font-medium tracking-[0.04em] uppercase text-[#75665D] hover:text-[#B94720] transition-colors px-2 py-1"
              >
                <LayoutGrid size={15} className="text-[#762B18]" />
                <span>Best Sellers</span>
              </Link>

              <Link
                href="/wishlist"
                aria-label="Open wishlist"
                className="relative p-1.5 text-[#2D1B16] hover:text-[#B94720] transition-colors"
              >
                <Heart size={20} strokeWidth={1.9} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-[#762B18] text-[#FFFFFF] text-[10px] font-semibold h-4 w-4 rounded-full flex items-center justify-center border border-[#FFFFFF]">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {authUser ? (
                <div className="relative" ref={accountMenuRef}>
                  <button
                    type="button"
                    onClick={() => setAccountOpen((prev) => !prev)}
                    aria-label="Account Menu"
                    aria-expanded={accountOpen}
                    className="relative p-1.5 text-[#762B18] hover:text-[#B94720] transition-colors cursor-pointer"
                  >
                    <UserRound size={20} strokeWidth={2.05} />
                    <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#1C6E3F] border-2 border-[#FFFFFF]" />
                  </button>

                  {accountOpen && (
                    <div className="absolute right-0 top-full mt-2 w-60 rounded-2xl bg-[#FFFFFF] border border-[#E8D9C7] shadow-[0_18px_40px_rgba(45,27,22,0.16)] overflow-hidden z-50">
                      <div className="px-4 py-3 bg-[#FFF8EF] border-b border-[#E8D9C7]">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#762B18]">
                            {userRole === "admin" ? "Administrator" : "Signed In"}
                          </span>
                          {userRole === "admin" && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#762B18] text-[#FFFFFF] text-[9.5px] font-bold uppercase">
                              <ShieldCheck size={10} />
                              Admin
                            </span>
                          )}
                        </div>
                        <p className="text-[12.5px] font-semibold text-[#2D1B16] truncate mt-0.5">
                          {authUser.email || "Account Member"}
                        </p>
                      </div>

                      <div className="p-1.5 space-y-0.5 text-[13px] font-medium text-[#2D1B16]">
                        {userRole === "admin" ? (
                          <Link
                            href="/admin"
                            onClick={() => setAccountOpen(false)}
                            className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#FFF8EF] hover:text-[#762B18] transition-colors"
                          >
                            <ShieldCheck size={15} className="text-[#762B18]" />
                            <span>Admin Console</span>
                          </Link>
                        ) : null}

                        <Link
                          href="/customer"
                          onClick={() => setAccountOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#FFF8EF] hover:text-[#762B18] transition-colors"
                        >
                          <UserRound size={15} className="text-[#762B18]" />
                          <span>My Account &amp; Orders</span>
                        </Link>

                        <Link
                          href="/cart"
                          onClick={() => setAccountOpen(false)}
                          className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-[#FFF8EF] hover:text-[#762B18] transition-colors"
                        >
                          <span className="flex items-center gap-2.5">
                            <ShoppingCart size={15} className="text-[#762B18]" />
                            <span>My Cart</span>
                          </span>
                          {cartCount > 0 && (
                            <span className="text-[11px] font-bold bg-[#762B18] text-white px-2 py-0.5 rounded-full">
                              {cartCount}
                            </span>
                          )}
                        </Link>

                        <Link
                          href="/wishlist"
                          onClick={() => setAccountOpen(false)}
                          className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-[#FFF8EF] hover:text-[#762B18] transition-colors"
                        >
                          <span className="flex items-center gap-2.5">
                            <Heart size={15} className="text-[#762B18]" />
                            <span>Wishlist</span>
                          </span>
                          {wishlistCount > 0 && (
                            <span className="text-[11px] font-bold bg-[#F6EBDD] text-[#762B18] px-2 py-0.5 rounded-full">
                              {wishlistCount}
                            </span>
                          )}
                        </Link>

                        <div className="pt-1 mt-1 border-t border-[#F1E6D8]">
                          <button
                            type="button"
                            onClick={handleHeaderLogout}
                            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[#B91C1C] hover:bg-[#FEF2F2] font-semibold transition-colors cursor-pointer"
                          >
                            <LogOut size={15} />
                            <span>Sign Out</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href="/login"
                  aria-label="Account Login"
                  className="p-1.5 text-[#2D1B16] hover:text-[#B94720] transition-colors"
                >
                  <UserRound size={20} strokeWidth={1.9} />
                </Link>
              )}

              <Link
                href="/cart"
                aria-label="Open shopping cart"
                className="relative p-1.5 text-[#762B18] hover:text-[#B94720] transition-colors"
              >
                <ShoppingCart size={20} strokeWidth={2.05} />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-[#2D1B16] text-[#FFFFFF] text-[10px] font-semibold h-4 w-4 rounded-full flex items-center justify-center border border-[#FFFFFF]">
                    {cartCount}
                  </span>
                )}
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-controls="mobile-navigation-drawer"
                aria-expanded={mobileOpen}
                className="xl:hidden p-1.5 text-[#2D1B16] hover:text-[#B94720] transition-colors cursor-pointer"
              >
                <Menu size={24} />
              </button>
            </div>
          </div>

          {/* Mobile Search Bar Row (Visible < xl) */}
          <div className="xl:hidden h-11 pb-2 flex items-center relative">
            <form onSubmit={handleSearchSubmit} className="w-full relative">
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchOpen(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchOpen(true);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setSearchOpen(false);
                }}
                placeholder="Search Makhana, Whey Protein..."
                aria-label="Search Products Mobile"
                className="w-full h-9 pl-4 pr-12 rounded-full bg-[#FFF8EF] focus:bg-[#FFFFFF] text-[13px] font-normal text-[#2D1B16] placeholder:text-[#75665D] border border-[#E8D9C7] focus:border-[#762B18] focus:outline-none transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-8 top-1/2 -translate-y-1/2 text-[#75665D] p-1"
                >
                  <X size={13} />
                </button>
              )}
              <button
                type="submit"
                aria-label="Submit mobile search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#762B18]"
              >
                <Search size={15} />
              </button>
            </form>

            {searchOpen && (
              <div className="absolute left-0 right-0 top-[calc(100%+4px)] bg-[#FFFFFF] rounded-2xl shadow-2xl border border-[#E8D9C7] overflow-hidden z-50">
                {searchResults.length > 0 ? (
                  <div className="max-h-72 overflow-y-auto divide-y divide-[#E8D9C7]/60">
                    {searchResults.map((item) => (
                      <button
                        key={item.path}
                        type="button"
                        onClick={() => handleSearchSelect(item.path)}
                        className="w-full px-3.5 py-2.5 flex items-center gap-3 text-left hover:bg-[#FFF8EF] cursor-pointer"
                      >
                        <div className="relative w-8 h-8 rounded-full overflow-hidden border border-[#E8D9C7] bg-[#F6EBDD] shrink-0">
                          <Image src={item.image} alt={item.name} fill sizes="32px" className="object-cover" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[13px] font-semibold text-[#2D1B16] truncate">{item.name}</p>
                          <p className="text-[11px] font-normal text-[#75665D]">{item.category}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="px-4 py-5 text-center text-[13px] font-normal text-[#75665D]">
                    No matching products found.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* 3. LOWER TIER: NAVIGATION BAR (Inter Medium 500, 14–15px; Button Inter SemiBold 600) */}
        <nav
          className="hidden xl:block border-t border-[#E8D9C7] bg-[#FFF8EF] relative"
          aria-label="Main Brand Navigation"
        >
          <div className="max-w-7xl mx-auto px-6 h-11 flex items-center justify-between">
            {/* Left Navigation Group */}
            <div className="flex items-center gap-7">
              {/* SHOP ALL Pill Trigger (Inter SemiBold 600, 14px) */}
              <div
                onMouseEnter={handleShopAllEnter}
                onMouseLeave={handleShopAllLeave}
                className="py-1"
              >
                <button
                  type="button"
                  aria-haspopup="true"
                  aria-expanded={openShopAll}
                  className={`inline-flex items-center gap-1.5 rounded-full border-2 px-4 py-1 text-[14px] font-semibold tracking-[0.04em] uppercase transition-all cursor-pointer ${
                    openShopAll
                      ? "bg-[#762B18] border-[#762B18] text-[#FFFFFF] shadow-sm"
                      : "border-[#762B18] bg-[#FFFFFF] text-[#762B18] hover:bg-[#762B18] hover:text-[#FFFFFF]"
                  }`}
                >
                  <span>Shop All</span>
                  <ChevronDown
                    size={14}
                    strokeWidth={2.25}
                    className={`transition-transform duration-200 ${openShopAll ? "rotate-180" : ""}`}
                  />
                </button>
              </div>

              {/* Direct Makhana Link */}
              <Link
                href="/plain-makhana"
                className="text-[14px] 2xl:text-[15px] font-medium tracking-[0.03em] text-[#2D1B16] hover:text-[#B94720] transition-colors"
              >
                Plain Makhana
              </Link>

              {/* Flavored Makhana Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setOpenFlavored(true)}
                onMouseLeave={() => setOpenFlavored(false)}
              >
                <button
                  type="button"
                  aria-haspopup="true"
                  aria-expanded={openFlavored}
                  className="flex items-center gap-1 text-[14px] 2xl:text-[15px] font-medium tracking-[0.03em] text-[#2D1B16] hover:text-[#B94720] transition-colors cursor-pointer py-2"
                >
                  <span>Flavored Makhana</span>
                  <ChevronDown
                    size={14}
                    strokeWidth={2}
                    className={`transition-transform duration-200 ${openFlavored ? "rotate-180 text-[#B94720]" : ""}`}
                  />
                </button>

                <div
                  className={`absolute left-0 top-full bg-[#FFFFFF] rounded-xl shadow-xl p-4 border border-[#E8D9C7] min-w-[240px] transition-all duration-200 z-50 ${
                    openFlavored ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-1.5"
                  }`}
                >
                  <div className="flex flex-col gap-1.5">
                    {MAKHANA_LINKS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="text-[#2D1B16] text-[14px] font-medium hover:text-[#B94720] py-1.5 px-2.5 rounded-lg hover:bg-[#FFF8EF] transition-colors"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {/* Food Ingredients Nested Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setOpenFood(true)}
                onMouseLeave={() => setOpenFood(false)}
              >
                <Link
                  href="/food-ingredients/whey-protein/whey-protein-concentrate-80-instant-entc"
                  aria-haspopup="true"
                  aria-expanded={openFood}
                  className="flex items-center gap-1 text-[14px] 2xl:text-[15px] font-medium tracking-[0.03em] text-[#2D1B16] hover:text-[#B94720] transition-colors cursor-pointer py-2"
                >
                  <span>Food Ingredients</span>
                  <ChevronDown
                    size={14}
                    strokeWidth={2}
                    className={`transition-transform duration-200 ${openFood ? "rotate-180 text-[#B94720]" : ""}`}
                  />
                </Link>

                <div
                  className={`absolute left-0 top-full bg-[#FFFFFF] rounded-xl shadow-xl p-4 border border-[#E8D9C7] min-w-[260px] transition-all duration-200 z-50 ${
                    openFood ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-1.5"
                  }`}
                >
                  <div className="flex flex-col gap-1">
                    {foodIngredientsList.map((item, idx) =>
                      item.hasSub ? (
                        <div
                          key={idx}
                          className="relative"
                          onMouseEnter={() => item.setOpen(true)}
                          onMouseLeave={() => item.setOpen(false)}
                        >
                          <button
                            type="button"
                            className="w-full text-left text-[#2D1B16] text-[14px] font-medium hover:text-[#B94720] py-1.5 px-2.5 rounded-lg hover:bg-[#FFF8EF] transition-colors flex items-center justify-between cursor-pointer"
                          >
                            {item.name}
                            <ChevronRight size={14} className={item.isOpen ? "text-[#B94720]" : "text-[#75665D]"} />
                          </button>

                          <div
                            className={`absolute left-full top-0 ml-1.5 bg-[#FFFFFF] rounded-xl shadow-xl p-4 border border-[#E8D9C7] min-w-[290px] transition-all duration-200 z-50 ${
                              item.isOpen ? "opacity-100 visible translate-x-0" : "opacity-0 invisible -translate-x-1.5"
                            }`}
                          >
                            <div className="flex flex-col gap-1">
                              {item.subItems.map((sub, subIdx) => (
                                <Link
                                  key={subIdx}
                                  href={sub.path || "/food-ingredients"}
                                  className="text-[#2D1B16] text-[14px] font-medium hover:text-[#B94720] py-1.5 px-2.5 rounded-lg hover:bg-[#FFF8EF] transition-colors"
                                >
                                  {sub.name || sub}
                                </Link>
                              ))}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <Link
                          key={idx}
                          href={item.path || "/food-ingredients"}
                          className="text-[#2D1B16] text-[14px] font-medium hover:text-[#B94720] py-1.5 px-2.5 rounded-lg hover:bg-[#FFF8EF] transition-colors"
                        >
                          {item.name}
                        </Link>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Navigation Group */}
            <div className="flex items-center gap-7">
              <Link
                href="/"
                className="text-[14px] 2xl:text-[15px] font-medium tracking-[0.03em] text-[#2D1B16] hover:text-[#B94720] transition-colors"
              >
                Home
              </Link>
              <Link
                href="/about-us"
                className="text-[14px] 2xl:text-[15px] font-medium tracking-[0.03em] text-[#2D1B16] hover:text-[#B94720] transition-colors"
              >
                About Us
              </Link>
              <Link
                href="/contact-us"
                className="text-[14px] 2xl:text-[15px] font-medium tracking-[0.03em] text-[#2D1B16] hover:text-[#B94720] transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* FULL-WIDTH CIRCULAR CATEGORY RAIL MEGA-PANEL ON "SHOP ALL" HOVER */}
          <div
            onMouseEnter={handleShopAllEnter}
            onMouseLeave={handleShopAllLeave}
            className={`absolute left-0 right-0 top-full bg-[#FFF8EF] border-t border-b border-[#E8D9C7] shadow-[0_24px_60px_rgba(45,27,22,0.14)] transition-all duration-200 z-50 ${
              openShopAll
                ? "opacity-100 visible translate-y-0"
                : "opacity-0 invisible -translate-y-2 pointer-events-none"
            }`}
          >
            <div className="max-w-7xl mx-auto px-6 py-6">
              <div className="flex flex-wrap xl:flex-nowrap items-start justify-center xl:justify-between gap-3 2xl:gap-4">
                {SHOP_ALL_RAIL.map((cat) => (
                  <Link
                    key={cat.name}
                    href={cat.link}
                    onClick={() => setOpenShopAll(false)}
                    className="group flex flex-col items-center shrink-0 w-[96px] 2xl:w-[108px] text-center"
                  >
                    <div className="relative w-[84px] h-[84px] rounded-full p-[3px] bg-gradient-to-br from-[#E8D9C7] via-[#F6EBDD] to-[#F6BD35]/70 shadow-sm group-hover:shadow-md group-hover:from-[#762B18] group-hover:to-[#B94720] transition-all duration-300">
                      <div className={`relative w-full h-full rounded-full overflow-hidden ${cat.wellClass || "bg-[#FFFFFF]"}`}>
                        <Image
                          src={cat.image}
                          alt={cat.alt}
                          fill
                          sizes="84px"
                          className={`${cat.imgClass || "object-cover object-center"} transition-transform duration-500 group-hover:scale-105`}
                        />
                      </div>
                    </div>
                    <span className="mt-2.5 text-[13px] font-semibold text-[#2D1B16] group-hover:text-[#B94720] transition-colors leading-tight">
                      {cat.name}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </nav>
      </header>

      {/* 4. MOBILE NAVIGATION DRAWER (Sibling to sticky header) */}
      <div className="xl:hidden font-sans" id="mobile-navigation-drawer">
        <div
          onClick={() => setMobileOpen(false)}
          className={`fixed inset-0 bg-[#2D1B16]/50 backdrop-blur-xs z-40 transition-opacity duration-300 ${
            mobileOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
          }`}
        />

        <div
          className={`fixed top-0 right-0 h-screen w-[280px] max-w-[85vw] bg-[#FFF8EF] text-[#2D1B16] z-50 shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col justify-between overflow-y-auto ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div>
            <div className="flex justify-between items-center p-4 border-b border-[#E8D9C7] bg-[#FFFFFF]">
              <Image
                src="/nirvana-logo.avif"
                alt="Nirvana Nuts Logo"
                width={72}
                height={48}
                className="h-10 w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="p-1.5 text-[#75665D] hover:text-[#2D1B16] cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex flex-col p-5 gap-4 text-[15px] font-medium text-[#2D1B16]">
              <Link href="/" onClick={() => setMobileOpen(false)} className="hover:text-[#B94720] transition-colors">
                Home
              </Link>

              <Link href="/about-us" onClick={() => setMobileOpen(false)} className="hover:text-[#B94720] transition-colors">
                About Us
              </Link>

              <button
                type="button"
                onClick={() => setMobileProduct(!mobileProduct)}
                aria-expanded={mobileProduct}
                className="flex justify-between items-center w-full text-left hover:text-[#B94720] transition-colors cursor-pointer"
              >
                <span>Makhana Products</span>
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-200 ${mobileProduct ? "rotate-180 text-[#762B18]" : ""}`}
                />
              </button>

              {mobileProduct && (
                <div className="pl-3 py-1.5 flex flex-col gap-2 border-l-2 border-[#762B18] text-[14px] font-medium text-[#2D1B16] bg-[#F6EBDD]/70 rounded-r-lg">
                  {MAKHANA_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="hover:text-[#B94720] py-0.5"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}

              <Link
                href="/wishlist"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between hover:text-[#B94720] transition-colors"
              >
                <span>My Wishlist</span>
                {wishlistCount > 0 && (
                  <span className="bg-[#762B18] text-[#FFFFFF] font-semibold text-[11px] px-2 py-0.5 rounded-full">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              <div className="flex justify-between items-center w-full">
                <Link
                  href="/food-ingredients"
                  onClick={() => setMobileOpen(false)}
                  className="text-left hover:text-[#B94720] transition-colors"
                >
                  Food Ingredients
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileFoodOpen(!mobileFoodOpen)}
                  aria-expanded={mobileFoodOpen}
                  aria-label="Toggle food ingredients submenu"
                  className="px-2 py-1 cursor-pointer hover:text-[#B94720]"
                >
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${mobileFoodOpen ? "rotate-180 text-[#762B18]" : ""}`}
                  />
                </button>
              </div>

              {mobileFoodOpen && (
                <div className="pl-3 py-1.5 flex flex-col gap-2 border-l-2 border-[#762B18] text-[14px] font-medium text-[#2D1B16] bg-[#F6EBDD]/70 rounded-r-lg">
                  {foodIngredientsMobileList.map((item, idx) =>
                    item.hasSub ? (
                      <div key={idx} className="flex flex-col w-full">
                        <button
                          type="button"
                          onClick={() => item.setOpen(!item.isOpen)}
                          className="flex items-center justify-between hover:text-[#B94720] py-0.5 pr-2 w-full text-left cursor-pointer"
                        >
                          {item.name}
                          <ChevronDown
                            size={14}
                            className={`transition-transform duration-200 ${item.isOpen ? "rotate-180 text-[#762B18]" : ""}`}
                          />
                        </button>

                        {item.isOpen && (
                          <div className="pl-3 py-1 mt-1 flex flex-col gap-2 border-l-2 border-[#F6BD35] text-[13px] font-normal text-[#75665D]">
                            {item.subItems.map((sub, subIdx) => (
                              <Link
                                key={subIdx}
                                href={sub.path || "/food-ingredients"}
                                onClick={() => setMobileOpen(false)}
                                className="hover:text-[#B94720] py-0.5"
                              >
                                {sub.name || sub}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <Link
                        key={idx}
                        href={item.path || "/food-ingredients"}
                        onClick={() => setMobileOpen(false)}
                        className="hover:text-[#B94720] py-0.5"
                      >
                        {item.name}
                      </Link>
                    )
                  )}
                </div>
              )}

              <Link
                href="/#featured-products"
                onClick={() => setMobileOpen(false)}
                className="hover:text-[#B94720] transition-colors"
              >
                Best Sellers
              </Link>

              <Link
                href="/contact-us"
                onClick={() => setMobileOpen(false)}
                className="hover:text-[#B94720] transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>

          <div className="p-4 border-t border-[#E8D9C7] bg-[#FFFFFF] space-y-2.5">
            {authUser ? (
              <>
                <p className="text-[11.5px] font-semibold text-[#6E5A4F] truncate text-center">
                  {authUser.email}
                </p>
                {userRole === "admin" && (
                  <Link
                    href="/admin"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-full bg-[#3D1608] hover:bg-[#5C2208] text-[#FFF8EF] text-[13px] font-semibold tracking-wide uppercase transition-colors"
                  >
                    <ShieldCheck size={15} className="text-[#F6BD35]" />
                    <span>Admin Console</span>
                  </Link>
                )}
                <Link
                  href="/customer"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full py-2.5 rounded-full bg-[#762B18] hover:bg-[#B94720] text-[#FFFFFF] text-[13px] font-semibold tracking-wide uppercase text-center transition-colors"
                >
                  My Account &amp; Orders
                </Link>
                <button
                  type="button"
                  onClick={handleHeaderLogout}
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-full bg-[#FEF2F2] hover:bg-[#DC2626] border border-[#FECACA] text-[#B91C1C] hover:text-[#FFFFFF] text-[13px] font-semibold tracking-wide uppercase transition-colors cursor-pointer"
                >
                  <LogOut size={15} />
                  <span>Sign Out</span>
                </button>
              </>
            ) : (
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="block w-full py-2.5 rounded-full bg-[#762B18] hover:bg-[#B94720] text-[#FFFFFF] text-[14px] font-semibold tracking-wide uppercase text-center transition-colors"
              >
                Account / Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
