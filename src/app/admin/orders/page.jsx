"use client";

import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { updateOrder, deleteOrder } from "@/services/orderService";
import {
  Package,
  Trash2,
  ChevronRight,
  MapPin,
  Phone,
  PhoneCall,
  Search,
  Filter,
  Eye,
  X,
  Mail,
} from "lucide-react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const allStatuses = [
    "Order Received",
    "Confirmed",
    "Packed",
    "Shipped",
    "Out for Delivery",
    "Delivered",
  ];

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "orders"),
      (snapshot) => {
        const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
        list.sort((a, b) => {
          const secA =
            a.createdAt?.seconds ||
            (a.createdAt ? new Date(a.createdAt).getTime() / 1000 : 0);
          const secB =
            b.createdAt?.seconds ||
            (b.createdAt ? new Date(b.createdAt).getTime() / 1000 : 0);
          return secB - secA;
        });
        setOrders(list);
        setSelectedOrder((prev) =>
          prev ? list.find((item) => item.id === prev.id) || null : null
        );
        setLoading(false);
      },
      (error) => {
        console.error("Error subscribing to orders:", error);
        toast.error("Unable to load orders");
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      await updateOrder(id, { status });
      toast.success(`Order status updated to ${status}`);
    } catch (error) {
      toast.error("Failed to update order status");
    }
  };

  const confirmDeleteOrder = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteOrder(deleteTarget.id);
      toast.success("Order deleted successfully");
      setDeleteTarget(null);
      if (selectedOrder?.id === deleteTarget.id) {
        setSelectedOrder(null);
      }
    } catch (error) {
      toast.error("Failed to delete order");
    } finally {
      setDeleting(false);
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
      <div className={`relative ${isMobile ? "w-full" : "w-36"}`}>
        <select
          value={currentStatus}
          onChange={(e) => handleStatusChange(orderId, e.target.value)}
          aria-label="Order status"
          className={`w-full cursor-pointer appearance-none rounded-lg border px-2.5 py-1.5 pr-7 text-[11px] font-bold transition-colors focus:outline-none ${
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
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2 opacity-70">
          <ChevronRight size={12} className="rotate-90 transform" />
        </div>
      </div>
    );
  };

  const filteredOrders = orders.filter((order) => {
    if (statusFilter !== "all" && order.status !== statusFilter) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    const oid = (order.orderId || order.id || "").toLowerCase();
    const cname = (order.customerName || "").toLowerCase();
    const email = (order.email || "").toLowerCase();
    const phone = String(order.phone || order.address?.phone || "").toLowerCase();
    return oid.includes(q) || cname.includes(q) || email.includes(q) || phone.includes(q);
  });

  return (
    <div className="bg-[#FAF6F0] text-[#2D1B16] font-sans py-4 lg:py-5 px-4 lg:px-6">
      <ToastContainer
        position="top-right"
        autoClose={3000}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />

      <div className="max-w-7xl mx-auto space-y-4 lg:space-y-5">
        {/* Header */}
        <header className="flex flex-col xl:flex-row xl:items-end justify-between gap-3 pb-3.5 border-b border-[#E8D9C7]">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[#9A3A18] mb-0.5">
              <Package size={14} />
              <span className="text-[10.5px] font-bold uppercase tracking-[0.16em]">
                Order Management
              </span>
            </div>
            <h1 className="text-[22px] lg:text-[26px] font-bold tracking-tight text-[#2D1B16] leading-tight">
              Order <span className="text-[#9A3A18]">Registry</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[180px] lg:w-60">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8E6F5E]"
              />
              <input
                type="text"
                placeholder="Search ID, name or phone..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full h-9 bg-[#FFFFFF] border border-[#E4D5C3] pl-9 pr-3 rounded-xl text-[12.5px] text-[#2D1B16] placeholder:text-[#A49084] outline-none focus:border-[#8B3516] transition-colors"
              />
            </div>

            <div className="relative">
              <Filter
                size={13}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8E6F5E] pointer-events-none"
              />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filter by status"
                className="appearance-none h-9 bg-[#FFFFFF] border border-[#E4D5C3] pl-8 pr-7 rounded-xl text-[12px] font-bold text-[#2D1B16] outline-none cursor-pointer focus:border-[#8B3516]"
              >
                <option value="all">All Statuses</option>
                {allStatuses.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <span className="px-3 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E8D9C7] text-[12px] font-bold text-[#2D1B16] shrink-0">
              Orders: <span className="text-[#9A3A18]">{filteredOrders.length}</span>
            </span>
          </div>
        </header>

        {loading ? (
          <div className="flex flex-col items-center justify-center h-48 space-y-2.5">
            <div className="w-8 h-8 border-3 border-[#8B3516]/25 border-t-[#8B3516] rounded-full animate-spin" />
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#75665D]">
              Loading Orders...
            </p>
          </div>
        ) : (
          <>
            {/* DESKTOP TABLE */}
            <div className="hidden xl:block bg-[#FFFFFF] rounded-2xl border border-[#E8D9C7] shadow-[0_6px_18px_rgba(45,27,22,0.04)] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#FAF4EB] border-b border-[#E8D9C7]">
                      <th className="px-3.5 py-3 text-[10.5px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                        Order ID
                      </th>
                      <th className="px-3.5 py-3 text-[10.5px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                        Customer &amp; Phone
                      </th>
                      <th className="px-3.5 py-3 text-[10.5px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                        Delivery Address
                      </th>
                      <th className="px-3.5 py-3 text-[10.5px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                        Products
                      </th>
                      <th className="px-3.5 py-3 text-[10.5px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                        Total
                      </th>
                      <th className="px-3.5 py-3 text-[10.5px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                        Status
                      </th>
                      <th className="px-3.5 py-3 text-right text-[10.5px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1E6D8]">
                    {filteredOrders.length === 0 ? (
                      <tr>
                        <td
                          colSpan="7"
                          className="p-10 text-center text-[13px] text-[#75665D] font-medium"
                        >
                          No Orders Found
                        </td>
                      </tr>
                    ) : (
                      filteredOrders.map((order) => (
                        <tr
                          key={order.id}
                          className="hover:bg-[#FFFCF7] transition-colors"
                        >
                          <td className="px-3.5 py-3 font-mono text-[11.5px] font-semibold text-[#6E5A4F] whitespace-nowrap">
                            #{order.orderId || order.id.slice(0, 8)}
                          </td>
                          <td className="px-3.5 py-3 min-w-[165px]">
                            <p className="font-bold text-[13px] text-[#2D1B16] leading-snug">
                              {order.customerName}
                            </p>
                            <p className="text-[11px] text-[#75665D] truncate max-w-[190px]">
                              {order.email}
                            </p>
                            <div className="flex items-center gap-1 text-[11.5px] font-medium text-[#5C4940] mt-0.5">
                              <PhoneCall
                                size={11}
                                className="text-[#9A3A18] shrink-0"
                              />
                              <span>
                                {order.phone || order.address?.phone || "N/A"}
                              </span>
                            </div>
                          </td>
                          <td className="px-3.5 py-3">
                            <p className="text-[12px] leading-snug max-w-[175px] line-clamp-2 text-[#5C4940]">
                              {order.address &&
                              typeof order.address === "object"
                                ? `${order.address.address}, ${order.address.city}`
                                : "N/A"}
                            </p>
                          </td>
                          <td className="px-3.5 py-3">
                            <div className="flex -space-x-2">
                              {(order.products || []).slice(0, 4).map((prod, idx) => (
                                <img
                                  key={idx}
                                  src={prod.mainImage || "/nirvana-logo.avif"}
                                  alt={prod.name || "Product"}
                                  className="w-8 h-8 rounded-full border-2 border-[#FFFFFF] object-cover shadow-2xs"
                                  title={prod.name}
                                />
                              ))}
                              {(order.products?.length || 0) > 4 && (
                                <span className="w-8 h-8 rounded-full border-2 border-[#FFFFFF] bg-[#FAF1E6] text-[#9A3A18] text-[10px] font-bold flex items-center justify-center">
                                  +{order.products.length - 4}
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="px-3.5 py-3 font-bold text-[14px] text-[#9A3A18] whitespace-nowrap">
                            ₹{order.totalAmount}
                          </td>
                          <td className="px-3.5 py-3">
                            <StatusSelector
                              currentStatus={order.status}
                              orderId={order.id}
                            />
                          </td>
                          <td className="px-3.5 py-3 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => setSelectedOrder(order)}
                                className="cursor-pointer p-1.5 text-[#5C4940] hover:text-[#2D1B16] hover:bg-[#FAF4EB] rounded-lg transition-colors"
                                aria-label="View order details"
                                title="View Details"
                              >
                                <Eye size={15} />
                              </button>
                              <button
                                type="button"
                                onClick={() => setDeleteTarget(order)}
                                className="cursor-pointer p-1.5 text-[#8E7769] hover:text-[#DC2626] hover:bg-[#FEF2F2] rounded-lg transition-colors"
                                aria-label="Delete order"
                                title="Delete Order"
                              >
                                <Trash2 size={15} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* MOBILE & TABLET CARDS */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 xl:hidden">
              {filteredOrders.length === 0 ? (
                <div className="col-span-full bg-[#FFFFFF] border border-[#E8D9C7] rounded-2xl p-8 text-center text-[13px] text-[#75665D] font-medium">
                  No Orders Found
                </div>
              ) : (
                filteredOrders.map((order) => (
                  <div
                    key={order.id}
                    className="bg-[#FFFFFF] rounded-xl p-3.5 border border-[#E8D9C7] shadow-2xs space-y-2.5 flex flex-col justify-between"
                  >
                    <div className="flex justify-between items-start gap-2.5">
                      <div>
                        <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#9A3A18]">
                          Ref #{order.orderId || order.id.slice(0, 6)}
                        </p>
                        <h3 className="text-[15.5px] font-bold text-[#2D1B16] mt-0.5">
                          {order.customerName}
                        </h3>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSelectedOrder(order)}
                          className="p-1.5 cursor-pointer bg-[#FAF4EB] text-[#2D1B16] border border-[#E8D9C7] rounded-lg hover:bg-[#2D1B16] hover:text-white transition-colors"
                          aria-label="View order details"
                        >
                          <Eye size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(order)}
                          className="p-1.5 cursor-pointer bg-[#FEF2F2] text-[#B91C1C] border border-[#FECACA] rounded-lg hover:bg-[#DC2626] hover:text-white transition-colors"
                          aria-label="Delete order"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-1.5 border-y border-[#F1E6D8] py-2.5 text-[12px] text-[#5C4940]">
                      <div className="flex items-center gap-2 font-medium text-[#2D1B16]">
                        <Phone size={13} className="text-[#9A3A18]" />
                        <span>{order.phone || order.address?.phone || "No Phone Provided"}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin
                          size={13}
                          className="text-[#9A3A18] mt-0.5 shrink-0"
                        />
                        <span className="leading-snug line-clamp-2">
                          {order.address
                            ? `${order.address.address || ""}, ${
                                order.address.city || ""
                              }`
                            : "Address Not Available"}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {(order.products || []).map((prod, idx) => (
                        <div
                          key={idx}
                          className="flex justify-between items-center gap-2.5"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <img
                              src={prod.mainImage || "/nirvana-logo.avif"}
                              alt={prod.name}
                              className="w-9 h-9 rounded-lg object-cover border border-[#E8D9C7] shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="text-[12.5px] font-bold text-[#2D1B16] truncate">
                                {prod.name}
                              </p>
                              <p className="text-[11px] text-[#75665D]">
                                {prod.selectedWeight ? `${prod.selectedWeight} • ` : ""}Qty: {prod.qty}
                              </p>
                            </div>
                          </div>
                          <p className="text-[13px] font-bold text-[#2D1B16] shrink-0">
                            ₹{prod.price}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2.5 border-t border-[#F1E6D8] flex flex-wrap items-center justify-between gap-2.5">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#75665D] block">
                          Total Amount
                        </span>
                        <span className="text-[17px] font-bold text-[#9A3A18]">
                          ₹{order.totalAmount}
                        </span>
                      </div>

                      <div className="w-40">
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

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-[105] flex items-center justify-center p-3 sm:p-5">
          <div
            className="absolute inset-0 bg-[#2D1B16]/55 backdrop-blur-xs"
            onClick={() => setSelectedOrder(null)}
          />
          <div className="relative z-10 bg-[#FFFFFF] border border-[#E8D9C7] rounded-2xl w-full max-w-lg max-h-[88vh] overflow-y-auto p-4 lg:p-5 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#F1E6D8]">
              <div>
                <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#9A3A18]">
                  Order #{selectedOrder.orderId || selectedOrder.id.slice(0, 8)}
                </p>
                <h3 className="text-[18px] font-bold text-[#2D1B16]">
                  {selectedOrder.customerName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="p-1.5 rounded-lg bg-[#FAF4EB] text-[#6E5A4F] hover:text-[#2D1B16] cursor-pointer"
                aria-label="Close order details"
              >
                <X size={16} />
              </button>
            </div>

            <div className="bg-[#FAF4EB] border border-[#EFE2D0] rounded-xl p-3 space-y-2 text-[12.5px] text-[#5C4940]">
              <div className="flex items-center gap-2">
                <Mail size={13} className="text-[#9A3A18] shrink-0" />
                <span className="truncate">{selectedOrder.email || "N/A"}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={13} className="text-[#9A3A18] shrink-0" />
                <span>
                  {selectedOrder.phone || selectedOrder.address?.phone || "N/A"}
                </span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={13} className="text-[#9A3A18] mt-0.5 shrink-0" />
                <span className="leading-snug">
                  {selectedOrder.address
                    ? [
                        selectedOrder.address.address,
                        selectedOrder.address.city,
                        selectedOrder.address.state,
                        selectedOrder.address.pincode,
                      ]
                        .filter(Boolean)
                        .join(", ")
                    : "Address Not Available"}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                Ordered Items
              </p>
              {(selectedOrder.products || []).map((prod, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-2.5 p-2.5 rounded-xl border border-[#EFE2D0] bg-[#FFFCF7]"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={prod.mainImage || "/nirvana-logo.avif"}
                      alt={prod.name || "Product"}
                      className="w-10 h-10 rounded-lg object-cover border border-[#E8D9C7] shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-[12.5px] font-bold text-[#2D1B16] truncate">
                        {prod.name}
                      </p>
                      <p className="text-[11px] text-[#75665D]">
                        {prod.selectedWeight ? `${prod.selectedWeight} • ` : ""}
                        Qty: {prod.qty}
                      </p>
                    </div>
                  </div>
                  <span className="text-[13px] font-bold text-[#2D1B16] shrink-0">
                    ₹{prod.price}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[#F1E6D8] flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#75665D]">
                  Total ({selectedOrder.payment || "COD"})
                </p>
                <p className="text-[19px] font-bold text-[#9A3A18]">
                  ₹{selectedOrder.totalAmount}
                </p>
              </div>
              <StatusSelector
                currentStatus={selectedOrder.status}
                orderId={selectedOrder.id}
              />
            </div>
          </div>
        </div>
      )}

      {/* Delete Order Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-[#2D1B16]/55 backdrop-blur-xs"
            onClick={() => !deleting && setDeleteTarget(null)}
          />
          <div className="relative z-10 bg-[#FFFFFF] border border-[#E8D9C7] rounded-2xl p-5 max-w-sm w-full shadow-2xl space-y-4">
            <div>
              <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#B91C1C]">
                Confirm Removal
              </span>
              <h3 className="text-[17px] font-bold text-[#2D1B16] mt-0.5">
                Delete Order #{deleteTarget.orderId || deleteTarget.id.slice(0, 8)}?
              </h3>
              <p className="text-[12.5px] text-[#6E5A4F] mt-1">
                This will permanently remove the order record for {deleteTarget.customerName || "this customer"}.
              </p>
            </div>
            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-xl bg-[#FAF4EB] border border-[#E8D9C7] text-[12.5px] font-semibold text-[#2D1B16] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={confirmDeleteOrder}
                className="px-4 py-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-[12.5px] font-semibold cursor-pointer disabled:opacity-60"
              >
                {deleting ? "Deleting..." : "Delete Order"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
