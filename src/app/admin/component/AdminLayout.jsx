"use client";

import React from "react";
import Sidebar from "./Sidebar";

const AdminLayout = ({ children }) => {
  return (
    <main className="min-h-screen w-full bg-[#FAF6F0] text-[#2D1B16] flex">
      <Sidebar />

      <section className="w-full min-h-screen lg:pl-64 pt-14 lg:pt-0">
        {children}
      </section>
    </main>
  );
};

export default AdminLayout;
