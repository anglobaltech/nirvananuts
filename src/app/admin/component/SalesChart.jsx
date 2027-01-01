"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function SalesChart({ data = [] }) {
  return (
    <div className="bg-[#FFFFFF] border border-[#E8D9C7] p-4 lg:p-5 rounded-2xl shadow-[0_6px_18px_rgba(45,27,22,0.04)]">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-3.5 pb-3 border-b border-[#F1E6D8] gap-2">
        <div>
          <span className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#9A3A18]">
            Analytics
          </span>
          <h2 className="text-[17px] lg:text-[19px] font-bold text-[#2D1B16] tracking-tight mt-0.5">
            Sales Performance
          </h2>
        </div>
        <span className="px-2.5 py-0.5 rounded-full bg-[#FAF1E6] border border-[#E5CFBA] text-[11px] font-semibold text-[#9A3A18]">
          Revenue Trend
        </span>
      </div>

      <div className="h-[230px] lg:h-[260px] xl:h-[290px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data.length ? data : [{ name: "No Data", sales: 0 }]}>
            <defs>
              <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#D97706" />
                <stop offset="55%" stopColor="#B94720" />
                <stop offset="100%" stopColor="#3D1608" />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#EFE2D0"
            />
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#75665D", fontSize: 11, fontWeight: "600" }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#75665D", fontSize: 11, fontWeight: "600" }}
              width={45}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#2D1B16",
                borderRadius: "14px",
                border: "1px solid rgba(246,189,53,0.25)",
                color: "#FFF8EF",
                padding: "10px 14px",
                fontSize: "12px",
              }}
              itemStyle={{ color: "#F6BD35", fontWeight: "700" }}
            />
            <Line
              type="monotone"
              dataKey="sales"
              stroke="url(#lineGradient)"
              strokeWidth={3.5}
              dot={{ fill: "#FFFFFF", stroke: "#B94720", strokeWidth: 2, r: 4 }}
              activeDot={{
                r: 7,
                fill: "#8B3516",
                stroke: "#FFFFFF",
                strokeWidth: 2.5,
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
