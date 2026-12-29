"use client";

import DashboardCards from "../component/DashboardCards";
import SalesChart from "../component/SalesChart";
import { useDashboard } from "../../../services/dashboardService";
import { TrendingUp, ShoppingBag, Users, Package, LayoutDashboard } from "lucide-react";

export default function DashboardPage() {
  const { totalSales, orders, customers, products, salesData, loading } =
    useDashboard();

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
    <div className="min-h-screen bg-[#FAF6F0] text-[#2D1B16] font-sans py-6 sm:py-8 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E8D9C7]">
          <div>
            <div className="inline-flex items-center gap-2 text-[#9A3A18] mb-1.5">
              <LayoutDashboard size={15} />
              <span className="text-[11px] font-bold uppercase tracking-[0.18em]">
                Business Overview
              </span>
            </div>
            <h1 className="text-[28px] sm:text-[36px] font-bold tracking-tight text-[#2D1B16] leading-tight">
              Admin <span className="text-[#9A3A18]">Dashboard</span>
            </h1>
          </div>
          <p className="text-[13px] text-[#6E5A4F]">
            Live revenue, orders, customer count, and active catalogue metrics.
          </p>
        </header>

        {/* 4 KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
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
          <DashboardCards
            title="Available Products"
            value={products ?? 0}
            icon={<Package size={20} />}
            iconBg="#FDF3DF"
            iconColor="#9A5B13"
          />
        </div>

        {/* Chart */}
        {salesData && <SalesChart data={salesData} />}
      </div>
    </div>
  );
}
