"use client";

import DashboardCards from "../component/DashboardCards";
import SalesChart from "../component/SalesChart";
import { useDashboard } from "../../../services/dashboardService";
import { TrendingUp, ShoppingBag, Users, Package, LayoutDashboard } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const {
    totalSales,
    orders,
    customers,
    products,
    outOfStockProducts,
    salesData,
    loading,
  } = useDashboard();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAF6F0]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-9 h-9 border-3 border-[#8B3516]/25 border-t-[#8B3516] rounded-full animate-spin" />
          <p className="text-[11px] font-bold tracking-[0.2em] text-[#75665D] uppercase">
            Synchronizing Dashboard
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF6F0] text-[#2D1B16] font-sans py-4 lg:py-5 px-4 lg:px-6">
      <div className="max-w-7xl mx-auto space-y-4 lg:space-y-5">
        {/* Header */}
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-2 pb-3.5 border-b border-[#E8D9C7]">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[#9A3A18] mb-0.5">
              <LayoutDashboard size={14} />
              <span className="text-[10.5px] font-bold uppercase tracking-[0.16em]">
                Business Overview
              </span>
            </div>
            <h1 className="text-[22px] lg:text-[26px] font-bold tracking-tight text-[#2D1B16] leading-tight">
              Admin <span className="text-[#9A3A18]">Dashboard</span>
            </h1>
          </div>
          <p className="text-[12.5px] text-[#6E5A4F]">
            Live revenue, orders, customer count, and active catalogue metrics.
          </p>
        </header>

        {/* 4 KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3 lg:gap-3.5">
          <DashboardCards
            title="Total Sales"
            value={`₹${totalSales?.toLocaleString() || 0}`}
            icon={<TrendingUp size={20} />}
            iconBg="#E8F6EE"
            iconColor="#175B34"
          />
          <DashboardCards
            title="Total Orders"
            value={orders ?? 0}
            icon={<ShoppingBag size={20} />}
            iconBg="#FAF1E6"
            iconColor="#9A3A18"
          />
          <DashboardCards
            title="Total Customers"
            value={customers ?? 0}
            icon={<Users size={20} />}
            iconBg="#E6EFFA"
            iconColor="#1C4D7D"
          />
          <Link href="/admin/products" className="block">
            <DashboardCards
              title="Available Products"
              value={products ?? 0}
              sublabel={
                outOfStockProducts > 0
                  ? `${outOfStockProducts} Out of Stock`
                  : "All In Stock"
              }
              icon={<Package size={20} />}
              iconBg="#FDF3DF"
              iconColor="#9A5B13"
            />
          </Link>
        </div>

        {/* Chart */}
        {salesData && <SalesChart data={salesData} />}
      </div>
    </div>
  );
}
