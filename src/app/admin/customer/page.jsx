"use client";

import { useEffect, useState, useMemo } from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import CustomerTable from "../component/customerTable";
import { toast } from "react-toastify";
import { Users, Search, Filter } from "lucide-react";

export default function CustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");

  const fetchCustomers = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "users"));
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      const filtered = data.filter((user) => user.role === "customer");
      setCustomers(filtered);
      setLoading(false);
    } catch (error) {
      console.error(error);
      toast.error("Error fetching customers");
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
      result.sort(
        (a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0)
      );
    }
    return result;
  }, [customers, search, sort]);

  const handleDelete = async (id) => {
    if (!confirm("Delete this customer?")) return;
    try {
      await deleteDoc(doc(db, "users", id));
      setCustomers((prev) => prev.filter((user) => user.id !== id));
      toast.success("Customer removed from registry");
    } catch (error) {
      console.error(error);
      toast.error("Process failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#2D1B16] font-sans py-6 sm:py-8 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto space-y-6">
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-[#E8D9C7]">
          <div>
            <div className="inline-flex items-center gap-2 text-[#9A3A18] mb-1.5">
              <Users size={15} />
              <span className="text-[11px] font-bold uppercase tracking-[0.18em]">
                Client Directory
              </span>
            </div>
            <h1 className="text-[28px] sm:text-[36px] font-bold tracking-tight text-[#2D1B16] leading-tight">
              Customer <span className="text-[#9A3A18]">Registry</span>
            </h1>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
            <div className="relative w-full sm:w-72">
              <Search
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8E6F5E]"
                size={15}
              />
              <input
                type="text"
                placeholder="Search customer name or email..."
                className="w-full h-10 bg-[#FFFFFF] border border-[#E4D5C3] pl-10 pr-4 rounded-full text-[13px] text-[#2D1B16] placeholder:text-[#A49084] outline-none focus:border-[#8B3516] transition-colors"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="relative">
              <Filter
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8E6F5E] pointer-events-none"
                size={14}
              />
              <select
                className="appearance-none w-full h-10 bg-[#FFFFFF] border border-[#E4D5C3] pl-9 pr-8 rounded-full text-[12px] font-bold text-[#2D1B16] outline-none cursor-pointer focus:border-[#8B3516]"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="newest">Recent Entry</option>
                <option value="az">Alphabetical</option>
              </select>
            </div>
          </div>
        </header>

        <CustomerTable
          customers={filteredCustomers}
          loading={loading}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}
