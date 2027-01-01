"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, ArrowRight, ShoppingCart, Sparkles } from "lucide-react";
import { auth, db } from "@/lib/firebase";
import { doc, setDoc, onSnapshot, collection } from "firebase/firestore";
import {
  getGuestWishlist,
  saveGuestWishlist,
  mergeGuestWishlistToUser,
  GUEST_WISHLIST_EVENT,
} from "@/customerService/wishlistService";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import WishlistCard from "./WishlistCard";
import { MAKHANA_QUICK_LINKS } from "@/lib/storefrontCatalog";

const WishlistPage = () => {
  const [wishlistItems, setWishlistItems] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubWishlist = null;
    let isMounted = true;

    const unsubProducts = onSnapshot(
      collection(db, "products"),
      (snap) => {
        if (!isMounted) return;
        const liveProducts = snap.docs.map((docItem) => ({
          docId: docItem.id,
          ...docItem.data(),
        }));
        setAllProducts(liveProducts);
        setLoading(false);
      },
      (error) => {
        console.error("Products fetch error:", error);
        if (isMounted) setLoading(false);
      }
    );

    const handleGuestChange = () => {
      if (!auth.currentUser && isMounted) {
        setWishlistItems(getGuestWishlist());
      }
    };

    window.addEventListener(GUEST_WISHLIST_EVENT, handleGuestChange);
    window.addEventListener("storage", handleGuestChange);

    const unsubAuth = auth.onAuthStateChanged(async (user) => {
      if (unsubWishlist) {
        unsubWishlist();
        unsubWishlist = null;
      }

      if (!isMounted) return;

      if (!user) {
        setWishlistItems(getGuestWishlist());
        return;
      }

      try {
        await mergeGuestWishlistToUser(user.uid);
      } catch (err) {
        console.error("Guest wishlist merge error:", err);
      }

      const wishlistRef = doc(db, "wishlists", user.uid);
      unsubWishlist = onSnapshot(
        wishlistRef,
        (docSnap) => {
          if (docSnap.exists()) {
            setWishlistItems(docSnap.data().items || []);
          } else {
            setWishlistItems([]);
          }
        },
        (error) => {
          console.error("Wishlist fetch error:", error);
        }
      );
    });

    return () => {
      isMounted = false;
      unsubAuth();
      unsubProducts();
      window.removeEventListener(GUEST_WISHLIST_EVENT, handleGuestChange);
      window.removeEventListener("storage", handleGuestChange);
      if (unsubWishlist) unsubWishlist();
    };
  }, []);

  const updateWishlistItems = async (newItems) => {
    try {
      const user = auth.currentUser;
      if (!user) {
        saveGuestWishlist(newItems);
        setWishlistItems(newItems);
        return;
      }
      const wishlistRef = doc(db, "wishlists", user.uid);
      await setDoc(wishlistRef, { items: newItems }, { merge: true });
    } catch (error) {
      console.error("Error updating wishlist:", error);
      toast.error("Failed to update wishlist");
    }
  };

  const removeItem = (itemToRemove) => {
    const itemToRemoveId = String(itemToRemove.docId || itemToRemove.id);
    const newItems = wishlistItems.filter((item) => {
      const itemId = String(item.docId || item.id);
      return itemId !== itemToRemoveId;
    });
    updateWishlistItems(newItems);
    toast.info("Item removed from wishlist", { autoClose: 2000 });
  };

  if (loading) {
    return (
      <main className="min-h-[75vh] bg-[#FAF6F0] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-9 h-9 rounded-full border-3 border-[#8B3516]/25 border-t-[#8B3516] animate-spin" />
          <p className="text-xs font-bold uppercase tracking-widest text-[#75665D]">
            Loading Wishlist
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[80vh] bg-[#FAF6F0] text-[#2D1B16] font-sans">
      <ToastContainer position="top-right" autoClose={2500} theme="light" />

      {/* Warm Editorial Storefront Header */}
      <section
        className="w-full py-5 lg:py-6 px-4 lg:px-6 border-b border-[#E6D3BC]"
        style={{
          background:
            "linear-gradient(135deg, #FBF5EA 0%, #FFF8EF 55%, #F4E7D4 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-3.5">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F6EBDD] border border-[#E6D3BC] text-[10.5px] font-bold uppercase tracking-[0.15em] text-[#762B18] mb-1.5">
              <Heart size={12} className="fill-[#9A3A18] text-[#9A3A18]" />
              <span>Saved Favourites</span>
            </span>
            <h1 className="font-serif text-[26px] lg:text-[32px] font-bold tracking-tight text-[#2D1B16] leading-tight">
              My <span className="text-[#8E3B0E]">Wishlist</span>
            </h1>
            <p className="mt-0.5 text-[13px] text-[#5E4A3E]">
              {wishlistItems.length === 0
                ? "Bookmark your favourite flavours to revisit or move to cart anytime."
                : `You have ${wishlistItems.length} saved pack${
                    wishlistItems.length !== 1 ? "s" : ""
                  } ready to order.`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/cart"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFFFFF] border border-[#E6D3BC] hover:border-[#8B3516] text-[12.5px] font-semibold text-[#2D1B16] transition-colors shadow-2xs"
            >
              <ShoppingCart size={14} className="text-[#8B3516]" />
              <span>View Cart</span>
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#8B3516] hover:bg-[#6E2810] text-[#FFFFFF] text-[12.5px] font-semibold transition-colors shadow-xs"
            >
              <span>Explore Store</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 lg:px-6 py-5 lg:py-6">
        {wishlistItems.length === 0 ? (
          <div className="bg-[#FFFFFF] border border-[#E6D3BC] rounded-2xl py-10 lg:py-12 px-4 sm:px-6 text-center shadow-[0_10px_28px_rgba(92,34,8,0.05)] space-y-6">
            <div>
              <div className="w-14 h-14 bg-[#FAF1E6] border border-[#E5CFBA] rounded-2xl flex items-center justify-center mx-auto mb-3.5">
                <Heart size={26} className="text-[#9A3A18]" />
              </div>
              <h2 className="font-serif text-[22px] lg:text-[25px] font-bold text-[#2D1B16] mb-1.5">
                Your wishlist is empty
              </h2>
              <p className="text-[13.5px] text-[#6E5A4F] max-w-md mx-auto">
                Save your favourite slow-roasted fox nuts here and move them to
                your cart whenever cravings strike.
              </p>
            </div>

            <div className="max-w-3xl mx-auto">
              <p className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#9A3A18] mb-3">
                <Sparkles size={12} /> Popular Roasted Makhana
              </p>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-left">
                {MAKHANA_QUICK_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group bg-[#FAF4EB]/70 hover:bg-[#FFFFFF] border border-[#E8D9C7] hover:border-[#8B3516] rounded-xl p-2.5 flex items-center gap-2.5 transition-all"
                  >
                    <div className="relative w-11 h-11 rounded-lg overflow-hidden bg-[#FFFFFF] border border-[#E6D3BC] shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        unoptimized
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[12.5px] font-bold text-[#2D1B16] truncate group-hover:text-[#8B3516]">
                        {item.name}
                      </p>
                      <p className="text-[10.5px] font-semibold text-[#75665D]">
                        {item.tag}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 min-[520px]:grid-cols-2 xl:grid-cols-3 min-[1280px]:grid-cols-4 gap-4 lg:gap-5">
            {wishlistItems.map((item, idx) => {
              const liveProduct = allProducts.find(
                (p) => p.docId === (item.docId || item.id)
              );
              const displayProduct = liveProduct
                ? { ...item, ...liveProduct }
                : item;

              return (
                <WishlistCard
                  key={`${item.docId || item.id}-${idx}`}
                  product={displayProduct}
                  onRemove={removeItem}
                />
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
};

export default WishlistPage;
