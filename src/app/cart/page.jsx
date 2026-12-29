"use client";

import React, { useState, useEffect } from "react";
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
  X,
  MapPin,
  Phone,
  UserRound,
  Mail,
  CheckCircle2,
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

const CartPage = () => {
  const [authUser, setAuthUser] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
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
          setCheckoutOpen(true);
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

      // Consume pending Buy Now payload once signed in
      try {
        const rawDirect = sessionStorage.getItem("directCheckoutItem");
        if (rawDirect) {
          const parsed = JSON.parse(rawDirect);
          sessionStorage.removeItem("directCheckoutItem");
          if (parsed?.items && Array.isArray(parsed.items) && parsed.items.length > 0) {
            setBuyNowItems(parsed.items);
            setCheckoutSource("buyNow");
            setCheckoutOpen(true);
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

  const increaseQty = (itemToUpdate) => {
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
      const liveProduct = allProducts.find(
        (p) => p.docId === (item.docId || item.id)
      );
      if (!liveProduct) return item;

      let updatedPrice = Number(item.price || 0);
      if (liveProduct.variants) {
        const variant = liveProduct.variants.find(
          (v) => v.label === item.selectedWeight
        );
        if (variant) updatedPrice = Number(variant.price);
      }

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
        mainImage: liveProduct.mainImage || liveProduct.image || item.mainImage,
        price: updatedPrice,
        tieredDiscounts: rawTiers,
      };
    });

  const displayCartItems = resolveItems(cartItems);
  const resolvedBuyNowItems = resolveItems(buyNowItems);

  const activeCheckoutItems =
    checkoutSource === "buyNow" && resolvedBuyNowItems.length > 0
      ? resolvedBuyNowItems
      : displayCartItems;

  const subtotal = displayCartItems.reduce(
    (acc, item) => acc + calculateItemTotal(item),
    0
  );
  const totalItems = displayCartItems.reduce(
    (acc, item) => acc + Number(item.qty || 0),
    0
  );

  const checkoutTotal = activeCheckoutItems.reduce(
    (acc, item) => acc + calculateItemTotal(item),
    0
  );
  const checkoutItemCount = activeCheckoutItems.reduce(
    (acc, item) => acc + Number(item.qty || 0),
    0
  );

  const closeCheckoutModal = () => {
    setCheckoutOpen(false);
    if (checkoutSource === "buyNow") {
      try {
        sessionStorage.removeItem("directCheckoutItem");
      } catch {}
    }
  };

  const handleOpenCartCheckout = () => {
    if (displayCartItems.length === 0) {
      toast.info("Your cart is empty");
      return;
    }
    setCheckoutSource("cart");
    setCheckoutOpen(true);
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (activeCheckoutItems.length === 0) {
      toast.error("No items to checkout");
      return;
    }

    const cleanPhone = shippingForm.phone.trim();
    const cleanPincode = shippingForm.pincode.trim();
    if (!shippingForm.customerName.trim()) {
      toast.error("Please enter your full name");
      return;
    }
    if (!/^\d{10}$/.test(cleanPhone)) {
      toast.error("Please enter a valid 10-digit mobile number");
      return;
    }
    if (
      !shippingForm.address.trim() ||
      !shippingForm.city.trim() ||
      !shippingForm.state.trim()
    ) {
      toast.error("Please complete your delivery street, city, and state");
      return;
    }
    if (!/^\d{6}$/.test(cleanPincode)) {
      toast.error("Please enter a valid 6-digit pincode");
      return;
    }

    setPlacingOrder(true);
    try {
      const user = auth.currentUser;
      if (!user) {
        toast.error("Session expired. Please sign in again.");
        router.replace("/login?redirect=/cart");
        return;
      }

      const orderProducts = activeCheckoutItems.map((it) => ({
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
        totalItems: checkoutItemCount,
        totalAmount: Math.round(checkoutTotal),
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

      if (checkoutSource === "cart") {
        await setDoc(doc(db, "carts", user.uid), { items: [] }, { merge: true });
      }

      setCheckoutOpen(false);
      setBuyNowItems([]);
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
      <main className="min-h-[75vh] bg-[#FFF8EF] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-full border-3 border-[#8B3516]/25 border-t-[#8B3516] animate-spin" />
          <p className="text-xs font-bold uppercase tracking-widest text-[#75665D]">
            Loading Cart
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
              <ShoppingBag size={13} />
              <span>Nirvana Nuts Basket</span>
            </span>
            <h1 className="text-[28px] sm:text-[36px] font-bold tracking-tight text-[#2D1B16] leading-tight">
              Shopping <span className="text-[#9A3A18]">Cart</span>
            </h1>
            <p className="mt-1 text-[13.5px] text-[#6E5A4F]">
              You have{" "}
              <span className="font-semibold text-[#2D1B16]">
                {totalItems} item{totalItems !== 1 ? "s" : ""}
              </span>{" "}
              in your cart
            </p>
          </div>

          {cartItems.length > 0 && (
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FFFFFF] border border-[#E8D9C7] hover:border-[#8B3516] text-[13px] font-semibold text-[#2D1B16] transition-colors w-fit"
            >
              <span>Continue Shopping</span>
              <ArrowRight size={15} />
            </Link>
          )}
        </header>

        {displayCartItems.length === 0 ? (
          <div className="bg-[#FFFFFF] border border-[#E8D9C7] rounded-[24px] py-16 px-5 text-center shadow-[0_10px_28px_rgba(45,27,22,0.04)]">
            <div className="w-18 h-18 bg-[#FAF1E6] border border-[#E5CFBA] rounded-2xl flex items-center justify-center mx-auto mb-5">
              <ShoppingBag size={34} className="text-[#9A3A18]" />
            </div>
            <h2 className="text-[22px] font-bold text-[#2D1B16] mb-2">
              Your cart is empty
            </h2>
            <p className="text-[14px] text-[#6E5A4F] mb-6 max-w-md mx-auto">
              Looks like you haven&apos;t added any roasted makhana packs to
              your cart yet.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-[#8B3516] hover:bg-[#6E2810] text-[#FFFFFF] px-7 py-3 rounded-full text-[14px] font-semibold shadow-sm transition-colors"
            >
              <span>Start Shopping</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Cart Items List */}
            <div className="lg:col-span-8 space-y-4">
              {displayCartItems.map((item, idx) => {
                const discountPct = getAppliedDiscount(item);
                const lineTotal = calculateItemTotal(item);
                return (
                  <div
                    key={`${item.docId}-${item.selectedWeight}-${idx}`}
                    className="flex flex-col min-[560px]:flex-row gap-4 min-[560px]:gap-5 p-4 sm:p-5 bg-[#FFFFFF] rounded-2xl border border-[#E8D9C7] shadow-[0_6px_20px_rgba(45,27,22,0.04)] hover:border-[#D4B89B] transition-colors"
                  >
                    <div className="relative h-40 min-[560px]:h-36 w-full min-[560px]:w-36 rounded-xl overflow-hidden bg-[#FAF4EB] border border-[#EFE2D0] shrink-0">
                      <Image
                        src={item.mainImage || "/nirvana-logo.avif"}
                        alt={item.name || "Product Image"}
                        fill
                        className="object-cover object-center"
                      />
                    </div>

                    <div className="flex flex-col flex-1 justify-between min-w-0">
                      <div className="flex justify-between items-start gap-3">
                        <div className="min-w-0">
                          <h3 className="text-[17px] sm:text-[18px] font-bold text-[#2D1B16] leading-snug truncate">
                            {item.name}
                          </h3>
                          <div className="flex flex-wrap items-center gap-2 mt-1.5">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#FAF1E6] border border-[#E5CFBA] text-[11.5px] font-semibold text-[#9A3A18]">
                              {item.selectedWeight}
                            </span>
                            {discountPct > 0 && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E8F6EE] border border-[#BDE2CB] text-[11.5px] font-bold text-[#175B34]">
                                <Tag size={11} />
                                {discountPct}% OFF Applied
                              </span>
                            )}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item)}
                          className="p-2 text-[#8E7769] hover:text-[#DC2626] hover:bg-[#FEF2F2] rounded-xl transition-colors cursor-pointer shrink-0"
                          aria-label="Remove item"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 mt-4 pt-3 border-t border-[#F4EAE0]">
                        <div className="inline-flex items-center gap-2 bg-[#FAF4EB] border border-[#E8D9C7] rounded-full p-1">
                          <button
                            type="button"
                            onClick={() => decreaseQty(item)}
                            className="w-8 h-8 flex items-center justify-center rounded-full bg-[#FFFFFF] hover:bg-[#F3E7D6] text-[#2D1B16] transition-colors cursor-pointer shadow-2xs"
                            aria-label="Decrease quantity"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-7 text-center text-[14px] font-bold text-[#2D1B16]">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => increaseQty(item)}
                            className="w-8 h-8 flex items-center justify-center rounded-full bg-[#FFFFFF] hover:bg-[#F3E7D6] text-[#2D1B16] transition-colors cursor-pointer shadow-2xs"
                            aria-label="Increase quantity"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="text-[12px] text-[#75665D]">
                            ₹{item.price} &times; {item.qty}
                          </p>
                          <p className="text-[20px] font-bold text-[#2D1B16] tracking-tight">
                            ₹{lineTotal.toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="bg-[#FFFFFF] rounded-[24px] border border-[#E8D9C7] shadow-[0_12px_30px_rgba(45,27,22,0.06)] p-5 sm:p-6">
                <h2 className="text-[19px] font-bold text-[#2D1B16] pb-3.5 border-b border-[#F1E6D8] mb-4">
                  Order Summary
                </h2>

                <div className="space-y-3 mb-5">
                  <div className="flex justify-between text-[14px] text-[#5C4940]">
                    <span>Items ({totalItems})</span>
                    <span className="font-semibold text-[#2D1B16]">
                      ₹{subtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[14px] text-[#5C4940]">
                    <span>Shipping</span>
                    <span className="font-bold text-[#175B34]">Free</span>
                  </div>

                  <div className="pt-3.5 border-t border-[#EFE2D0] flex justify-between items-baseline">
                    <span className="text-[16px] font-bold text-[#2D1B16]">
                      Order Total
                    </span>
                    <span className="text-[28px] font-bold text-[#9A3A18] tracking-tight">
                      ₹{subtotal.toFixed(2)}
                    </span>
                  </div>
                  <p className="text-[11.5px] text-[#75665D] text-right">
                    Inclusive of applicable taxes
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleOpenCartCheckout}
                  className="w-full h-12 rounded-full bg-[#8B3516] hover:bg-[#6E2810] text-[#FFFFFF] text-[14.5px] font-semibold shadow-[0_8px_20px_rgba(139,53,22,0.22)] transition-all active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight size={17} />
                </button>

                <div className="mt-4 pt-4 border-t border-[#F4EAE0] grid grid-cols-2 gap-2 text-[11.5px] font-semibold text-[#5C4940]">
                  <div className="flex items-center justify-center gap-1.5 bg-[#FAF4EB] py-2 px-2.5 rounded-xl border border-[#EFE2D0]">
                    <ShieldCheck size={14} className="text-[#1C633B]" />
                    <span>Secure Checkout</span>
                  </div>
                  <div className="flex items-center justify-center gap-1.5 bg-[#FAF4EB] py-2 px-2.5 rounded-xl border border-[#EFE2D0]">
                    <Truck size={14} className="text-[#9A3A18]" />
                    <span>Fast Dispatch</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Shipping & Checkout Modal */}
      {checkoutOpen && (
        <div className="fixed inset-0 z-50 bg-[#2D1B16]/55 backdrop-blur-xs flex justify-center items-center p-3 sm:p-5 overflow-y-auto">
          <div className="bg-[#FFFFFF] border border-[#E8D9C7] rounded-[24px] w-full max-w-2xl p-5 sm:p-7 shadow-2xl space-y-5 my-auto max-h-[92vh] overflow-y-auto">
            <div className="flex justify-between items-start gap-3 pb-3.5 border-b border-[#F1E6D8]">
              <div>
                <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#9A3A18]">
                  {checkoutSource === "buyNow" ? "Express Checkout" : "Cart Checkout"}
                </span>
                <h2 className="text-[22px] sm:text-[24px] font-bold text-[#2D1B16] tracking-tight">
                  Shipping &amp; Order Details
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCheckoutModal}
                aria-label="Close checkout"
                className="p-2 rounded-xl bg-[#FAF4EB] text-[#5C4940] hover:text-[#2D1B16] cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {!authUser && (
              <div className="bg-[#FAF1E6] border border-[#E5CFBA] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-[13px] font-bold text-[#762B18]">
                    Sign in required to confirm your order
                  </p>
                  <p className="text-[12px] text-[#5C4940] mt-0.5">
                    Your selected items are saved safely and will be ready once you sign in.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => router.push("/login?redirect=/cart")}
                  className="px-5 py-2.5 rounded-full bg-[#8B3516] hover:bg-[#6E2810] text-[#FFFFFF] text-[12.5px] font-semibold shrink-0 cursor-pointer transition-colors"
                >
                  Sign In to Continue
                </button>
              </div>
            )}

            {/* Selected Items Recap */}
            <div className="bg-[#FAF4EB] border border-[#EFE2D0] rounded-2xl p-3.5 space-y-2.5 max-h-44 overflow-y-auto">
              {activeCheckoutItems.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between gap-3 text-[13px]">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-[#FFFFFF] border border-[#E8D9C7] shrink-0">
                      <Image
                        src={item.mainImage || "/nirvana-logo.avif"}
                        alt={item.name || "Product"}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-[#2D1B16] truncate">{item.name}</p>
                      <p className="text-[11.5px] text-[#6E5A4F]">
                        {item.selectedWeight} &times; {item.qty}
                      </p>
                    </div>
                  </div>
                  <span className="font-bold text-[#2D1B16] shrink-0">
                    ₹{calculateItemTotal(item).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <form onSubmit={handlePlaceOrder} className="space-y-4">
              <div className="grid grid-cols-1 min-[520px]:grid-cols-2 gap-3.5">
                <div className="space-y-1">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5C4940]">
                    Full Name
                  </label>
                  <div className="relative">
                    <UserRound size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9A7F6E]" />
                    <input
                      type="text"
                      value={shippingForm.customerName}
                      onChange={(e) =>
                        setShippingForm({ ...shippingForm, customerName: e.target.value })
                      }
                      placeholder="Receiver's full name"
                      className="w-full h-11 rounded-xl border border-[#E4D5C3] bg-[#FFFCF7] pl-10 pr-3 text-[13.5px] text-[#2D1B16] focus:border-[#8B3516] focus:bg-[#FFFFFF] outline-none"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5C4940]">
                    10-Digit Mobile
                  </label>
                  <div className="relative">
                    <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9A7F6E]" />
                    <input
                      type="tel"
                      value={shippingForm.phone}
                      onChange={(e) =>
                        setShippingForm({ ...shippingForm, phone: e.target.value })
                      }
                      placeholder="10 digit phone"
                      className="w-full h-11 rounded-xl border border-[#E4D5C3] bg-[#FFFCF7] pl-10 pr-3 text-[13.5px] text-[#2D1B16] focus:border-[#8B3516] focus:bg-[#FFFFFF] outline-none"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5C4940]">
                  Email Address
                </label>
                <div className="relative">
                  <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9A7F6E]" />
                  <input
                    type="email"
                    value={shippingForm.email}
                    onChange={(e) =>
                      setShippingForm({ ...shippingForm, email: e.target.value })
                    }
                    placeholder="email@example.com"
                    className="w-full h-11 rounded-xl border border-[#E4D5C3] bg-[#FFFCF7] pl-10 pr-3 text-[13.5px] text-[#2D1B16] focus:border-[#8B3516] focus:bg-[#FFFFFF] outline-none"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5C4940]">
                  Street Address &amp; Landmark
                </label>
                <div className="relative">
                  <MapPin size={15} className="absolute left-3.5 top-3.5 text-[#9A7F6E]" />
                  <textarea
                    rows={2}
                    value={shippingForm.address}
                    onChange={(e) =>
                      setShippingForm({ ...shippingForm, address: e.target.value })
                    }
                    placeholder="House / Flat No., Building, Street, Area"
                    className="w-full rounded-xl border border-[#E4D5C3] bg-[#FFFCF7] pl-10 pr-3 py-2.5 text-[13.5px] text-[#2D1B16] focus:border-[#8B3516] focus:bg-[#FFFFFF] outline-none resize-none"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 min-[480px]:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5C4940]">
                    City
                  </label>
                  <input
                    type="text"
                    value={shippingForm.city}
                    onChange={(e) =>
                      setShippingForm({ ...shippingForm, city: e.target.value })
                    }
                    placeholder="City"
                    className="w-full h-11 rounded-xl border border-[#E4D5C3] bg-[#FFFCF7] px-3 text-[13.5px] text-[#2D1B16] focus:border-[#8B3516] focus:bg-[#FFFFFF] outline-none"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5C4940]">
                    State
                  </label>
                  <input
                    type="text"
                    value={shippingForm.state}
                    onChange={(e) =>
                      setShippingForm({ ...shippingForm, state: e.target.value })
                    }
                    placeholder="State"
                    className="w-full h-11 rounded-xl border border-[#E4D5C3] bg-[#FFFCF7] px-3 text-[13.5px] text-[#2D1B16] focus:border-[#8B3516] focus:bg-[#FFFFFF] outline-none"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5C4940]">
                    Pincode
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    value={shippingForm.pincode}
                    onChange={(e) =>
                      setShippingForm({ ...shippingForm, pincode: e.target.value })
                    }
                    placeholder="6 digits"
                    className="w-full h-11 rounded-xl border border-[#E4D5C3] bg-[#FFFCF7] px-3 text-[13.5px] text-[#2D1B16] focus:border-[#8B3516] focus:bg-[#FFFFFF] outline-none"
                    required
                  />
                </div>
              </div>

              <div className="bg-[#E8F6EE]/70 border border-[#BDE2CB] rounded-xl px-4 py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-[13px] font-semibold text-[#175B34]">
                  <CheckCircle2 size={16} />
                  <span>Cash on Delivery (COD) • Free Shipping</span>
                </div>
                <span className="text-[16px] font-bold text-[#2D1B16]">
                  ₹{checkoutTotal.toFixed(2)}
                </span>
              </div>

              <div className="flex flex-col-reverse min-[480px]:flex-row items-center justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={closeCheckoutModal}
                  className="w-full min-[480px]:w-auto px-6 h-11 rounded-full bg-[#FAF4EB] hover:bg-[#F3E7D6] border border-[#E8D9C7] text-[13.5px] font-semibold text-[#2D1B16] cursor-pointer"
                >
                  Cancel
                </button>
                {authUser ? (
                  <button
                    type="submit"
                    disabled={placingOrder}
                    className="w-full min-[480px]:w-auto flex-1 min-[480px]:flex-none px-7 h-11 rounded-full bg-[#8B3516] hover:bg-[#6E2810] text-[#FFFFFF] text-[14px] font-semibold shadow-sm transition-colors disabled:opacity-60 cursor-pointer flex items-center justify-center gap-2"
                  >
                    {placingOrder ? "Placing Order..." : `Confirm Order (₹${Math.round(checkoutTotal)})`}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => router.push("/login?redirect=/cart")}
                    className="w-full min-[480px]:w-auto flex-1 min-[480px]:flex-none px-7 h-11 rounded-full bg-[#8B3516] hover:bg-[#6E2810] text-[#FFFFFF] text-[14px] font-semibold shadow-sm transition-colors cursor-pointer flex items-center justify-center gap-2"
                  >
                    Sign In &amp; Confirm Order (₹{Math.round(checkoutTotal)})
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
};

export default CartPage;
