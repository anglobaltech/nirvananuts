"use client";

import { useEffect, useState } from "react";
import { getOrders, updateOrder, deleteOrder } from "@/services/orderService";
import {
  Package,
  Trash2,
  ChevronRight,
  MapPin,
  Phone,
  PhoneCall,
} from "lucide-react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const allStatuses = [
    "Order Received",
    "Confirmed",
    "Packed",
    "Shipped",
    "Out for Delivery",
    "Delivered",
  ];

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const data = await getOrders();
      const sorted = (Array.isArray(data) ? [...data] : []).sort((a, b) => {
        const secA = a.createdAt?.seconds || (a.createdAt ? new Date(a.createdAt).getTime() / 1000 : 0);
        const secB = b.createdAt?.seconds || (b.createdAt ? new Date(b.createdAt).getTime() / 1000 : 0);
        return secB - secA;
      });
      setOrders(sorted);
    } catch (error) {
      console.error("Error fetching orders:", error);
      setOrders([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      await updateOrder(id, { status });
      toast.success(`Order status updated to ${status}`);
      fetchOrders();
    } catch (error) {
      toast.error("Failed to update order status");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteOrder(id);
      toast.success("Shipment record deleted successfully", {
        theme: "colored",
      });
      fetchOrders();
    } catch (error) {
      toast.error("Failed to delete shipment record", { theme: "colored" });
    }
  };

  const StatusSelector = ({ currentStatus, orderId, isMobile = false }) => {
    const colors = {
      Delivered: "bg-[#E8F6EE] text-[#175B34] border-[#BDE2CB]",
      "Order Received": "bg-[#FAF1E6] text-[#9A3A18] border-[#E5CFBA]",
      Confirmed: "bg-[#E6EFFA] text-[#1C4D7D] border-[#C8DCF2]",
      Packed: "bg-[#FDF3DF] text-[#9A5B13] border-[#EBD2A0]",
      Shipped: "bg-[#EEF0FA] text-[#3E427E] border-[#D3D7EF]",
      "Out for Delivery": "bg-[#E8F5FA] text-[#145B7A] border-[#C0E2EE]",
      Placed: "bg-[#FAF1E6] text-[#9A3A18] border-[#E5CFBA]",
      Accepted: "bg-[#E6EFFA] text-[#1C4D7D] border-[#C8DCF2]",
    };

    return (
      <div className={`relative ${isMobile ? "w-full" : "w-40"}`}>
        <select
          value={currentStatus}
          onChange={(e) => handleStatusChange(orderId, e.target.value)}
          aria-label="Order status"
          className={`w-full cursor-pointer appearance-none rounded-xl border px-3 py-2 pr-8 text-[11.5px] font-bold transition-colors focus:outline-none ${
            colors[currentStatus] ||
            "bg-[#FAF4EB] text-[#2D1B16] border-[#E8D9C7]"
          }`}
        >
          {allStatuses.map((status) => (
            <option
              key={status}
              value={status}
              className="bg-white text-[#2D1B16]"
            >
              {status}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2.5 opacity-70">
          <ChevronRight size={13} className="rotate-90 transform" />
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#2D1B16] font-sans py-6 sm:py-8 px-4 sm:px-6 lg:px-10">
      <ToastContainer
        position="top-right"
        autoClose={3000}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />

      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E8D9C7]">
          <div>
            <div className="inline-flex items-center gap-2 text-[#9A3A18] mb-1.5">
              <Package size={15} />
              <span className="text-[11px] font-bold uppercase tracking-[0.18em]">
                Order Management
              </span>
            </div>
            <h1 className="text-[28px] sm:text-[36px] font-bold tracking-tight text-[#2D1B16] leading-tight">
              Order <span className="text-[#9A3A18]">Registry</span>
            </h1>
          </div>

          <span className="px-4 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E8D9C7] text-[12.5px] font-bold text-[#2D1B16] w-fit">
            Total Orders: <span className="text-[#9A3A18]">{orders.length}</span>
          </span>
        </header>

        {loading ? (
          <div className="flex flex-col items-center justify-center h-64 space-y-3">
            <div className="w-9 h-9 border-3 border-[#8B3516]/25 border-t-[#8B3516] rounded-full animate-spin" />
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#75665D]">
              Loading Orders...
            </p>
          </div>
        ) : (
          <>
            {/* DESKTOP TABLE */}
            <div className="hidden xl:block bg-[#FFFFFF] rounded-[24px] border border-[#E8D9C7] shadow-[0_8px_24px_rgba(45,27,22,0.04)] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#FAF4EB] border-b border-[#E8D9C7]">
                      <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                        Order ID
                      </th>
                      <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                        Customer
                      </th>
                      <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                        Phone
                      </th>
                      <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                        Delivery Address
                      </th>
                      <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                        Products
                      </th>
                      <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                        Total
                      </th>
                      <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                        Status
                      </th>
                      <th className="px-5 py-4 text-right text-[11px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1E6D8]">
                    {orders.length === 0 ? (
                      <tr>
                        <td
                          colSpan="8"
                          className="p-16 text-center text-[#75665D] font-medium"
                        >
                          No Orders Found
                        </td>
                      </tr>
                    ) : (
                      orders.map((order) => (
                        <tr
                          key={order.id}
                          className="hover:bg-[#FFFCF7] transition-colors"
                        >
                          <td className="px-5 py-4 font-mono text-[12px] font-semibold text-[#6E5A4F]">
                            #{order.orderId || order.id.slice(0, 8)}
                          </td>
                          <td className="px-5 py-4">
                            <p className="font-bold text-[13.5px] text-[#2D1B16]">
                              {order.customerName}
                            </p>
                            <p className="text-[11.5px] text-[#75665D]">
                              {order.email}
                            </p>
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-1.5 text-[12.5px] font-medium text-[#2D1B16]">
                              <PhoneCall
                                size={13}
                                className="text-[#9A3A18] shrink-0"
                              />
                              <span>
                                {order.phone || order.address?.phone || "N/A"}
                              </span>
                            </div>
                          </td>
                          <td className="px-5 py-4">
                            <p className="text-[12px] leading-relaxed max-w-[190px] text-[#5C4940]">
                              {order.address &&
                              typeof order.address === "object"
                                ? `${order.address.address}, ${order.address.city}`
                                : "N/A"}
                            </p>
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex -space-x-2">
                              {(order.products || []).map((prod, idx) => (
                                <img
                                  key={idx}
                                  src={prod.mainImage || "/nirvana-logo.avif"}
                                  alt={prod.name || "Product"}
                                  className="w-9 h-9 rounded-full border-2 border-[#FFFFFF] object-cover shadow-2xs"
                                  title={prod.name}
                                />
                              ))}
                            </div>
                          </td>
                          <td className="px-5 py-4 font-bold text-[15px] text-[#9A3A18]">
                            ₹{order.totalAmount}
                          </td>
                          <td className="px-5 py-4">
                            <StatusSelector
                              currentStatus={order.status}
                              orderId={order.id}
                            />
                          </td>
                          <td className="px-5 py-4 text-right">
                            <button
                              type="button"
                              onClick={() => handleDelete(order.id)}
                              className="cursor-pointer p-2 text-[#8E7769] hover:text-[#DC2626] hover:bg-[#FEF2F2] rounded-xl transition-colors"
                              aria-label="Delete order"
                            >
                              <Trash2 size={16} />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* MOBILE & TABLET CARDS */}
            <div className="grid gap-4 xl:hidden">
              {orders.length === 0 ? (
                <div className="bg-[#FFFFFF] border border-[#E8D9C7] rounded-2xl p-12 text-center text-[#75665D] font-medium">
                  No Orders Found
                </div>
              ) : (
                orders.map((order) => (
                  <div
                    key={order.id}
                    className="bg-[#FFFFFF] rounded-2xl p-5 border border-[#E8D9C7] shadow-2xs space-y-4"
                  >
                    <div className="flex justify-between items-start gap-3">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#9A3A18]">
                          Ref #{order.orderId || order.id.slice(0, 6)}
                        </p>
                        <h3 className="text-[18px] font-bold text-[#2D1B16] mt-0.5">
                          {order.customerName}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleDelete(order.id)}
                        className="p-2 cursor-pointer bg-[#FEF2F2] text-[#B91C1C] border border-[#FECACA] rounded-xl hover:bg-[#DC2626] hover:text-white transition-colors"
                        aria-label="Delete order"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>

                    <div className="space-y-2 border-y border-[#F1E6D8] py-3.5 text-[12.5px] text-[#5C4940]">
                      <div className="flex items-center gap-2 font-medium text-[#2D1B16]">
                        <Phone size={14} className="text-[#9A3A18]" />
                        <span>{order.phone || order.address?.phone || "No Phone Provided"}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin
                          size={14}
                          className="text-[#9A3A18] mt-0.5 shrink-0"
                        />
                        <span className="leading-relaxed">
                          {order.address
                            ? `${order.address.address || ""}, ${
                                order.address.city || ""
                              }`
                            : "Address Not Available"}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      {(order.products || []).map((prod, idx) => (
                        <div
                          key={idx}
                          className="flex justify-between items-center gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <img
                              src={prod.mainImage || "/nirvana-logo.avif"}
                              alt={prod.name}
                              className="w-11 h-11 rounded-xl object-cover border border-[#E8D9C7]"
                            />
                            <div className="min-w-0">
                              <p className="text-[13px] font-bold text-[#2D1B16] truncate">
                                {prod.name}
                              </p>
                              <p className="text-[11px] text-[#75665D]">
                                {prod.selectedWeight ? `${prod.selectedWeight} • ` : ""}Qty: {prod.qty}
                              </p>
                            </div>
                          </div>
                          <p className="text-[13.5px] font-bold text-[#2D1B16]">
                            ₹{prod.price}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-[#F1E6D8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#75665D] block">
                          Total Amount
                        </span>
                        <span className="text-[20px] font-bold text-[#9A3A18]">
                          ₹{order.totalAmount}
                        </span>
                      </div>

                      <div className="sm:w-48">
                        <StatusSelector
                          currentStatus={order.status}
                          orderId={order.id}
                          isMobile={true}
                        />
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
