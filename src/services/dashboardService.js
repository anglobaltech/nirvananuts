"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { hasProductStock } from "@/lib/storefrontCatalog";

export const useDashboard = () => {
  const [data, setData] = useState({
    totalSales: 0,
    orders: 0,
    customers: 0,
    products: 0,
    outOfStockProducts: 0,
    salesData: [],
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // PRODUCTS - Real-time count of inventory items & out-of-stock count
    const unsubProducts = onSnapshot(collection(db, "products"), (snap) => {
      let outOfStockCount = 0;
      snap.forEach((d) => {
        if (!hasProductStock(d.data())) {
          outOfStockCount += 1;
        }
      });
      setData((prev) => ({
        ...prev,
        products: snap.size,
        outOfStockProducts: outOfStockCount,
      }));
    });

    // CUSTOMERS - Real-time count of users with role 'customer'
    const customerQuery = query(
      collection(db, "users"),
      where("role", "==", "customer")
    );

    const unsubCustomers = onSnapshot(customerQuery, (snap) => {
      setData((prev) => ({
        ...prev,
        customers: snap.size,
      }));
    });

    // ORDERS & REVENUE ANALYTICS
    const unsubOrders = onSnapshot(collection(db, "orders"), (snap) => {
      let totalSales = 0;
      const monthlySales = {};

      snap.forEach((docSnap) => {
        const order = docSnap.data();
        const amount = Number(order.totalAmount || order.amount || 0);
        totalSales += amount;

        let date;
        if (order?.createdAt?.toDate) {
          date = order.createdAt.toDate();
        } else if (order?.createdAt?.seconds) {
          date = new Date(order.createdAt.seconds * 1000);
        } else if (order?.createdAt) {
          const parsed = new Date(order.createdAt);
          date = Number.isNaN(parsed.getTime()) ? new Date() : parsed;
        } else {
          date = new Date();
        }

        const month = date.toLocaleString("en-US", { month: "short" });
        monthlySales[month] = (monthlySales[month] || 0) + amount;
      });

      const monthOrder = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ];

      const salesData = monthOrder.map((m) => ({
        name: m,
        sales: monthlySales[m] || 0,
      }));

      setData((prev) => ({
        ...prev,
        totalSales,
        orders: snap.size,
        salesData,
      }));

      setLoading(false);
    });

    return () => {
      unsubProducts();
      unsubCustomers();
      unsubOrders();
    };
  }, []);

  return { ...data, loading };
};