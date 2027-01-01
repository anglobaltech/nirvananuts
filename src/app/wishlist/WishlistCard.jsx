"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Trash2, CheckCircle, Minus, Plus, Star } from "lucide-react";
import { useEffect, useState, useMemo } from "react";
import { addItemToCart } from "@/customerService/cartService";
import { toast } from "react-toastify";
import {
  getProductHref,
  hasProductStock,
  resolveProductImage,
} from "@/lib/storefrontCatalog";

export default function WishlistCard({ product, onRemove }) {
  const [quantity, setQuantity] = useState(1);

  const safeProduct = product || {};

  const rawTitle = safeProduct.name || safeProduct.title;
  const resolvedTitle =
    rawTitle && rawTitle.toLowerCase().includes("modern")
      ? "Modern Spicy Makhana"
      : rawTitle;

  const normalizedProduct = {
    ...safeProduct,
    docId: safeProduct.docId || safeProduct.id,
    name: resolvedTitle,
    mainImage: resolveProductImage(
      resolvedTitle,
      safeProduct.mainImage || safeProduct.image
    ),
    price: Number(safeProduct.price || safeProduct.variants?.[0]?.price || 0),
  };

  const weightVariants = useMemo(() => {
    return normalizedProduct.variants && normalizedProduct.variants.length > 0
      ? normalizedProduct.variants
      : [
          { label: "250gm", price: normalizedProduct.price },
          { label: "500gm", price: normalizedProduct.price * 1.9 },
        ];
  }, [normalizedProduct.variants, normalizedProduct.price]);

  const [selectedWeight, setSelectedWeight] = useState(
    () => weightVariants[0]
  );

  useEffect(() => {
    setSelectedWeight(weightVariants[0]);
  }, [weightVariants]);

  const tiers = useMemo(() => {
    const rawTiers = Array.isArray(normalizedProduct.tieredDiscounts)
      ? normalizedProduct.tieredDiscounts
      : Array.isArray(safeProduct.buyMoreSaveMore)
      ? safeProduct.buyMoreSaveMore
      : [];
    return [...rawTiers].sort(
      (a, b) => Number(a?.qty || 0) - Number(b?.qty || 0)
    );
  }, [normalizedProduct.tieredDiscounts, safeProduct.buyMoreSaveMore]);

  const activeTier = useMemo(() => {
    return tiers
      .filter((t) => t && quantity >= Number(t.qty || 0))
      .sort((a, b) => Number(b.qty || 0) - Number(a.qty || 0))[0];
  }, [tiers, quantity]);

  const validDiscounts = useMemo(() => {
    return tiers
      .filter((t) => t && t.discount != null)
      .map((t) => Number(t.discount));
  }, [tiers]);

  const nextTier = useMemo(() => {
    return tiers.find((t) => t && Number(t.qty || 0) > quantity);
  }, [tiers, quantity]);

  if (!product) return null;

  const isOutOfStock =
    normalizedProduct.inStock !== undefined
      ? !hasProductStock(normalizedProduct, selectedWeight)
      : normalizedProduct.stock === false ||
        (Array.isArray(normalizedProduct.variants) &&
          normalizedProduct.variants.length > 0 &&
          normalizedProduct.variants.every(
            (v) => v.stock !== undefined && v.stock !== null && Number(v.stock) <= 0
          ));

  const basePrice = Number(selectedWeight?.price || 0);
  const tierDiscountPercent = activeTier
    ? Number(activeTier.discount || 0)
    : 0;
  const priceAfterTier = Math.round(
    basePrice - (basePrice * tierDiscountPercent) / 100
  );
  const totalPayable = priceAfterTier * quantity;
  const isMaxDiscount =
    validDiscounts.length > 0 &&
    tierDiscountPercent === Math.max(...validDiscounts);
  const productHref = getProductHref(normalizedProduct.name);

  const moveToCart = async () => {
    if (isOutOfStock) return;
    try {
      const newCartItem = {
        docId: normalizedProduct.docId,
        name: normalizedProduct.name,
        mainImage: normalizedProduct.mainImage,
        selectedWeight: selectedWeight?.label || "Default",
        price: basePrice,
        qty: quantity,
        tieredDiscounts: tiers,
      };

      await addItemToCart(newCartItem);
      onRemove(product);
      toast.success("Item moved to cart!");
    } catch (error) {
      console.error("Error moving item to cart:", error);
      toast.error("Failed to move item to cart");
    }
  };

  return (
    <article className="group bg-[#FFFFFF] rounded-2xl overflow-hidden shadow-[0_8px_22px_rgba(92,34,8,0.05)] border border-[#E6D3BC] hover:border-[#C78F52] transition-all flex flex-col w-full">
      {/* Product Image */}
      <div className="relative aspect-[4/3] w-full shrink-0 bg-[#FAF4EB] border-b border-[#EFE2D0] overflow-hidden">
        <Link href={productHref} className="block relative w-full h-full">
          <Image
            src={normalizedProduct.mainImage}
            alt={normalizedProduct.name || "Product Image"}
            fill
            unoptimized
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
            className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
        </Link>

        <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#FFFFFF]/95 border border-[#E6D3BC] text-[10px] font-bold uppercase tracking-wider text-[#762B18] shadow-2xs">
          Roasted Fox Nuts
        </span>

        <button
          type="button"
          onClick={() => onRemove(product)}
          aria-label="Remove from wishlist"
          className="absolute top-2.5 right-2.5 flex items-center justify-center bg-[#FFFFFF]/95 backdrop-blur-sm p-2 rounded-full shadow-sm z-10 text-[#6E5A4F] hover:text-[#DC2626] border border-[#E6D3BC] transition-colors cursor-pointer"
        >
          <Trash2 size={14} strokeWidth={2} />
        </button>

        {isOutOfStock && (
          <span className="absolute bottom-2.5 left-2.5 bg-[#DC2626] text-[#FFFFFF] text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider z-10 shadow-xs">
            Out of Stock
          </span>
        )}
      </div>

      <div className="p-3.5 lg:p-4 flex flex-col flex-1 justify-between gap-3">
        <div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={12}
                  className={
                    i < (normalizedProduct.rating || 5)
                      ? "fill-[#E5A93B] text-[#E5A93B]"
                      : "text-[#E6DCD0]"
                  }
                />
              ))}
            </div>
            <span className="text-[11px] font-semibold text-[#75665D]">
              Zero Palm Oil
            </span>
          </div>

          <Link href={productHref} className="block mt-1.5">
            <h2 className="font-serif text-[17px] font-bold text-[#2D1B16] group-hover:text-[#8E3B0E] transition-colors leading-snug line-clamp-2">
              {normalizedProduct.name || "Nirvana Nuts"}
            </h2>
          </Link>

          {/* Variants */}
          <div className="flex flex-wrap gap-1.5 mt-2.5">
            {weightVariants.map((v) => {
              const isSelected = selectedWeight?.label === v.label;
              return (
                <button
                  key={v.label}
                  type="button"
                  onClick={() => {
                    setSelectedWeight(v);
                    setQuantity(1);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[11.5px] font-semibold border transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#2D1B16] text-[#FFFFFF] border-[#2D1B16]"
                      : "bg-[#FFFCF7] text-[#5C4940] border-[#E4D5C3] hover:border-[#8B3516]"
                  }`}
                >
                  {v.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2.5">
          {/* Promo / Discount Nudge */}
          {isMaxDiscount ? (
            <div className="bg-[#E8F6EE] border border-[#BDE2CB] rounded-xl px-2.5 py-1.5 flex items-center gap-1.5">
              <CheckCircle size={13} className="text-[#175B34] shrink-0" />
              <p className="text-[11.5px] font-semibold text-[#175B34]">
                Max discount active ({tierDiscountPercent}% OFF)
              </p>
            </div>
          ) : nextTier && Number(nextTier.qty || 0) - quantity > 0 ? (
            <div className="bg-[#FAF1E6] border border-[#E5CFBA] rounded-xl px-2.5 py-1.5 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#9A3A18] shrink-0" />
              <p className="text-[11.5px] font-semibold text-[#9A3A18]">
                Add {Number(nextTier.qty || 0) - quantity} more for{" "}
                {nextTier.discount}% OFF
              </p>
            </div>
          ) : null}

          {/* Price & Stepper Row */}
          <div className="flex items-center justify-between gap-2 pt-0.5">
            <div className="flex items-baseline gap-1.5">
              <span className="text-[20px] font-bold text-[#2D1B16] tracking-tight">
                ₹{priceAfterTier}
              </span>
              {tierDiscountPercent > 0 && (
                <span className="text-[12px] text-[#8E7769] line-through">
                  ₹{basePrice}
                </span>
              )}
            </div>

            <div className="inline-flex items-center gap-1 bg-[#FAF4EB] border border-[#E8D9C7] rounded-full p-0.5">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-7 h-7 flex items-center justify-center rounded-full bg-[#FFFFFF] text-[#2D1B16] hover:bg-[#F3E7D6] transition-colors cursor-pointer"
                aria-label="Decrease quantity"
              >
                <Minus size={12} />
              </button>
              <span className="text-[12.5px] font-bold text-[#2D1B16] w-5 text-center">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
                className="w-7 h-7 flex items-center justify-center rounded-full bg-[#FFFFFF] text-[#2D1B16] hover:bg-[#F3E7D6] transition-colors cursor-pointer"
                aria-label="Increase quantity"
              >
                <Plus size={12} />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={moveToCart}
            disabled={isOutOfStock}
            className={`w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-full font-semibold text-[13px] transition-all ${
              isOutOfStock
                ? "bg-[#EFEAE4] text-[#9E9389] border border-[#E3DAD0] cursor-not-allowed"
                : "bg-[#8B3516] hover:bg-[#6E2810] text-[#FFFFFF] shadow-sm active:scale-[0.99] cursor-pointer"
            }`}
          >
            <ShoppingBag size={15} />
            <span>Move to Cart &bull; ₹{totalPayable}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
