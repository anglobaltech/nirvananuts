import { auth, db } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc, onSnapshot, setDoc } from "firebase/firestore";

const GUEST_CART_KEY = "nirvana_guest_cart";
export const GUEST_CART_EVENT = "nirvana-guest-cart-updated";

/**
 * Safely reads guest cart items from localStorage in browser environments.
 */
export function getGuestCart() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(GUEST_CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error("Failed to read guest cart:", err);
    return [];
  }
}

/**
 * Saves guest cart items to localStorage and notifies subscribers in the same tab.
 */
export function saveGuestCart(items) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(GUEST_CART_KEY, JSON.stringify(items || []));
    window.dispatchEvent(new Event(GUEST_CART_EVENT));
  } catch (err) {
    console.error("Failed to save guest cart:", err);
  }
}

/**
 * Clears guest cart items from localStorage.
 */
export function clearGuestCart() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(GUEST_CART_KEY);
    window.dispatchEvent(new Event(GUEST_CART_EVENT));
  } catch (err) {
    console.error("Failed to clear guest cart:", err);
  }
}

function upsertCartItem(existingItems, newItem) {
  const targetWeight = newItem.selectedWeight || "Default";
  const matchIndex = existingItems.findIndex(
    (entry) =>
      entry.docId === newItem.docId &&
      (entry.selectedWeight || "Default") === targetWeight
  );

  if (matchIndex > -1) {
    return existingItems.map((entry, idx) =>
      idx === matchIndex
        ? { ...entry, qty: Number(entry.qty || 0) + Number(newItem.qty || 1) }
        : entry
    );
  }
  return [...existingItems, newItem];
}

/**
 * Adds a product variant to Firestore cart when signed in, or guest localStorage otherwise.
 */
export async function addItemToCart(item) {
  const user = auth.currentUser;
  if (!user) {
    const current = getGuestCart();
    const updated = upsertCartItem(current, item);
    saveGuestCart(updated);
    return { mode: "guest", items: updated };
  }

  const cartRef = doc(db, "carts", user.uid);
  const cartSnap = await getDoc(cartRef);
  const existing = cartSnap.exists() ? cartSnap.data().items || [] : [];
  const updated = upsertCartItem(existing, item);
  await setDoc(cartRef, { items: updated }, { merge: true });
  return { mode: "user", items: updated };
}

/**
 * Merges any guest localStorage cart items into the signed-in user's Firestore cart.
 */
export async function mergeGuestCartToUser(uid) {
  if (!uid) return;
  const guestItems = getGuestCart();
  if (guestItems.length === 0) return;

  const cartRef = doc(db, "carts", uid);
  const cartSnap = await getDoc(cartRef);
  let merged = cartSnap.exists() ? cartSnap.data().items || [] : [];

  for (const gItem of guestItems) {
    merged = upsertCartItem(merged, gItem);
  }

  await setDoc(cartRef, { items: merged }, { merge: true });
  clearGuestCart();
}

/**
 * Subscribes to live total item quantity across both guest localStorage and signed-in Firestore carts.
 */
export function subscribeCartCount(callback) {
  let unsubCart = null;

  const emitGuestCount = () => {
    const items = getGuestCart();
    const qty = items.reduce((sum, item) => sum + (Number(item.qty) || 0), 0);
    callback(qty);
  };

  const handleStorage = (e) => {
    if (!auth.currentUser && (!e.key || e.key === GUEST_CART_KEY)) {
      emitGuestCount();
    }
  };

  const handleGuestEvent = () => {
    if (!auth.currentUser) {
      emitGuestCount();
    }
  };

  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
    window.addEventListener(GUEST_CART_EVENT, handleGuestEvent);
  }

  const unsubAuth = onAuthStateChanged(auth, (user) => {
    if (unsubCart) {
      unsubCart();
      unsubCart = null;
    }

    if (user) {
      unsubCart = onSnapshot(
        doc(db, "carts", user.uid),
        (docSnap) => {
          if (docSnap.exists()) {
            const items = docSnap.data().items || [];
            const qty = items.reduce((sum, item) => sum + (Number(item.qty) || 0), 0);
            callback(qty);
          } else {
            callback(0);
          }
        },
        () => callback(0)
      );
    } else {
      emitGuestCount();
    }
  });

  return () => {
    unsubAuth();
    if (unsubCart) unsubCart();
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener(GUEST_CART_EVENT, handleGuestEvent);
    }
  };
}
