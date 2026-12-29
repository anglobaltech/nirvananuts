
import { collection, addDoc, getDocs, serverTimestamp } from "firebase/firestore";
import { db, auth } from "@/lib/firebase";
import { generateOrderId } from "../services/generateOrderId";

export const createOrder = async (order) => {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("Please log in to place an order.");
  }

  const customOrderId = await generateOrderId();

  const docRef = await addDoc(collection(db, "orders"), {
    ...order,
    orderId: customOrderId,
    userId: user.uid,
    createdAt: serverTimestamp(),
    status: order.status || "Order Received",
    payment: order.payment || "COD",
  });

  return { id: docRef.id, orderId: customOrderId };
};

export const getOrders = async () => {
  const snapshot = await getDocs(collection(db, "orders"));

  return snapshot.docs.map((doc) => ({
    id: doc.data().orderId || doc.id,
    ...doc.data(),
  }));
};