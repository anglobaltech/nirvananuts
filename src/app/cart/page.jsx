"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Trash2,
  Minus,
  Plus,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Truck,
  Tag,
  MapPin,
  Phone,
  UserRound,
  Mail,
  CheckCircle2,
  Heart,
  Flame,
  Sparkles,
  ArrowLeft,
} from "lucide-react";
import { auth, db } from "@/lib/firebase";
import { doc, getDoc, setDoc, onSnapshot, collection } from "firebase/firestore";
import { createOrder } from "@/customerService/orderService";
import {
  getGuestCart,
  saveGuestCart,
  mergeGuestCartToUser,
  GUEST_CART_EVENT,
} from "@/customerService/cartService";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  MAKHANA_QUICK_LINKS,
  getProductHref,
  resolveProductImage,
} from "@/lib/storefrontCatalog";

const CartPage = () => {
  const [authUser, setAuthUser] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [checkoutSource, setCheckoutSource] = useState("cart"); // "cart" | "buyNow"
  const [buyNowItems, setBuyNowItems] = useState([]);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [shippingForm, setShippingForm] = useState({
    customerName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    payment: "COD",
  });
  const shippingSectionRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    let unsubCart = null;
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

    const handleGuestCartChange = () => {
      if (!auth.currentUser && isMounted) {
        setCartItems(getGuestCart());
      }
    };
    window.addEventListener(GUEST_CART_EVENT, handleGuestCartChange);
    window.addEventListener("storage", handleGuestCartChange);

    // Check for Buy Now direct checkout payload
    try {
      const rawDirect = sessionStorage.getItem("directCheckoutItem");
      if (rawDirect) {
        const parsed = JSON.parse(rawDirect);
        if (parsed?.items && Array.isArray(parsed.items) && parsed.items.length > 0) {
          setBuyNowItems(parsed.items);
          setCheckoutSource("buyNow");
        }
      }
    } catch (err) {
      console.error("Direct checkout parse error:", err);
    }

    const unsubAuth = auth.onAuthStateChanged(async (user) => {
      if (unsubCart) {
        unsubCart();
        unsubCart = null;
      }

      if (!isMounted) return;

      if (!user) {
        setAuthUser(null);
        setCartItems(getGuestCart());
        return;
      }

      setAuthUser(user);

      // Load pending Buy Now payload if present
      try {
        const rawDirect = sessionStorage.getItem("directCheckoutItem");
        if (rawDirect) {
          const parsed = JSON.parse(rawDirect);
          if (parsed?.items && Array.isArray(parsed.items) && parsed.items.length > 0) {
            setBuyNowItems(parsed.items);
            setCheckoutSource("buyNow");
          }
        }
      } catch {}

      // Merge guest cart into Firestore cart upon sign-in
      try {
        await mergeGuestCartToUser(user.uid);
      } catch (err) {
        console.error("Guest cart merge error:", err);
      }

      // Load user's saved profile & shipping details cleanly
      try {
        const userSnap = await getDoc(doc(db, "users", user.uid));
        if (isMounted) {
          const profile = userSnap.exists() ? userSnap.data() : {};
          setShippingForm((prev) => ({
            ...prev,
            customerName:
              profile.fullName ||
              profile.name ||
              user.displayName ||
              prev.customerName,
            email: profile.email || user.email || prev.email,
            phone: profile.phone || profile.mobile || prev.phone,
            address: profile.street || profile.address || prev.address,
            city: profile.city || prev.city,
            state: profile.state || prev.state,
            pincode: profile.pincode || prev.pincode,
          }));
        }
      } catch (err) {
        console.error("Profile fetch error:", err);
      }

      const cartRef = doc(db, "carts", user.uid);
      unsubCart = onSnapshot(
        cartRef,
        (docSnap) => {
          if (docSnap.exists()) {
            setCartItems(docSnap.data().items || []);
          } else {
            setCartItems([]);
          }
        },
        (error) => {
          console.error("Cart fetch error:", error);
        }
      );
    });

    return () => {
      isMounted = false;
      unsubAuth();
      unsubProducts();
      window.removeEventListener(GUEST_CART_EVENT, handleGuestCartChange);
      window.removeEventListener("storage", handleGuestCartChange);
      if (unsubCart) unsubCart();
    };
  }, []);

  const updateCartItems = async (newItems) => {
    try {
      const user = auth.currentUser;
      if (!user) {
        saveGuestCart(newItems);
        setCartItems(newItems);
        return;
      }
      const cartRef = doc(db, "carts", user.uid);
      await setDoc(cartRef, { items: newItems }, { merge: true });
    } catch (error) {
      console.error("Error updating cart:", error);
      toast.error("Failed to update cart");
    }
  };

  const syncBuyNowStorage = (items) => {
    try {
      if (!items || items.length === 0) {
        sessionStorage.removeItem("directCheckoutItem");
        setCheckoutSource("cart");
        setBuyNowItems([]);
      } else {
        sessionStorage.setItem(
          "directCheckoutItem",
          JSON.stringify({ items, checkoutSource: "buyNow" })
        );
        setBuyNowItems(items);
      }
    } catch {}
  };

  const increaseQty = (itemToUpdate) => {
    if (checkoutSource === "buyNow") {
      const updated = buyNowItems.map((item) =>
        item.docId === itemToUpdate.docId &&
        item.selectedWeight === itemToUpdate.selectedWeight
          ? { ...item, qty: Number(item.qty || 0) + 1 }
          : item
      );
      syncBuyNowStorage(updated);
      return;
    }
    const newItems = cartItems.map((item) => {
      if (
        item.docId === itemToUpdate.docId &&
        item.selectedWeight === itemToUpdate.selectedWeight
      ) {
        return { ...item, qty: Number(item.qty || 0) + 1 };
      }
      return item;
    });
    updateCartItems(newItems);
  };

  const decreaseQty = (itemToUpdate) => {
    if (Number(itemToUpdate.qty || 0) <= 1) {
      removeItem(itemToUpdate);
      return;
    }
    if (checkoutSource === "buyNow") {
      const updated = buyNowItems.map((item) =>
        item.docId === itemToUpdate.docId &&
        item.selectedWeight === itemToUpdate.selectedWeight
          ? { ...item, qty: Number(item.qty || 1) - 1 }
          : item
      );
      syncBuyNowStorage(updated);
      return;
    }
    const newItems = cartItems.map((item) => {
      if (
        item.docId === itemToUpdate.docId &&
        item.selectedWeight === itemToUpdate.selectedWeight
      ) {
        return { ...item, qty: Number(item.qty || 1) - 1 };
      }
      return item;
    });
    updateCartItems(newItems);
  };

  const removeItem = (itemToRemove) => {
    if (checkoutSource === "buyNow") {
      const updated = buyNowItems.filter(
        (item) =>
          !(
            item.docId === itemToRemove.docId &&
            item.selectedWeight === itemToRemove.selectedWeight
          )
      );
      syncBuyNowStorage(updated);
      toast.info("Express item removed", { autoClose: 2000 });
      return;
    }
    const newItems = cartItems.filter(
      (item) =>
        !(
          item.docId === itemToRemove.docId &&
          item.selectedWeight === itemToRemove.selectedWeight
        )
    );
    updateCartItems(newItems);
    toast.info("Item removed from cart", { autoClose: 2000 });
  };

  const switchBackToCart = () => {
    try {
      sessionStorage.removeItem("directCheckoutItem");
    } catch {}
    setBuyNowItems([]);
    setCheckoutSource("cart");
  };

  const getAppliedDiscount = (item) => {
    if (!item.tieredDiscounts || item.tieredDiscounts.length === 0) return 0;
    const validTiers = item.tieredDiscounts.filter(
      (tier) => Number(item.qty || 0) >= Number(tier.qty || 0)
    );
    if (validTiers.length === 0) return 0;
    return Math.max(...validTiers.map((t) => Number(t.discount) || 0));
  };

  const calculateItemTotal = (item) => {
    const baseTotal = Number(item.price || 0) * Number(item.qty || 0);
    const applicableDiscount = getAppliedDiscount(item);
    if (applicableDiscount > 0) {
      return baseTotal - baseTotal * (applicableDiscount / 100);
    }
    return baseTotal;
  };

  const resolveItems = (sourceList) =>
    sourceList.map((item) => {
      const targetId = item.docId || item.id;
      const targetName = (item.name || item.title || "").trim().toLowerCase();
      const liveProduct =
        allProducts.find((p) => p.docId === targetId) ||
        allProducts.find(
          (p) => (p.name || "").trim().toLowerCase() === targetName
        );

      if (!liveProduct) {
        return {
          ...item,
          price: Number.isFinite(Number(item.price)) ? Number(item.price) : 0,
        };
      }

      const normWeight = (item.selectedWeight || "").trim().toLowerCase();
      const matchedVariant = Array.isArray(liveProduct.variants)
        ? liveProduct.variants.find(
            (v) => (v.label || "").trim().toLowerCase() === normWeight
          ) || liveProduct.variants[0]
        : null;

      const variantPrice = Number(matchedVariant?.price);
      const storedPrice = Number(item.price);
      const productFallbackPrice = Number(liveProduct.price);

      const resolvedPrice =
        Number.isFinite(variantPrice) && variantPrice > 0
          ? variantPrice
          : Number.isFinite(storedPrice) && storedPrice > 0
          ? storedPrice
          : Number.isFinite(productFallbackPrice) && productFallbackPrice > 0
          ? productFallbackPrice
          : 0;

      const rawTiers = Array.isArray(liveProduct.tieredDiscounts)
        ? liveProduct.tieredDiscounts
        : Array.isArray(liveProduct.buyMoreSaveMore)
        ? liveProduct.buyMoreSaveMore
        : item.tieredDiscounts;

      const resolvedCartName = (() => {
        const candidate =
          liveProduct.name || liveProduct.title || item.name || "";
        return candidate.toLowerCase().includes("modern")
          ? "Modern Spicy Makhana"
          : candidate;
      })();

      return {
        ...item,
        name: resolvedCartName,
        mainImage: resolveProductImage(
          resolvedCartName,
          liveProduct.mainImage || liveProduct.image || item.mainImage
        ),
        price: resolvedPrice,
        tieredDiscounts: rawTiers,
      };
    });

  const displayCartItems = resolveItems(cartItems);
  const resolvedBuyNowItems = resolveItems(buyNowItems);

  const isBuyNowActive =
    checkoutSource === "buyNow" && resolvedBuyNowItems.length > 0;
  const activeItems = isBuyNowActive ? resolvedBuyNowItems : displayCartItems;

  const subtotal = activeItems.reduce(
    (acc, item) => acc + calculateItemTotal(item),
    0
  );
  const mrpSubtotal = activeItems.reduce(
    (acc, item) => acc + Number(item.price || 0) * Number(item.qty || 0),
    0
  );
  const totalSavings = Math.max(0, mrpSubtotal - subtotal);
  const totalItems = activeItems.reduce(
    (acc, item) => acc + Number(item.qty || 0),
    0
  );

  const getNextDiscountTier = (item) => {
    if (!Array.isArray(item.tieredDiscounts) || item.tieredDiscounts.length === 0) {
      return null;
    }
    const qty = Number(item.qty || 0);
    return (
      [...item.tieredDiscounts]
        .filter((t) => t && Number(t.qty || 0) > qty && Number(t.discount || 0) > 0)
        .sort((a, b) => Number(a.qty || 0) - Number(b.qty || 0))[0] || null
    );
  };

  const formatMoney = (amount) => {
    const num = Number(amount || 0);
    return Number.isInteger(num) ? num.toLocaleString("en-IN") : num.toFixed(2);
  };

  const handleClearCart = () => {
    if (isBuyNowActive) {
      switchBackToCart();
      toast.info("Express item cleared", { autoClose: 2000 });
      return;
    }
    updateCartItems([]);
    toast.info("Cart cleared", { autoClose: 2000 });
  };

  const scrollToShipping = () => {
    shippingSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (activeItems.length === 0) {
      toast.error("No items to checkout");
      return;
    }

    if (!auth.currentUser) {
      toast.info("Please sign in to place your order");
      router.push("/login?redirect=/cart");
      return;
    }

    const cleanPhone = shippingForm.phone.trim();
    const cleanPincode = shippingForm.pincode.trim();
    if (!shippingForm.customerName.trim()) {
      toast.error("Please enter your full name");
      scrollToShipping();
      return;
    }
    if (!/^\d{10}$/.test(cleanPhone)) {
      toast.error("Please enter a valid 10-digit mobile number");
      scrollToShipping();
      return;
    }
    if (
      !shippingForm.address.trim() ||
      !shippingForm.city.trim() ||
      !shippingForm.state.trim()
    ) {
      toast.error("Please complete your delivery street, city, and state");
      scrollToShipping();
      return;
    }
    if (!/^\d{6}$/.test(cleanPincode)) {
      toast.error("Please enter a valid 6-digit pincode");
      scrollToShipping();
      return;
    }

    setPlacingOrder(true);
    try {
      const user = auth.currentUser;
      const orderProducts = activeItems.map((it) => ({
        docId: it.docId || it.id || "",
        name: it.name || "Nirvana Nuts Product",
        mainImage: it.mainImage || "/nirvana-logo.avif",
        selectedWeight: it.selectedWeight || "Standard",
        price: Math.round(calculateItemTotal(it)),
        unitPrice: Number(it.price || 0),
        qty: Number(it.qty || 1),
      }));

      await createOrder({
        customerName: shippingForm.customerName.trim(),
        email: shippingForm.email.trim() || user.email || "",
        phone: cleanPhone,
        address: {
          address: shippingForm.address.trim(),
          city: shippingForm.city.trim(),
          state: shippingForm.state.trim(),
          pincode: cleanPincode,
          phone: cleanPhone,
        },
        products: orderProducts,
        totalItems,
        totalAmount: Math.round(subtotal),
        payment: shippingForm.payment || "COD",
        status: "Order Received",
      });

      await setDoc(
        doc(db, "users", user.uid),
        {
          fullName: shippingForm.customerName.trim(),
          mobile: cleanPhone,
          phone: cleanPhone,
          street: shippingForm.address.trim(),
          city: shippingForm.city.trim(),
          state: shippingForm.state.trim(),
          pincode: cleanPincode,
        },
        { merge: true }
      );

      if (isBuyNowActive) {
        try {
          sessionStorage.removeItem("directCheckoutItem");
        } catch {}
        setBuyNowItems([]);
        setCheckoutSource("cart");
      } else {
        await setDoc(doc(db, "carts", user.uid), { items: [] }, { merge: true });
      }

      toast.success("Order placed successfully!");
      router.push("/customer");
    } catch (error) {
      console.error("Order placement error:", error);
      toast.error(error?.message || "Failed to place order. Please try again.");
    } finally {
      setPlacingOrder(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-[75vh] bg-[#FAF6F0] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-9 h-9 rounded-full border-3 border-[#8B3516]/25 border-t-[#8B3516] animate-spin" />
          <p className="text-xs font-bold uppercase tracking-widest text-[#75665D]">
            Loading Cart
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
              <ShoppingBag size={12} className="text-[#9A3A18]" />
              <span>
                {isBuyNowActive ? "Express Buy Now Checkout" : "Nirvana Nuts Basket"}
              </span>
            </span>
            <h1 className="font-serif text-[26px] lg:text-[32px] font-bold tracking-tight text-[#2D1B16] leading-tight">
              {isBuyNowActive ? (
                <>
                  Express <span className="text-[#8E3B0E]">Checkout</span>
                </>
              ) : (
                <>
                  Shopping <span className="text-[#8E3B0E]">Cart &amp; Checkout</span>
                </>
              )}
            </h1>
            <p className="mt-0.5 text-[13px] text-[#5E4A3E]">
              {totalItems === 0
                ? "Add fresh, oil-free roasted makhana packs to unlock multi-pack discounts."
                : `${totalItems} pack${
                    totalItems !== 1 ? "s" : ""
                  } selected${
                    totalSavings > 0
                      ? ` · Saving ₹${formatMoney(totalSavings)}`
                      : ""
                  } · Fill your delivery address below to confirm.`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {isBuyNowActive && displayCartItems.length > 0 && (
              <button
                type="button"
                onClick={switchBackToCart}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFFFFF] border border-[#E6D3BC] hover:border-[#8B3516] text-[12.5px] font-semibold text-[#2D1B16] transition-colors shadow-2xs cursor-pointer"
              >
                <ArrowLeft size={14} className="text-[#8B3516]" />
                <span>View Basket ({displayCartItems.length})</span>
              </button>
            )}
            <Link
              href="/wishlist"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFFFFF] border border-[#E6D3BC] hover:border-[#8B3516] text-[12.5px] font-semibold text-[#2D1B16] transition-colors shadow-2xs"
            >
              <Heart size={14} className="text-[#9A3A18]" />
              <span>Wishlist</span>
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2D1B16] hover:bg-[#8B3516] text-[#FFFFFF] text-[12.5px] font-semibold transition-colors shadow-xs"
            >
              <span>Continue Shopping</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 lg:px-6 py-5 lg:py-6">
        {activeItems.length === 0 ? (
          <div className="bg-[#FFFFFF] border border-[#E6D3BC] rounded-2xl py-10 lg:py-12 px-4 sm:px-6 text-center shadow-[0_10px_28px_rgba(92,34,8,0.05)] space-y-6">
            <div>
              <div className="w-14 h-14 bg-[#FAF1E6] border border-[#E5CFBA] rounded-2xl flex items-center justify-center mx-auto mb-3.5">
                <ShoppingBag size={26} className="text-[#9A3A18]" />
              </div>
              <h2 className="font-serif text-[22px] lg:text-[25px] font-bold text-[#2D1B16] mb-1.5">
                Your cart is empty
              </h2>
              <p className="text-[13.5px] text-[#6E5A4F] max-w-md mx-auto">
                Looks like you haven&apos;t added any roasted makhana packs to
                your basket yet.
              </p>
            </div>

            <div className="max-w-3xl mx-auto">
              <p className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#9A3A18] mb-3">
                <Sparkles size={12} /> Shop Signature Makhana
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
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 lg:gap-6 items-start">
            {/* LEFT COLUMN: ITEMS + INLINE SHIPPING ADDRESS FORM */}
            <div className="xl:col-span-8 space-y-5">
              {/* Items List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between px-1">
                  <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#6E5A4F]">
                    {isBuyNowActive
                      ? `Express Item (${totalItems})`
                      : `Basket Items (${totalItems})`}
                  </p>
                  <button
                    type="button"
                    onClick={handleClearCart}
                    className="text-[12px] font-semibold text-[#8E7769] hover:text-[#DC2626] transition-colors cursor-pointer"
                  >
                    {isBuyNowActive ? "Cancel Express Checkout" : "Clear Cart"}
                  </button>
                </div>

                {activeItems.map((item, idx) => {
                  const discountPct = getAppliedDiscount(item);
                  const baseTotal = Number(item.price || 0) * Number(item.qty || 0);
                  const lineTotal = calculateItemTotal(item);
                  const nextTier = getNextDiscountTier(item);
                  const productHref = getProductHref(item.name);

                  return (
                    <div
                      key={`${item.docId}-${item.selectedWeight}-${idx}`}
                      className="p-3.5 lg:p-4 bg-[#FFFFFF] rounded-2xl border border-[#E6D3BC] shadow-[0_6px_18px_rgba(92,34,8,0.04)] hover:border-[#C78F52] transition-colors flex gap-3.5 lg:gap-4 items-start"
                    >
                      <Link
                        href={productHref}
                        className="relative w-20 h-20 md:w-24 md:h-24 rounded-xl overflow-hidden bg-[#FAF4EB] border border-[#EFE2D0] shrink-0"
                      >
                        <Image
                          src={item.mainImage || "/nirvana-logo.avif"}
                          alt={item.name || "Product Image"}
                          fill
                          unoptimized
                          sizes="100px"
                          className="object-cover object-center"
                        />
                      </Link>

                      <div className="flex flex-col flex-1 justify-between min-w-0 gap-2.5">
                        <div className="flex justify-between items-start gap-2.5">
                          <div className="min-w-0">
                            <Link href={productHref} className="block">
                              <h3 className="font-serif text-[16px] lg:text-[18px] font-bold text-[#2D1B16] hover:text-[#8E3B0E] transition-colors leading-snug truncate">
                                {item.name}
                              </h3>
                            </Link>
                            <div className="flex flex-wrap items-center gap-1.5 mt-1">
                              <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#FAF1E6] border border-[#E5CFBA] text-[11px] font-semibold text-[#9A3A18]">
                                {item.selectedWeight}
                              </span>
                              {discountPct > 0 && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#E8F6EE] border border-[#BDE2CB] text-[11px] font-bold text-[#175B34]">
                                  <Tag size={10} />
                                  {discountPct}% OFF Applied
                                </span>
                              )}
                            </div>

                            {nextTier &&
                              Number(nextTier.qty || 0) - Number(item.qty || 0) > 0 && (
                                <p className="mt-1.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FFF7ED] border border-[#FED7AA] text-[11px] font-semibold text-[#9A3A18]">
                                  Add{" "}
                                  {Number(nextTier.qty || 0) - Number(item.qty || 0)}{" "}
                                  more for {nextTier.discount}% OFF
                                </p>
                              )}
                          </div>

                          <button
                            type="button"
                            onClick={() => removeItem(item)}
                            className="p-1.5 text-[#8E7769] hover:text-[#DC2626] hover:bg-[#FEF2F2] rounded-lg transition-colors cursor-pointer shrink-0"
                            aria-label="Remove item"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2.5 border-t border-[#F4EAE0]">
                          <div className="inline-flex items-center gap-1.5 bg-[#FAF4EB] border border-[#E8D9C7] rounded-full p-0.5">
                            <button
                              type="button"
                              onClick={() => decreaseQty(item)}
                              className="w-7 h-7 flex items-center justify-center rounded-full bg-[#FFFFFF] hover:bg-[#F3E7D6] text-[#2D1B16] transition-colors cursor-pointer shadow-2xs"
                              aria-label="Decrease quantity"
                            >
                              <Minus size={13} />
                            </button>
                            <span className="w-6 text-center text-[13px] font-bold text-[#2D1B16]">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => increaseQty(item)}
                              className="w-7 h-7 flex items-center justify-center rounded-full bg-[#FFFFFF] hover:bg-[#F3E7D6] text-[#2D1B16] transition-colors cursor-pointer shadow-2xs"
                              aria-label="Increase quantity"
                            >
                              <Plus size={13} />
                            </button>
                          </div>

                          <div className="text-right">
                            <p className="text-[11px] text-[#75665D]">
                              ₹{formatMoney(item.price)} &times; {item.qty}
                            </p>
                            <div className="flex items-baseline justify-end gap-1.5">
                              {discountPct > 0 && (
                                <span className="text-[12px] text-[#8E7769] line-through">
                                  ₹{formatMoney(baseTotal)}
                                </span>
                              )}
                              <span className="text-[18px] lg:text-[19px] font-bold text-[#2D1B16] tracking-tight">
                                ₹{formatMoney(lineTotal)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* INLINE DELIVERY & SHIPPING ADDRESS CARD */}
              <div
                ref={shippingSectionRef}
                id="shipping-address-card"
                className="bg-[#FFFFFF] rounded-2xl border border-[#E6D3BC] shadow-[0_8px_22px_rgba(92,34,8,0.05)] p-4 lg:p-5 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#F1E6D8]">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#9A3A18]">
                      <MapPin size={12} /> Delivery Details
                    </span>
                    <h2 className="font-serif text-[19px] lg:text-[21px] font-bold text-[#2D1B16] tracking-tight mt-0.5">
                      Shipping Address
                    </h2>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#E8F6EE] border border-[#BDE2CB] text-[11px] font-bold text-[#175B34]">
                    Cash on Delivery &bull; Free Shipping
                  </span>
                </div>

                {!authUser && (
                  <div className="bg-[#FAF1E6] border border-[#E5CFBA] rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <p className="text-[12.5px] font-bold text-[#762B18]">
                        Sign in required to place your order
                      </p>
                      <p className="text-[11.5px] text-[#5C4940] mt-0.5">
                        Your cart items stay saved automatically when you sign in.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => router.push("/login?redirect=/cart")}
                      className="px-4 py-2 rounded-full bg-[#8B3516] hover:bg-[#6E2810] text-[#FFFFFF] text-[12px] font-semibold shrink-0 cursor-pointer transition-colors"
                    >
                      Sign In Now
                    </button>
                  </div>
                )}

                <form
                  id="cart-checkout-form"
                  onSubmit={handlePlaceOrder}
                  className="space-y-3"
                >
                  <div className="grid grid-cols-1 min-[520px]:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="block text-[10.5px] font-bold uppercase tracking-wider text-[#5C4940]">
                        Full Name
                      </label>
                      <div className="relative">
                        <UserRound
                          size={14}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9A7F6E]"
                        />
                        <input
                          type="text"
                          value={shippingForm.customerName}
                          onChange={(e) =>
                            setShippingForm({
                              ...shippingForm,
                              customerName: e.target.value,
                            })
                          }
                          placeholder="Receiver's full name"
                          className="w-full h-10 rounded-xl border border-[#E4D5C3] bg-[#FFFCF7] pl-9 pr-3 text-[13px] text-[#2D1B16] focus:border-[#8B3516] focus:bg-[#FFFFFF] outline-none"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[10.5px] font-bold uppercase tracking-wider text-[#5C4940]">
                        10-Digit Mobile
                      </label>
                      <div className="relative">
                        <Phone
                          size={14}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9A7F6E]"
                        />
                        <input
                          type="tel"
                          value={shippingForm.phone}
                          onChange={(e) =>
                            setShippingForm({
                              ...shippingForm,
                              phone: e.target.value,
                            })
                          }
                          placeholder="10 digit phone"
                          className="w-full h-10 rounded-xl border border-[#E4D5C3] bg-[#FFFCF7] pl-9 pr-3 text-[13px] text-[#2D1B16] focus:border-[#8B3516] focus:bg-[#FFFFFF] outline-none"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10.5px] font-bold uppercase tracking-wider text-[#5C4940]">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail
                        size={14}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9A7F6E]"
                      />
                      <input
                        type="email"
                        value={shippingForm.email}
                        onChange={(e) =>
                          setShippingForm({
                            ...shippingForm,
                            email: e.target.value,
                          })
                        }
                        placeholder="email@example.com"
                        className="w-full h-10 rounded-xl border border-[#E4D5C3] bg-[#FFFCF7] pl-9 pr-3 text-[13px] text-[#2D1B16] focus:border-[#8B3516] focus:bg-[#FFFFFF] outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10.5px] font-bold uppercase tracking-wider text-[#5C4940]">
                      Street Address &amp; Landmark
                    </label>
                    <div className="relative">
                      <MapPin
                        size={14}
                        className="absolute left-3 top-3 text-[#9A7F6E]"
                      />
                      <textarea
                        rows={2}
                        value={shippingForm.address}
                        onChange={(e) =>
                          setShippingForm({
                            ...shippingForm,
                            address: e.target.value,
                          })
                        }
                        placeholder="House / Flat No., Building, Street, Area"
                        className="w-full rounded-xl border border-[#E4D5C3] bg-[#FFFCF7] pl-9 pr-3 py-2 text-[13px] text-[#2D1B16] focus:border-[#8B3516] focus:bg-[#FFFFFF] outline-none resize-none"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 min-[480px]:grid-cols-3 gap-2.5">
                    <div className="space-y-1">
                      <label className="block text-[10.5px] font-bold uppercase tracking-wider text-[#5C4940]">
                        City
                      </label>
                      <input
                        type="text"
                        value={shippingForm.city}
                        onChange={(e) =>
                          setShippingForm({
                            ...shippingForm,
                            city: e.target.value,
                          })
                        }
                        placeholder="City"
                        className="w-full h-10 rounded-xl border border-[#E4D5C3] bg-[#FFFCF7] px-3 text-[13px] text-[#2D1B16] focus:border-[#8B3516] focus:bg-[#FFFFFF] outline-none"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[10.5px] font-bold uppercase tracking-wider text-[#5C4940]">
                        State
                      </label>
                      <input
                        type="text"
                        value={shippingForm.state}
                        onChange={(e) =>
                          setShippingForm({
                            ...shippingForm,
                            state: e.target.value,
                          })
                        }
                        placeholder="State"
                        className="w-full h-10 rounded-xl border border-[#E4D5C3] bg-[#FFFCF7] px-3 text-[13px] text-[#2D1B16] focus:border-[#8B3516] focus:bg-[#FFFFFF] outline-none"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[10.5px] font-bold uppercase tracking-wider text-[#5C4940]">
                        Pincode
                      </label>
                      <input
                        type="text"
                        maxLength={6}
                        value={shippingForm.pincode}
                        onChange={(e) =>
                          setShippingForm({
                            ...shippingForm,
                            pincode: e.target.value,
                          })
                        }
                        placeholder="6 digits"
                        className="w-full h-10 rounded-xl border border-[#E4D5C3] bg-[#FFFCF7] px-3 text-[13px] text-[#2D1B16] focus:border-[#8B3516] focus:bg-[#FFFFFF] outline-none"
                        required
                      />
                    </div>
                  </div>
                </form>
              </div>

              {/* Quick Explore Other Flavours */}
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#75665D] mb-2 px-1">
                  Explore More Roasted Flavours
                </p>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
                  {MAKHANA_QUICK_LINKS.map((flav) => (
                    <Link
                      key={flav.href}
                      href={flav.href}
                      className="group bg-[#FFFFFF] hover:bg-[#FFFDF9] border border-[#E6D3BC] hover:border-[#8B3516] rounded-xl p-2 flex items-center gap-2 transition-colors"
                    >
                      <div className="relative w-9 h-9 rounded-lg overflow-hidden bg-[#FAF4EB] shrink-0">
                        <Image
                          src={flav.image}
                          alt={flav.name}
                          fill
                          unoptimized
                          sizes="40px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[12px] font-bold text-[#2D1B16] group-hover:text-[#8B3516] truncate">
                          {flav.name}
                        </p>
                        <p className="text-[10px] font-semibold text-[#75665D]">
                          {flav.tag}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: ORDER SUMMARY & DIRECT SUBMIT */}
            <div className="xl:col-span-4 xl:sticky xl:top-24">
              <div className="bg-[#FFFFFF] rounded-2xl border border-[#E6D3BC] shadow-[0_12px_30px_rgba(92,34,8,0.06)] overflow-hidden">
                <div
                  className="px-4 py-3.5 text-[#FFF8EF] flex items-center justify-between"
                  style={{
                    background:
                      "linear-gradient(135deg, #36150A 0%, #240B03 100%)",
                  }}
                >
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#F6BD35]">
                      Price Breakdown
                    </p>
                    <h2 className="font-serif text-[19px] font-bold tracking-tight">
                      Order Summary
                    </h2>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#FFFFFF]/10 border border-[#F6BD35]/25 text-[11px] font-semibold text-[#F6BD35]">
                    {totalItems} {totalItems === 1 ? "Pack" : "Packs"}
                  </span>
                </div>

                <div className="p-4 lg:p-5 space-y-4">
                  <div className="bg-[#E8F6EE]/80 border border-[#BDE2CB] rounded-xl px-3 py-2 flex items-center gap-2 text-[12px] font-semibold text-[#175B34]">
                    <Truck size={14} className="shrink-0" />
                    <span>
                      {subtotal >= 499
                        ? "Free All-India express shipping unlocked"
                        : "Complimentary delivery applied on this order"}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <div className="flex justify-between text-[13.5px] text-[#5C4940]">
                      <span>Items Subtotal ({totalItems})</span>
                      <span className="font-semibold text-[#2D1B16]">
                        ₹{formatMoney(mrpSubtotal)}
                      </span>
                    </div>

                    {totalSavings > 0 && (
                      <div className="flex justify-between text-[13.5px] text-[#175B34]">
                        <span>Multi-Pack Savings</span>
                        <span className="font-bold">
                          -₹{formatMoney(totalSavings)}
                        </span>
                      </div>
                    )}

                    <div className="flex justify-between text-[13.5px] text-[#5C4940]">
                      <span>Shipping</span>
                      <span className="px-2 py-0.5 rounded-full bg-[#E8F6EE] text-[11.5px] font-bold text-[#175B34]">
                        Free
                      </span>
                    </div>

                    <div className="flex justify-between text-[13.5px] text-[#5C4940]">
                      <span>Payment Method</span>
                      <span className="font-semibold text-[#2D1B16]">
                        Cash on Delivery
                      </span>
                    </div>

                    <div className="pt-3 border-t border-[#EFE2D0] flex justify-between items-baseline">
                      <span className="text-[15px] font-bold text-[#2D1B16]">
                        Order Total
                      </span>
                      <span className="text-[26px] font-bold text-[#9A3A18] tracking-tight">
                        ₹{formatMoney(subtotal)}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#75665D] text-right">
                      Inclusive of applicable taxes
                    </p>
                  </div>

                  {authUser ? (
                    <button
                      type="submit"
                      form="cart-checkout-form"
                      disabled={placingOrder}
                      className="w-full h-11 rounded-full bg-[#8B3516] hover:bg-[#6E2810] text-[#FFFFFF] text-[14px] font-semibold shadow-[0_8px_20px_rgba(139,53,22,0.22)] transition-all active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                    >
                      <CheckCircle2 size={16} />
                      <span>
                        {placingOrder
                          ? "Placing Order..."
                          : `Confirm Order (₹${Math.round(subtotal)})`}
                      </span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => router.push("/login?redirect=/cart")}
                      className="w-full h-11 rounded-full bg-[#8B3516] hover:bg-[#6E2810] text-[#FFFFFF] text-[14px] font-semibold shadow-[0_8px_20px_rgba(139,53,22,0.22)] transition-all active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Sign In &amp; Confirm Order</span>
                      <ArrowRight size={16} />
                    </button>
                  )}

                  <div className="pt-3 border-t border-[#F4EAE0] grid grid-cols-3 gap-1.5 text-[10.5px] font-semibold text-[#5C4940]">
                    <div className="flex flex-col items-center justify-center gap-1 bg-[#FAF4EB] py-2 px-1.5 rounded-xl border border-[#EFE2D0] text-center">
                      <ShieldCheck size={14} className="text-[#1C633B]" />
                      <span>Secure COD</span>
                    </div>
                    <div className="flex flex-col items-center justify-center gap-1 bg-[#FAF4EB] py-2 px-1.5 rounded-xl border border-[#EFE2D0] text-center">
                      <Flame size={14} className="text-[#9A3A18]" />
                      <span>Slow Roasted</span>
                    </div>
                    <div className="flex flex-col items-center justify-center gap-1 bg-[#FAF4EB] py-2 px-1.5 rounded-xl border border-[#EFE2D0] text-center">
                      <Truck size={14} className="text-[#9A3A18]" />
                      <span>Fast Dispatch</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
};

export default CartPage;
