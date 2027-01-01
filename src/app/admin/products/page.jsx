"use client";

import ProductForm from "../component/ProductForm";
import ProductTable from "../component/ProductTable";
import { useState } from "react";
import { Package, Plus, X } from "lucide-react";
import { ToastContainer } from "react-toastify";

export default function ProductsPage() {
  const [showForm, setShowForm] = useState(false);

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
        {/* Header Section */}
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 pb-3.5 border-b border-[#E8D9C7]">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[#9A3A18] mb-0.5">
              <Package size={14} />
              <span className="text-[10.5px] font-bold uppercase tracking-[0.16em]">
                Product Management
              </span>
            </div>
            <h1 className="text-[22px] lg:text-[26px] font-bold tracking-tight text-[#2D1B16] leading-tight">
              Product <span className="text-[#9A3A18]">Inventory</span>
            </h1>
            <p className="text-[12.5px] text-[#6E5A4F] mt-0.5">
              Manage pack sizes, pricing, stock availability, and multi-pack offers.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowForm((v) => !v)}
            className="self-start lg:self-auto inline-flex items-center gap-2 bg-[#8B3516] hover:bg-[#6E2810] text-white px-4 py-2 rounded-xl text-[12.5px] font-semibold shadow-sm transition-colors cursor-pointer shrink-0"
          >
            {showForm ? <X size={15} /> : <Plus size={15} />}
            <span>{showForm ? "Close Form" : "Add Product"}</span>
          </button>
        </header>

        {/* Collapsible Form Section */}
        {showForm && (
          <div>
            <ProductForm
              onCreated={() => setShowForm(false)}
              onCancel={() => setShowForm(false)}
            />
          </div>
        )}

        {/* Table Section */}
        <div>
          <ProductTable />
        </div>
      </div>
    </div>
  );
}
