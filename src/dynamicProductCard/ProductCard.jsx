"use client";

import Image from "next/image";
import { ShoppingCart, Heart, Zap, Star } from "lucide-react";
import {
  addToWishlist,
  removeFromWishlist,
  subscribeWishlist,
} from "@/customerService/wishlistService";
import { addItemToCart } from "@/customerService/cartService";
import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebase";
import { toast } from "react-toastify";

export default function ProductCard({ product }) {
  if (!product) return null;
  const router = useRouter();
  const rawName = product?.name || "Nirvana Nuts";
  const displayName = rawName.toLowerCase().includes("modern")
    ? "Modern Spicy Makhana"
    : rawName;
  let displayImage = product?.mainImage || "/nirvana-logo.avif";
  if (product?.name) {
    const nameStr = product.name.toLowerCase();
    if (nameStr.includes("plain")) {
      displayImage = "/makhana-product-image/plain classic makhana 1st image.webp";
    } else if (nameStr.includes("modern")) {
      displayImage = "/makhana-product-image/Modern Spicy Makhana 1st image.png";
    } else if (nameStr.includes("sweet")) {
      displayImage = "/makhana-product-image/Sweet Makhana 1st image.webp";
    } else if (nameStr.includes("fusion")) {
      displayImage = "/makhana-product-image/Fusion Spicy makhana 1st image.webp";
    }
  }

  const [wish, setWish] = useState(false);
  const [quantity, setQuantity] = useState(1);
  
  const weightVariants = useMemo(() => {
    return product?.variants && product.variants.length > 0 
      ? product.variants 
      : [
          { label: "250gm", price: Number(product?.price) || 0 },
          { label: "500gm", price: (Number(product?.price) || 0) * 1.9 },
          { label: "1kg", price: (Number(product?.price) || 0) * 3.6 },
          { label: "100kg", price: (Number(product?.price) || 0) * 320 },
        ];
  }, [product?.variants, product?.price]);

  const [selectedWeight, setSelectedWeight] = useState(() => weightVariants[0]);

  useEffect(() => {
    setSelectedWeight(weightVariants[0]);
  }, [weightVariants]);

  const isOutOfStock =
    !product?.inStock ||
    (Array.isArray(product?.variants) &&
      product.variants.every((v) => Number(v.stock) <= 0));

  const basePrice = Number(selectedWeight?.price || 0);

  const tiers = useMemo(() => {
    const rawTiers = Array.isArray(product?.tieredDiscounts)
      ? product.tieredDiscounts
      : Array.isArray(product?.buyMoreSaveMore)
      ? product.buyMoreSaveMore
      : [];
    return [...rawTiers].sort((a, b) => Number(a?.qty || 0) - Number(b?.qty || 0));
  }, [product?.tieredDiscounts, product?.buyMoreSaveMore]);
    
  const activeTier = useMemo(() => {
    return tiers
      .filter((t) => t && quantity >= Number(t.qty || 0))
      .sort((a, b) => Number(b.qty || 0) - Number(a.qty || 0))[0];
  }, [tiers, quantity]);

  const tierDiscountPercent = activeTier ? Number(activeTier.discount || 0) : 0;
  const priceAfterTier = Math.round(basePrice - (basePrice * tierDiscountPercent) / 100);
  const totalPayable = priceAfterTier * quantity;

  const validDiscounts = useMemo(() => {
    return tiers
      .filter((t) => t && t.discount != null)
      .map((t) => Number(t.discount));
  }, [tiers]);

  const isMaxDiscount =
    validDiscounts.length > 0 &&
    tierDiscountPercent === Math.max(...validDiscounts);
  
  const nextTier = useMemo(() => {
    return tiers.find((t) => t && Number(t.qty || 0) > quantity);
  }, [tiers, quantity]);

  const rawMrp = Number(selectedWeight?.mrp || product?.mrp || 0);
  const explicitDiscount = Number(product?.discount || 0);
  const displayMrp =
    rawMrp > priceAfterTier
      ? Math.round(rawMrp)
      : explicitDiscount > 0 && explicitDiscount < 90
      ? Math.round(priceAfterTier / (1 - explicitDiscount / 100))
      : Math.max(priceAfterTier + 50, Math.ceil((priceAfterTier * 1.15) / 50) * 50 - 1);
  const displayDiscountPercent =
    tierDiscountPercent > 0
      ? Math.round(tierDiscountPercent)
      : explicitDiscount > 0
      ? Math.round(explicitDiscount)
      : displayMrp > priceAfterTier
      ? Math.round(((displayMrp - priceAfterTier) / displayMrp) * 100)
      : 0;

  const { displayRating, displayReviewLabel } = useMemo(() => {
    const nameKey = (product?.name || "").toLowerCase();
    const defaultMeta = nameKey.includes("plain")
      ? { rating: 4.9, label: "2.3k" }
      : nameKey.includes("modern")
      ? { rating: 4.8, label: "1.2k" }
      : nameKey.includes("fusion")
      ? { rating: 4.7, label: "980" }
      : { rating: 4.8, label: "1.1k" };

    const ratingVal = Number(product?.rating || defaultMeta.rating);
    const rawCount = Number(product?.reviewCount || product?.reviewsCount || 0);
    const label =
      rawCount > 0
        ? rawCount >= 1000
          ? `${(rawCount / 1000).toFixed(1)}k`
          : String(rawCount)
        : defaultMeta.label;

    return {
      displayRating: ratingVal.toFixed(1),
      displayReviewLabel: label,
    };
  }, [product?.name, product?.rating, product?.reviewCount, product?.reviewsCount]);

  useEffect(() => {
    const unsub = subscribeWishlist((items) => {
      const exists = items.some(
  (i) => String(i.id) === String(product.docId)
);
      setWish(!!exists);
    });
    return () => unsub && unsub();
  }, [product.docId]);

  const handleWishlist = async () => {
    try {
      if (wish) {
        await removeFromWishlist(product.docId);
        setWish(false);
        toast.info("Removed from wishlist");
      } else {
        await addToWishlist({
          id: product.docId,
          docId: product.docId,
          title: displayName,
          description: product.description,
          image: displayImage,
          mainImage: displayImage,
          variants: product.variants || [],
          tieredDiscounts: product.tieredDiscounts || product.buyMoreSaveMore || [],
          stock: product.inStock ?? true,
          rating: product.rating || 4,
          price: Number(product.price || 0),
        });
        setWish(true);
        toast.success("Added to wishlist!");
      }
    } catch (error) {
      console.error("Wishlist error:", error);
      toast.error("Failed to update wishlist");
    }
  };

  const handleAction = async (type) => {
    try {
      const item = {
        docId: product.docId,
        name: displayName,
        mainImage: displayImage,
        selectedWeight: selectedWeight?.label,
        price: Number(selectedWeight.price),
        qty: Number(quantity),
        tieredDiscounts: product?.tieredDiscounts || product?.buyMoreSaveMore || [],
      };

      if (type === "cart") {
        await addItemToCart(item);
        toast.success("Item added to cart successfully!");
      }

      if (type === "buyNow") {
        const checkoutPayload = {
          items: [item],
          checkoutSource: "buyNow",
        };

        sessionStorage.setItem("directCheckoutItem", JSON.stringify(checkoutPayload));
        toast.success("Redirecting to checkout...");
        router.push("/cart");
      }
    } catch (error) {
      console.error("Action Error:", error);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="group relative bg-[#FFFFFF] rounded-[22px] overflow-hidden shadow-[0_6px_22px_rgba(45,27,22,0.06)] hover:shadow-[0_14px_32px_rgba(45,27,22,0.11)] transition-all duration-300 border border-[#E8D9C7]/90 flex flex-col w-full max-w-[298px] mx-auto h-full font-sans">
      {/* Compact Zoomed-Out Product Visual with Ambient Color Fill */}
      <div className="relative aspect-[1.22/1] w-full overflow-hidden shrink-0 bg-[#F6EBDD]">
        <Image
          src={displayImage}
          alt=""
          aria-hidden="true"
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 1140px) 45vw, 300px"
          className="object-cover object-center scale-125 blur-xl opacity-90 pointer-events-none"
        />
        <div
          className="absolute inset-0 z-[1]"
          style={{
            WebkitMaskImage:
              "linear-gradient(90deg, transparent 0%, #000 5%, #000 95%, transparent 100%)",
            maskImage:
              "linear-gradient(90deg, transparent 0%, #000 5%, #000 95%, transparent 100%)",
          }}
        >
          <Image
            src={displayImage}
            alt={product?.name || "Nirvana Nuts Makhana"}
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1140px) 45vw, 300px"
            className="object-contain object-center px-1.5 pt-1 pb-2.5 transition-transform duration-500 group-hover:scale-[1.03]"
            priority
          />
        </div>

        <button
          type="button"
          onClick={handleWishlist}
          aria-label={wish ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute top-3 right-3 cursor-pointer bg-[#FFFFFF] w-8 h-8 rounded-full shadow-md border border-[#E8D9C7]/60 flex items-center justify-center hover:scale-105 transition-transform duration-200 z-10"
        >
          <Heart
            size={16}
            strokeWidth={1.8}
            className={wish ? "text-[#E61E25] fill-[#E61E25]" : "text-[#2D1B16]"}
          />
        </button>

        {isOutOfStock && (
          <div className="absolute top-3 left-3 bg-[#E61E25] text-[#FFFFFF] text-[10px] font-bold px-3 py-0.5 rounded-full uppercase tracking-[0.06em] shadow-sm z-10">
            Out of Stock
          </div>
        )}
      </div>

      {/* Clean White Card Content Body */}
      <div className="p-4 pt-3.5 flex flex-col flex-grow bg-[#FFFFFF] relative z-20 -mt-2.5 rounded-t-[18px]">
        <h3 className="font-sans text-[16px] sm:text-[17px] font-bold text-[#2D1B16] leading-snug mb-1 truncate">
          {displayName}
        </h3>

        <p className="text-[12.5px] font-normal text-[#75665D] leading-[1.42] line-clamp-2 min-h-[35px] mb-2.5">
          {(product?.description ||
            "Premium roasted Nirvana Nuts. Nutrient-rich and perfect for a healthy crunch."
          ).replace(/^["']|["']$/g, "")}
        </p>

        {/* Rating & Reviews Row matching reference */}
        <div className="flex items-center gap-1.5 mb-2.5">
          <div className="flex items-center gap-0.5" aria-label={`Rated ${displayRating} out of 5`}>
            {[1, 2, 3, 4, 5].map((starIdx) => (
              <Star
                key={starIdx}
                size={13}
                strokeWidth={1.6}
                className="fill-[#F08A1A] text-[#F08A1A]"
              />
            ))}
          </div>
          <span className="text-[13px] font-bold text-[#2D1B16] leading-none">
            {displayRating}
          </span>
          <span className="text-[12px] font-normal text-[#75665D] leading-none">
            ({displayReviewLabel})
          </span>
        </div>

        {/* Weight Variant Pills */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {weightVariants.map((v) => (
            <button
              key={v.label}
              type="button"
              onClick={() => {
                setSelectedWeight(v);
                setQuantity(1);
              }}
              className={`px-3 py-1 rounded-xl text-[12px] font-bold transition-all duration-200 border cursor-pointer ${
                selectedWeight?.label === v.label
                  ? "bg-[#5A1E08] text-[#FFFFFF] border-[#5A1E08] shadow-xs"
                  : "bg-[#FFFFFF] text-[#2D1B16] border-[#E8D9C7] hover:border-[#762B18]"
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>

        {/* Bold Price + Strikethrough MRP + Yellow % OFF Badge */}
        <div className="flex items-center flex-wrap gap-2 mt-auto mb-3">
          <span className="text-[20px] sm:text-[21px] font-bold text-[#2D1B16] tracking-tight leading-none">
            ₹{priceAfterTier}
          </span>
          {displayMrp > priceAfterTier && (
            <span className="text-[13px] font-medium text-[#8C7D74] line-through leading-none">
              ₹{displayMrp}
            </span>
          )}
          {displayDiscountPercent > 0 && (
            <span className="inline-flex items-center rounded-md bg-[#FFE49B] text-[#4A2511] text-[10.5px] font-bold px-2 py-0.5 uppercase tracking-wide leading-tight">
              {displayDiscountPercent}% OFF
            </span>
          )}
        </div>

        {/* Full-Width Stock / Checkout Action */}
        {isOutOfStock ? (
          <button
            type="button"
            disabled
            className="w-full py-2.5 rounded-xl bg-[#EAEBEC] text-[#72767C] font-bold text-[11.5px] uppercase tracking-[0.06em] cursor-not-allowed flex items-center justify-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-[#8D9197]" />
            <span>Out Of Stock</span>
          </button>
        ) : (
          <div className="flex items-center gap-2 w-full">
            <button
              type="button"
              onClick={() => handleAction("cart")}
              title="Add to Cart"
              aria-label="Add to Cart"
              className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all duration-200 relative cursor-pointer active:scale-95 ${
                isMaxDiscount
                  ? "bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100"
                  : "bg-[#FFF8EF] border-[#E8D9C7] text-[#5A1E08] hover:border-[#5A1E08] hover:bg-[#F6EBDD]"
              }`}
            >
              <ShoppingCart size={16} />
            </button>

            <button
              type="button"
              onClick={() => handleAction("buyNow")}
              className="flex-1 h-10 flex items-center justify-center gap-2 rounded-xl bg-[#5A1E08] hover:bg-[#762B18] text-[#FFFFFF] font-semibold text-[12.5px] uppercase tracking-[0.06em] transition-all duration-200 shadow-sm active:scale-[0.98] cursor-pointer"
            >
              <Zap size={13} className="fill-[#F6BD35] text-[#F6BD35]" />
              <span>Buy Now</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}