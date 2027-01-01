"use client";

import React from "react";
import Sidebar from "./Sidebar";

const AdminLayout = ({ children }) => {
  return (
    <main className="min-h-screen w-full bg-[#FAF6F0] text-[#2D1B16] flex">
      <Sidebar />

      <section className="flex-1 min-w-0 min-h-screen xl:pl-56 pt-14 xl:pt-0">
        {children}
      </section>
    </main>
  );
};

export default AdminLayout;
