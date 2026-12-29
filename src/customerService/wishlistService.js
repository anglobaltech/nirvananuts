import { db, auth } from "@/lib/firebase";
import {
  doc,
  onSnapshot,
  setDoc,
  getDoc,
} from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";

const GUEST_WISHLIST_KEY = "nirvana_guest_wishlist";
export const GUEST_WISHLIST_EVENT = "nirvana-guest-wishlist-updated";

export function getGuestWishlist() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(GUEST_WISHLIST_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error("Failed to read guest wishlist:", err);
    return [];
  }
}

export function saveGuestWishlist(items) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(GUEST_WISHLIST_KEY, JSON.stringify(items || []));
    window.dispatchEvent(new Event(GUEST_WISHLIST_EVENT));
  } catch (err) {
    console.error("Failed to save guest wishlist:", err);
  }
}

export function clearGuestWishlist() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(GUEST_WISHLIST_KEY);
    window.dispatchEvent(new Event(GUEST_WISHLIST_EVENT));
  } catch (err) {
    console.error("Failed to clear guest wishlist:", err);
  }
}

export async function mergeGuestWishlistToUser(uid) {
  if (!uid) return;
  const guestItems = getGuestWishlist();
  if (guestItems.length === 0) return;

  const ref = doc(db, "wishlists", uid);
  const snap = await getDoc(ref);
  const existing = snap.exists() ? snap.data().items || [] : [];
  const merged = [...existing];

  for (const gItem of guestItems) {
    const gId = String(gItem.id || gItem.docId || "");
    const exists = merged.some(
      (item) => String(item.id || item.docId || "") === gId
    );
    if (!exists) merged.push(gItem);
  }

  await setDoc(ref, { items: merged }, { merge: true });
  clearGuestWishlist();
}

// Get wishlist items for a user
export const getWishlist = async (userId) => {
  if (!userId) return getGuestWishlist();
  try {
    const ref = doc(db, "wishlists", userId);
    const snap = await getDoc(ref);

    if (snap.exists()) {
      return snap.data().items || [];
    } else {
      return [];
    }
  } catch (error) {
    console.error("Wishlist fetch error:", error);
    return [];
  }
};

export const subscribeWishlist = (callback, errorCallback) => {
  let unsubscribeSnapshot = null;

  const emitGuestWishlist = () => {
    callback(getGuestWishlist());
  };

  const handleStorage = (e) => {
    if (!auth.currentUser && (!e.key || e.key === GUEST_WISHLIST_KEY)) {
      emitGuestWishlist();
    }
  };

  const handleGuestEvent = () => {
    if (!auth.currentUser) {
      emitGuestWishlist();
    }
  };

  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
    window.addEventListener(GUEST_WISHLIST_EVENT, handleGuestEvent);
  }

  const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
    if (unsubscribeSnapshot) {
      unsubscribeSnapshot();
      unsubscribeSnapshot = null;
    }

    if (!user) {
      emitGuestWishlist();
      return;
    }

    const ref = doc(db, "wishlists", user.uid);

    unsubscribeSnapshot = onSnapshot(
      ref,
      (snap) => {
        if (snap.exists()) {
          callback(snap.data().items || []);
        } else {
          callback([]);
        }
      },
      (error) => {
        console.error(error);
        if (errorCallback) errorCallback(error);
      }
    );
  });

  return () => {
    unsubscribeAuth();

    if (unsubscribeSnapshot) {
      unsubscribeSnapshot();
      unsubscribeSnapshot = null;
    }
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener(GUEST_WISHLIST_EVENT, handleGuestEvent);
    }
  };
};

// Add to wishlist (works for both signed-in and guest users)
export const addToWishlist = async (product) => {
  const wishlistItem = {
    id: product.id,
    docId: product.docId || product.id,
    title: product.title,
    description: product.description || "",
    image: product.image,
    variants: product.variants || [],
    tieredDiscounts:
      product.tieredDiscounts ||
      product.buyMoreSaveMore ||
      [],
    stock: product.stock ?? true,
    rating: product.rating ?? 4,
    price: Number(product.price || 0),
  };

  const user = auth.currentUser;

  if (!user) {
    const items = getGuestWishlist();
    const targetId = String(wishlistItem.id || "");
    const already = items.some(
      (i) => String(i.id || i.docId || "") === targetId
    );
    if (!already) {
      saveGuestWishlist([...items, wishlistItem]);
    }
    return;
  }

  try {
    const ref = doc(db, "wishlists", user.uid);
    const snap = await getDoc(ref);

    if (snap.exists()) {
      const items = snap.data().items || [];
      const already = items.find(
        (i) => String(i.id || i.docId || "") === String(wishlistItem.id || "")
      );
      if (already) return;

      await setDoc(ref, { items: [...items, wishlistItem] }, { merge: true });
    } else {
      await setDoc(ref, { items: [wishlistItem] });
    }
  } catch (error) {
    console.error("Wishlist Error:", error);
  }
};

// Remove from wishlist (works for both signed-in and guest users)
export const removeFromWishlist = async (id) => {
  const user = auth.currentUser;

  if (!user) {
    const items = getGuestWishlist();
    const updated = items.filter(
      (item) =>
        String(item.id || "") !== String(id) &&
        String(item.docId || "") !== String(id)
    );
    saveGuestWishlist(updated);
    return;
  }

  try {
    const ref = doc(db, "wishlists", user.uid);
    const snap = await getDoc(ref);

    if (!snap.exists()) return;

    const items = snap.data().items || [];

    const updated = items.filter(
      (item) =>
        String(item.id || "") !== String(id) &&
        String(item.docId || "") !== String(id)
    );

    await setDoc(ref, { items: updated }, { merge: true });
  } catch (error) {
    console.error("Wishlist remove error:", error);
  }
};
