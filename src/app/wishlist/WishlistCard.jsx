"use client";

import Image from "next/image";
import { ShoppingBag, Trash2, CheckCircle, Minus, Plus } from "lucide-react";
import { useEffect, useState, useMemo } from "react";
import { addItemToCart } from "@/customerService/cartService";
import { toast } from "react-toastify";

export default function WishlistCard({ product, onRemove }) {
  if (!product) return null;

  const [quantity, setQuantity] = useState(1);

  const resolveImage = (name) => {
    if (!name) return product.mainImage || product.image || "/nirvana-logo.avif";
    const n = name.toLowerCase();
    if (n.includes("plain"))
      return "/makhana-product-image/plain classic makhana 1st image.webp";
    if (n.includes("modern"))
      return "/makhana-product-image/Modern Spicy Makhana 1st image.png";
    if (n.includes("sweet"))
      return "/makhana-product-image/Sweet Makhana 1st image.webp";
    if (n.includes("fusion"))
      return "/makhana-product-image/Fusion Spicy makhana 1st image.webp";
    return product.mainImage || product.image || "/nirvana-logo.avif";
  };

  const rawTitle = product.name || product.title;
  const resolvedTitle =
    rawTitle && rawTitle.toLowerCase().includes("modern")
      ? "Modern Spicy Makhana"
      : rawTitle;

  const normalizedProduct = {
    ...product,
    docId: product.docId || product.id,
    name: resolvedTitle,
    mainImage: resolveImage(resolvedTitle),
    price: Number(product.price || product.variants?.[0]?.price || 0),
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

  const isOutOfStock =
    (!normalizedProduct.inStock &&
      normalizedProduct.inStock !== undefined &&
      normalizedProduct.stock !== true) ||
    (Array.isArray(normalizedProduct.variants) &&
      normalizedProduct.variants.length > 0 &&
      normalizedProduct.variants.every((v) => Number(v.stock) <= 0));

  const basePrice = Number(selectedWeight?.price || 0);

  const tiers = useMemo(() => {
    const rawTiers = Array.isArray(normalizedProduct.tieredDiscounts)
      ? normalizedProduct.tieredDiscounts
      : Array.isArray(product.buyMoreSaveMore)
      ? product.buyMoreSaveMore
      : [];
    return [...rawTiers].sort(
      (a, b) => Number(a?.qty || 0) - Number(b?.qty || 0)
    );
  }, [normalizedProduct.tieredDiscounts, product.buyMoreSaveMore]);

  const activeTier = useMemo(() => {
    return tiers
      .filter((t) => t && quantity >= Number(t.qty || 0))
      .sort((a, b) => Number(b.qty || 0) - Number(a.qty || 0))[0];
  }, [tiers, quantity]);

  const tierDiscountPercent = activeTier
    ? Number(activeTier.discount || 0)
    : 0;
  const priceAfterTier = Math.round(
    basePrice - (basePrice * tierDiscountPercent) / 100
  );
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
    <article className="bg-[#FFFFFF] rounded-2xl overflow-hidden shadow-[0_8px_22px_rgba(45,27,22,0.05)] border border-[#E8D9C7] hover:border-[#D4B89B] transition-all flex flex-col w-full">
      {/* Product Image */}
      <div className="relative h-60 w-full shrink-0 bg-[#FAF4EB] border-b border-[#EFE2D0]">
        <Image
          src={normalizedProduct.mainImage}
          alt={normalizedProduct.name || "Product Image"}
          fill
          className="object-cover object-center"
          priority
        />

        <button
          onClick={() => onRemove(product)}
          aria-label="Remove from wishlist"
          className="absolute top-3 right-3 flex items-center justify-center bg-[#FFFFFF]/95 backdrop-blur-sm p-2 rounded-full shadow-sm z-10 text-[#6E5A4F] hover:text-[#DC2626] border border-[#E8D9C7] transition-colors cursor-pointer"
        >
          <Trash2 size={16} strokeWidth={2} />
        </button>

        {isOutOfStock && (
          <span className="absolute bottom-3 left-3 bg-[#DC2626] text-[#FFFFFF] text-[10.5px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider z-10 shadow-xs">
            Out of Stock
          </span>
        )}
      </div>

      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-3.5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-0.5 text-[13px]">
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  className={
                    i < (normalizedProduct.rating || 4)
                      ? "text-[#F59E0B]"
                      : "text-[#E6DCD0]"
                  }
                >
                  ★
                </span>
              ))}
            </div>
            <span className="text-[11px] font-semibold text-[#75665D]">
              Roasted Fox Nuts
            </span>
          </div>

          <h2 className="text-[17px] font-bold text-[#2D1B16] leading-snug mt-1.5 line-clamp-2">
            {normalizedProduct.name || "Nirvana Nuts"}
          </h2>

          {/* Variants */}
          <div className="flex flex-wrap gap-2 mt-3">
            {weightVariants.map((v) => {
              const isSelected = selectedWeight?.label === v.label;
              return (
                <button
                  key={v.label}
                  onClick={() => {
                    setSelectedWeight(v);
                    setQuantity(1);
                  }}
                  className={`px-3 py-1 rounded-full text-[12px] font-semibold border transition-colors cursor-pointer ${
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

        <div className="space-y-3">
          {/* Promo / Discount Nudge */}
          {isMaxDiscount ? (
            <div className="bg-[#E8F6EE] border border-[#BDE2CB] rounded-xl px-3 py-2 flex items-center gap-2">
              <CheckCircle size={14} className="text-[#175B34] shrink-0" />
              <p className="text-[12px] font-semibold text-[#175B34]">
                Max discount active ({tierDiscountPercent}% OFF)
              </p>
            </div>
          ) : nextTier && Number(nextTier.qty || 0) - quantity > 0 ? (
            <div className="bg-[#FAF1E6] border border-[#E5CFBA] rounded-xl px-3 py-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#9A3A18] shrink-0" />
              <p className="text-[12px] font-semibold text-[#9A3A18]">
                Add {Number(nextTier.qty || 0) - quantity} more for{" "}
                {nextTier.discount}% OFF
              </p>
            </div>
          ) : null}

          {/* Price & Stepper Row */}
          <div className="flex items-center justify-between gap-2 pt-1">
            <div className="flex items-baseline gap-2">
              <span className="text-[22px] font-bold text-[#2D1B16] tracking-tight">
                ₹{priceAfterTier}
              </span>
              {tierDiscountPercent > 0 && (
                <span className="text-[13px] text-[#8E7769] line-through">
                  ₹{basePrice}
                </span>
              )}
            </div>

            <div className="inline-flex items-center gap-1.5 bg-[#FAF4EB] border border-[#E8D9C7] rounded-full p-1">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-7 h-7 flex items-center justify-center rounded-full bg-[#FFFFFF] text-[#2D1B16] hover:bg-[#F3E7D6] transition-colors cursor-pointer"
                aria-label="Decrease quantity"
              >
                <Minus size={13} />
              </button>
              <span className="text-[13px] font-bold text-[#2D1B16] w-5 text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-7 h-7 flex items-center justify-center rounded-full bg-[#FFFFFF] text-[#2D1B16] hover:bg-[#F3E7D6] transition-colors cursor-pointer"
                aria-label="Increase quantity"
              >
                <Plus size={13} />
              </button>
            </div>
          </div>

          <button
            onClick={moveToCart}
            disabled={isOutOfStock}
            className={`w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-full font-semibold text-[13.5px] transition-all ${
              isOutOfStock
                ? "bg-[#EFEAE4] text-[#9E9389] border border-[#E3DAD0] cursor-not-allowed"
                : "bg-[#8B3516] hover:bg-[#6E2810] text-[#FFFFFF] shadow-sm active:scale-[0.99] cursor-pointer"
            }`}
          >
            <ShoppingBag size={16} />
            <span>Move to Cart &bull; ₹{totalPayable}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
