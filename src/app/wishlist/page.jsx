"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";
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
      <main className="min-h-[75vh] bg-[#FFF8EF] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-full border-3 border-[#8B3516]/25 border-t-[#8B3516] animate-spin" />
          <p className="text-xs font-bold uppercase tracking-widest text-[#75665D]">
            Loading Wishlist
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FFF8EF] text-[#2D1B16] font-sans py-8 sm:py-10 px-4 sm:px-6 lg:px-8">
      <ToastContainer />

      <section className="max-w-7xl mx-auto">
        <header className="mb-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E8D9C7]">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A3A18] mb-1">
              <Heart size={13} className="fill-[#9A3A18]" />
              <span>Saved Favourites</span>
            </span>
            <h1 className="text-[28px] sm:text-[36px] font-bold tracking-tight text-[#2D1B16] leading-tight">
              My <span className="text-[#9A3A18]">Wishlist</span>
            </h1>
            <p className="mt-1 text-[13.5px] text-[#6E5A4F]">
              You have{" "}
              <span className="font-semibold text-[#2D1B16]">
                {wishlistItems.length} item
                {wishlistItems.length !== 1 ? "s" : ""}
              </span>{" "}
              saved
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FFFFFF] border border-[#E8D9C7] hover:border-[#8B3516] text-[13px] font-semibold text-[#2D1B16] transition-colors w-fit"
          >
            <span>Explore Store</span>
            <ArrowRight size={15} />
          </Link>
        </header>

        {wishlistItems.length === 0 ? (
          <div className="bg-[#FFFFFF] border border-[#E8D9C7] rounded-[24px] py-16 px-5 text-center shadow-[0_10px_28px_rgba(45,27,22,0.04)]">
            <div className="w-18 h-18 bg-[#FAF1E6] border border-[#E5CFBA] rounded-2xl flex items-center justify-center mx-auto mb-5">
              <Heart size={32} className="text-[#9A3A18]" />
            </div>
            <h2 className="text-[22px] font-bold text-[#2D1B16] mb-2">
              Your wishlist is empty
            </h2>
            <p className="text-[14px] text-[#6E5A4F] mb-6 max-w-md mx-auto">
              Save your favourite roasted makhana flavours here and add them to
              your cart anytime.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-[#8B3516] hover:bg-[#6E2810] text-[#FFFFFF] px-7 py-3 rounded-full text-[14px] font-semibold shadow-sm transition-colors"
            >
              <span>Discover Products</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 min-[580px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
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
