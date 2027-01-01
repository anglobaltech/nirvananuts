"use client";

import { useEffect, useState, useMemo } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import CustomerTable from "../component/customerTable";
import { toast } from "react-toastify";
import { Users, Search, Filter } from "lucide-react";

export default function CustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      const q = query(collection(db, "users"), where("role", "==", "customer"));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      }));
      setCustomers(data);
    } catch (error) {
      console.error(error);
      toast.error("Error fetching customers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const filteredCustomers = useMemo(() => {
    let result = [...customers];
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (user) =>
          user.fullName?.toLowerCase().includes(q) ||
          user.name?.toLowerCase().includes(q) ||
          user.email?.toLowerCase().includes(q)
      );
    }
    if (sort === "az") {
      result.sort((a, b) =>
        (a.fullName || a.name || "").localeCompare(
          b.fullName || b.name || ""
        )
      );
    } else if (sort === "newest") {
      result.sort((a, b) => {
        const secA =
          a.createdAt?.seconds ||
          (a.createdAt ? new Date(a.createdAt).getTime() / 1000 : 0);
        const secB =
          b.createdAt?.seconds ||
          (b.createdAt ? new Date(b.createdAt).getTime() / 1000 : 0);
        return secB - secA;
      });
    }
    return result;
  }, [customers, search, sort]);

  const requestDelete = (id) => {
    const target = customers.find((u) => u.id === id);
    const targetUid = target?.uid || id;
    if (!targetUid) {
      toast.error("Customer UID missing");
      return;
    }
    setDeleteTarget({
      id,
      uid: targetUid,
      name: target?.fullName || target?.name || target?.email || "Customer",
    });
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const idToken = await auth.currentUser?.getIdToken();
      const res = await fetch("/apiAdmin/deleteCustomer", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(idToken ? { Authorization: `Bearer ${idToken}` } : {}),
        },
        body: JSON.stringify({ uid: deleteTarget.uid }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to delete customer");
        return;
      }

      setCustomers((prev) => prev.filter((user) => user.id !== deleteTarget.id));
      setDeleteTarget(null);
      toast.success("Customer removed from Auth and Registry");
    } catch (error) {
      console.error(error);
      toast.error("Process failed");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="bg-[#FAF6F0] text-[#2D1B16] font-sans py-4 lg:py-5 px-4 lg:px-6">
      <div className="max-w-7xl mx-auto space-y-4 lg:space-y-5">
        <header className="flex flex-col xl:flex-row xl:items-end justify-between gap-3 pb-3.5 border-b border-[#E8D9C7]">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[#9A3A18] mb-0.5">
              <Users size={14} />
              <span className="text-[10.5px] font-bold uppercase tracking-[0.16em]">
                Client Directory
              </span>
            </div>
            <h1 className="text-[22px] lg:text-[26px] font-bold tracking-tight text-[#2D1B16] leading-tight">
              Customer <span className="text-[#9A3A18]">Registry</span>
            </h1>
          </div>

          <div className="flex flex-wrap gap-2.5 items-center">
            <div className="relative flex-1 min-w-[180px] lg:w-64">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8E6F5E]"
                size={14}
              />
              <input
                type="text"
                placeholder="Search customer name or email..."
                className="w-full h-9 bg-[#FFFFFF] border border-[#E4D5C3] pl-9 pr-3 rounded-xl text-[12.5px] text-[#2D1B16] placeholder:text-[#A49084] outline-none focus:border-[#8B3516] transition-colors"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="relative">
              <Filter
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8E6F5E] pointer-events-none"
                size={13}
              />
              <select
                className="appearance-none h-9 bg-[#FFFFFF] border border-[#E4D5C3] pl-8 pr-7 rounded-xl text-[12px] font-bold text-[#2D1B16] outline-none cursor-pointer focus:border-[#8B3516]"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="newest">Recent Entry</option>
                <option value="az">Alphabetical</option>
              </select>
            </div>

            <span className="px-3 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E8D9C7] text-[12px] font-bold text-[#2D1B16] shrink-0">
              Total: <span className="text-[#9A3A18]">{filteredCustomers.length}</span>
            </span>
          </div>
        </header>

        <CustomerTable
          customers={filteredCustomers}
          loading={loading}
          onDelete={requestDelete}
        />
      </div>

      {/* Delete Customer Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-[#2D1B16]/55 backdrop-blur-xs"
            onClick={() => !deleting && setDeleteTarget(null)}
          />
          <div className="relative z-10 bg-[#FFFFFF] border border-[#E8D9C7] rounded-2xl p-5 max-w-sm w-full shadow-2xl space-y-4">
            <div>
              <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#B91C1C]">
                Confirm Deletion
              </span>
              <h3 className="text-[17px] font-bold text-[#2D1B16] mt-0.5">
                Delete &ldquo;{deleteTarget.name}&rdquo;?
              </h3>
              <p className="text-[12.5px] text-[#6E5A4F] mt-1">
                This will permanently remove the customer account from Firebase Auth and Firestore.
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
                onClick={confirmDelete}
                className="px-4 py-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-[12.5px] font-semibold cursor-pointer disabled:opacity-60"
              >
                {deleting ? "Deleting..." : "Delete Customer"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
