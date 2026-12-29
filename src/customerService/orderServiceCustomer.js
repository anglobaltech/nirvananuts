import { db } from "@/lib/firebase";

import {
  collection,
  query,
  where,
  getDocs,
} from "firebase/firestore";

export const getUserOrders = async (userId) => {
  try {
    const q = query(
      collection(db, "orders"),
      where("userId", "==", userId)
    );

    const snapshot = await getDocs(q);

    const list = snapshot.docs.map((doc) => {
      const data = doc.data();

      return {
        id: doc.id,
        orderId: data.orderId || "",
        customerName: data.customerName || "",
        email: data.email || "",
        phone: data.phone || "",
        address: data.address || {},
        products: data.products || [],
        totalAmount: data.totalAmount || 0,
        totalItems: data.totalItems || 0,
        payment: data.payment || "COD",
        status: data.status || "Order Received",
        createdAt: data.createdAt || null,
      };
    });

    list.sort((a, b) => {
      const secA = a.createdAt?.seconds || (a.createdAt ? new Date(a.createdAt).getTime() / 1000 : 0);
      const secB = b.createdAt?.seconds || (b.createdAt ? new Date(b.createdAt).getTime() / 1000 : 0);
      return secB - secA;
    });

    return list;
  } catch (error) {
    console.error("Order Fetch Error:", error);
    return [];
  }
};