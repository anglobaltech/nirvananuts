"use client";

import ProductForm from "../component/ProductForm";
import ProductTable from "../component/ProductTable";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import { Package } from "lucide-react";
import { ToastContainer } from "react-toastify";

export default function ProductsPage() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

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

      <div className="max-w-7xl mx-auto space-y-7 sm:space-y-9">
        {/* Header Section */}
        <header
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E8D9C7]"
          data-aos="fade-down"
        >
          <div>
            <div className="inline-flex items-center gap-2 text-[#9A3A18] mb-1.5">
              <Package size={15} />
              <span className="text-[11px] font-bold uppercase tracking-[0.18em]">
                Product Management
              </span>
            </div>
            <h1 className="text-[28px] sm:text-[36px] font-bold tracking-tight text-[#2D1B16] leading-tight">
              Product <span className="text-[#9A3A18]">Inventory</span>
            </h1>
          </div>
          <p className="max-w-md text-[13px] text-[#6E5A4F]">
            Add new products, update variant stock &amp; pricing, and manage
            bundle discount offers from one place.
          </p>
        </header>

        {/* Form Section */}
        <div data-aos="fade-up">
          <ProductForm />
        </div>

        {/* Table Section */}
        <div data-aos="fade-up" data-aos-delay="120">
          <ProductTable />
        </div>
      </div>
    </div>
  );
}
