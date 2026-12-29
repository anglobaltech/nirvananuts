"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { auth, db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import { getUserOrders } from "@/customerService/orderServiceCustomer";
import {
  UserRound,
  MapPin,
  Mail,
  Phone,
  Package,
  LogOut,
  ChevronRight,
  Clock,
  CheckCircle2,
  Truck,
  ShoppingCart,
  Heart,
  ShoppingBag,
} from "lucide-react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Image from "next/image";
import Link from "next/link";

export default function CustomerDashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubAuth = auth.onAuthStateChanged(async (currentUser) => {
      if (!currentUser) {
        router.replace("/login");
        return;
      }
      setUser(currentUser);

      try {
        const userDoc = await getDoc(doc(db, "users", currentUser.uid));
        if (userDoc.exists()) {
          setUserData(userDoc.data());
        } else {
          setUserData({
            fullName:
              currentUser.displayName ||
              currentUser.email?.split("@")[0] ||
              "Valued Customer",
            email: currentUser.email || "",
            role: "customer",
          });
        }

        const userOrders = await getUserOrders(currentUser.uid);
        setOrders(userOrders || []);
      } catch (error) {
        console.error("Dashboard error:", error);
      }

      setLoading(false);
    });

    return () => unsubAuth();
  }, [router]);

  const handleLogout = async () => {
    try {
      await auth.signOut();
      toast.success("Signed out successfully");
      router.replace("/login");
    } catch (error) {
      toast.error("Failed to sign out");
    }
  };

  if (loading) {
    return (
      <div className="min-h-[75vh] bg-[#FFF8EF] flex flex-col items-center justify-center gap-3">
        <div className="w-10 h-10 border-3 border-[#8B3516]/25 border-t-[#8B3516] rounded-full animate-spin" />
        <p className="text-xs font-bold uppercase tracking-widest text-[#75665D]">
          Loading Your Account
        </p>
      </div>
    );
  }

  if (!userData) {
    return (
      <div className="min-h-[75vh] bg-[#FFF8EF] flex flex-col items-center justify-center gap-4 px-4">
        <div className="bg-[#FFFFFF] border border-[#E8D9C7] rounded-2xl p-8 text-center max-w-sm w-full shadow-sm">
          <p className="text-sm font-bold text-[#9A3A18] mb-3">
            Profile Not Found
          </p>
          <button
            onClick={handleLogout}
            className="px-6 py-2.5 bg-[#8B3516] hover:bg-[#6E2810] text-white text-xs font-semibold rounded-full transition-colors cursor-pointer"
          >
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  const name =
    userData.fullName ||
    userData.name ||
    userData.displayName ||
    "Valued Customer";
  const addressParts = [
    userData.street,
    userData.city,
    userData.state,
    userData.pincode,
  ]
    .filter(Boolean)
    .join(", ");

  const getStatusBadge = (status) => {
    if (status === "Delivered") {
      return {
        bg: "bg-[#E8F6EE] border-[#BDE2CB] text-[#175B34]",
        icon: <CheckCircle2 size={14} className="text-[#1C6E3F]" />,
      };
    }
    if (status === "Out for Delivery" || status === "Shipped") {
      return {
        bg: "bg-[#FDF3DF] border-[#EBD2A0] text-[#9A4818]",
        icon: <Truck size={14} className="text-[#B45309]" />,
      };
    }
    return {
      bg: "bg-[#FAF1E6] border-[#E5CFBA] text-[#7A3419]",
      icon: <Clock size={14} className="text-[#9A3A18]" />,
    };
  };

  return (
    <main className="min-h-screen bg-[#FFF8EF] text-[#2D1B16] font-sans py-8 sm:py-10 px-4 sm:px-6 lg:px-8">
      <ToastContainer position="top-right" autoClose={3000} />

      <div className="max-w-7xl mx-auto">
        {/* Account Banner Header */}
        <header className="bg-[#FFFFFF] border border-[#E8D9C7] rounded-[24px] p-5 sm:p-7 shadow-[0_8px_24px_rgba(45,27,22,0.04)] flex flex-col md:flex-row md:items-center justify-between gap-5 mb-7">
          <div className="flex items-center gap-4">
            <div className="relative shrink-0">
              {userData.photoURL ? (
                <img
                  src={userData.photoURL}
                  alt={name}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border border-[#E8D9C7] shadow-xs"
                />
              ) : (
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#3D1608] text-[#FFF8EF] flex items-center justify-center text-2xl sm:text-3xl font-bold shadow-xs">
                  {name.charAt(0).toUpperCase()}
                </div>
              )}
              <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-[#1C6E3F] border-2 border-[#FFFFFF] rounded-full" />
            </div>

            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FAF1E6] border border-[#E5CFBA] text-[10.5px] font-bold uppercase tracking-wider text-[#9A3A18] mb-1.5">
                <UserRound size={11} />
                <span>Customer Account</span>
              </div>
              <h1 className="text-[24px] sm:text-[32px] font-bold tracking-tight text-[#2D1B16] leading-tight">
                Welcome back,{" "}
                <span className="text-[#9A3A18]">{name.split(" ")[0]}</span>
              </h1>
              <p className="text-[13px] text-[#6E5A4F] mt-0.5">
                Manage your personal details, shipping address, and recent orders.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/cart"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FAF4EB] hover:bg-[#F3E7D6] border border-[#E8D9C7] text-[13px] font-semibold text-[#2D1B16] transition-colors"
            >
              <ShoppingCart size={15} className="text-[#9A3A18]" />
              <span>Cart</span>
            </Link>
            <Link
              href="/wishlist"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FAF4EB] hover:bg-[#F3E7D6] border border-[#E8D9C7] text-[13px] font-semibold text-[#2D1B16] transition-colors"
            >
              <Heart size={15} className="text-[#9A3A18]" />
              <span>Wishlist</span>
            </Link>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FEF2F2] hover:bg-[#DC2626] border border-[#FECACA] hover:border-[#DC2626] text-[13px] font-semibold text-[#B91C1C] hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              <LogOut size={15} />
              <span>Sign Out</span>
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Profile Details & Quick Navigation */}
          <div className="lg:col-span-4 space-y-5">
            <div className="bg-[#FFFFFF] border border-[#E8D9C7] p-5 sm:p-6 rounded-[24px] shadow-[0_8px_24px_rgba(45,27,22,0.04)]">
              <h2 className="text-[16px] font-bold text-[#2D1B16] pb-3.5 border-b border-[#F1E6D8] mb-4">
                Profile Information
              </h2>

              <div className="space-y-3">
                <div className="flex items-center gap-3.5 bg-[#FAF4EB] p-3.5 rounded-xl border border-[#EFE2D0]">
                  <div className="w-9 h-9 rounded-lg bg-[#FFFFFF] border border-[#E8D9C7] flex items-center justify-center shrink-0">
                    <UserRound size={15} className="text-[#9A3A18]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#8E6F5E]">
                      Full Name
                    </p>
                    <p className="text-[13.5px] font-semibold text-[#2D1B16] truncate">
                      {name}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 bg-[#FAF4EB] p-3.5 rounded-xl border border-[#EFE2D0]">
                  <div className="w-9 h-9 rounded-lg bg-[#FFFFFF] border border-[#E8D9C7] flex items-center justify-center shrink-0">
                    <Mail size={15} className="text-[#9A3A18]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#8E6F5E]">
                      Email
                    </p>
                    <p className="text-[13.5px] font-semibold text-[#2D1B16] truncate">
                      {userData.email || "—"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 bg-[#FAF4EB] p-3.5 rounded-xl border border-[#EFE2D0]">
                  <div className="w-9 h-9 rounded-lg bg-[#FFFFFF] border border-[#E8D9C7] flex items-center justify-center shrink-0">
                    <Phone size={15} className="text-[#9A3A18]" />
                  </div>
                  <div>
                    <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#8E6F5E]">
                      Mobile
                    </p>
                    <p className="text-[13.5px] font-semibold text-[#2D1B16]">
                      {userData.phone || userData.mobile || "—"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 bg-[#FAF4EB] p-3.5 rounded-xl border border-[#EFE2D0]">
                  <div className="w-9 h-9 rounded-lg bg-[#FFFFFF] border border-[#E8D9C7] flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin size={15} className="text-[#9A3A18]" />
                  </div>
                  <div>
                    <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#8E6F5E]">
                      Shipping Address
                    </p>
                    <p className="text-[13px] text-[#5C4940] leading-relaxed mt-0.5">
                      {addressParts || "No shipping address saved yet."}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links Cocoa Card */}
            <div
              className="rounded-[24px] p-5 sm:p-6 text-[#FFF8EF] border border-[#F6BD35]/20 shadow-md"
              style={{
                background:
                  "linear-gradient(155deg, #3D1608 0%, #2C0F04 100%)",
              }}
            >
              <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F6BD35] mb-3.5">
                Quick Shortcuts
              </h3>
              <div className="space-y-2">
                <Link
                  href="/cart"
                  className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#FFFFFF]/8 hover:bg-[#FFFFFF]/15 transition-colors group"
                >
                  <span className="text-[13.5px] font-medium flex items-center gap-2.5">
                    <ShoppingCart size={15} className="text-[#F6BD35]" />
                    <span>My Shopping Cart</span>
                  </span>
                  <ChevronRight
                    size={15}
                    className="text-[#F6BD35] group-hover:translate-x-1 transition-transform"
                  />
                </Link>
                <Link
                  href="/wishlist"
                  className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#FFFFFF]/8 hover:bg-[#FFFFFF]/15 transition-colors group"
                >
                  <span className="text-[13.5px] font-medium flex items-center gap-2.5">
                    <Heart size={15} className="text-[#F6BD35]" />
                    <span>Saved Wishlist</span>
                  </span>
                  <ChevronRight
                    size={15}
                    className="text-[#F6BD35] group-hover:translate-x-1 transition-transform"
                  />
                </Link>
                <Link
                  href="/"
                  className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#FFFFFF]/8 hover:bg-[#FFFFFF]/15 transition-colors group"
                >
                  <span className="text-[13.5px] font-medium flex items-center gap-2.5">
                    <ShoppingBag size={15} className="text-[#F6BD35]" />
                    <span>Continue Shopping</span>
                  </span>
                  <ChevronRight
                    size={15}
                    className="text-[#F6BD35] group-hover:translate-x-1 transition-transform"
                  />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Order History */}
          <div className="lg:col-span-8">
            <div className="bg-[#FFFFFF] border border-[#E8D9C7] p-5 sm:p-7 rounded-[24px] shadow-[0_8px_24px_rgba(45,27,22,0.04)]">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#F1E6D8] mb-5">
                <div>
                  <h2 className="text-[20px] sm:text-[22px] font-bold text-[#2D1B16] tracking-tight">
                    Order History
                  </h2>
                  <p className="text-[12.5px] text-[#6E5A4F]">
                    Track current shipments and review previous purchases.
                  </p>
                </div>
                <span className="px-3.5 py-1.5 rounded-full bg-[#FAF1E6] border border-[#E5CFBA] text-[#9A3A18] text-[12px] font-bold shrink-0">
                  {orders.length} {orders.length === 1 ? "Order" : "Orders"}
                </span>
              </div>

              {orders.length === 0 ? (
                <div className="text-center py-14 px-4 bg-[#FAF4EB] rounded-2xl border border-[#EFE2D0]">
                  <div className="w-14 h-14 bg-[#FFFFFF] border border-[#E8D9C7] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-2xs">
                    <Package size={24} className="text-[#9A3A18]" />
                  </div>
                  <h3 className="text-[18px] font-bold text-[#2D1B16] mb-1.5">
                    No Orders Yet
                  </h3>
                  <p className="text-[13.5px] text-[#6E5A4F] max-w-sm mx-auto mb-5">
                    Looks like you haven&apos;t placed your first order yet.
                    Explore our roasted makhana selection!
                  </p>
                  <Link href="/">
                    <button className="px-6 py-2.5 bg-[#8B3516] hover:bg-[#6E2810] text-[#FFFFFF] text-[13px] font-semibold rounded-full transition-colors cursor-pointer">
                      Explore Products
                    </button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => {
                    const date = order.createdAt?.toDate
                      ? order.createdAt.toDate().toLocaleDateString("en-IN", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })
                      : "Recent";
                    const badge = getStatusBadge(order.status);

                    return (
                      <div
                        key={order.id}
                        className="bg-[#FFFCF7] rounded-2xl p-4 sm:p-5 border border-[#E8D9C7] hover:border-[#D4B89B] transition-colors"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-[#EFE2D0] mb-4">
                          <div>
                            <p className="text-[11px] font-bold uppercase tracking-wider text-[#9A3A18]">
                              Order #{order.id.slice(-8).toUpperCase()}
                            </p>
                            <p className="text-[13px] font-medium text-[#5C4940] mt-0.5">
                              Placed on {date}
                            </p>
                          </div>

                          <div
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[12px] font-bold ${badge.bg}`}
                          >
                            {badge.icon}
                            <span>{order.status || "Pending"}</span>
                          </div>
                        </div>

                        <div className="space-y-3 mb-4">
                          {order.products?.map((prod, idx) => (
                            <div
                              key={idx}
                              className="flex items-center gap-3.5"
                            >
                              <div className="w-14 h-14 rounded-xl bg-[#FFFFFF] border border-[#E8D9C7] relative overflow-hidden shrink-0">
                                <Image
                                  src={
                                    prod.mainImage ||
                                    prod.image ||
                                    "/nirvana-logo.avif"
                                  }
                                  alt={prod.name || "Product"}
                                  fill
                                  className="object-cover"
                                />
                              </div>
                              <div className="flex-1 min-w-0">
                                <h4 className="text-[14px] font-bold text-[#2D1B16] truncate">
                                  {prod.name || prod.title}
                                </h4>
                                <p className="text-[12px] text-[#6E5A4F] mt-0.5">
                                  {prod.selectedWeight || "Standard"} &times;{" "}
                                  {prod.qty}
                                </p>
                              </div>
                              <div className="text-right shrink-0">
                                <p className="text-[14px] font-bold text-[#2D1B16]">
                                  ₹{prod.price}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FAF1E6] px-4 py-3 rounded-xl border border-[#EFE2D0]">
                          <div className="flex items-center gap-2 text-[12.5px]">
                            <span className="font-semibold text-[#6E5A4F]">
                              Payment:
                            </span>
                            <span className="font-bold text-[#2D1B16] uppercase">
                              {order.payment || "COD"}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-[12.5px] font-semibold text-[#6E5A4F]">
                              Total:
                            </span>
                            <span className="text-[18px] font-bold text-[#9A3A18]">
                              ₹{order.totalAmount}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
