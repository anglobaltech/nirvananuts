"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  LayoutDashboard,
  PackageOpen,
  ShieldCheck,
  ShoppingCart,
  LogOut,
  Menu,
  X,
  UserRound,
  ChevronRight,
  ExternalLink,
} from "lucide-react";

import { usePathname, useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";

const Sidebar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const menuList = [
    {
      name: "Dashboard",
      link: "/admin",
      matchPaths: ["/admin", "/admin/dashboard"],
      icon: <LayoutDashboard size={17} strokeWidth={1.8} />,
    },
    {
      name: "Products",
      link: "/admin/products",
      matchPaths: ["/admin/products"],
      icon: <PackageOpen size={17} strokeWidth={1.8} />,
    },
    {
      name: "Orders",
      link: "/admin/orders",
      matchPaths: ["/admin/orders"],
      icon: <ShoppingCart size={17} strokeWidth={1.8} />,
    },
    {
      name: "Customers",
      link: "/admin/customer",
      matchPaths: ["/admin/customer"],
      icon: <UserRound size={17} strokeWidth={1.8} />,
    },
    {
      name: "Admins",
      link: "/admin/admins",
      matchPaths: ["/admin/admins"],
      icon: <ShieldCheck size={17} strokeWidth={1.8} />,
    },
  ];

  const handleLogout = async () => {
    try {
      setOpen(false);
      await signOut(auth);
      toast.success("Logged out successfully");
      router.replace("/login");
    } catch (error) {
      toast.error(error?.message || "Failed to log out");
    }
  };

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="lg:hidden fixed top-0 inset-x-0 h-14 z-40 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E8D9C7] px-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Image
            src="/nirvana-logo.avif"
            alt="Nirvana Nuts"
            width={48}
            height={32}
            className="h-8 w-auto object-contain"
          />
          <span className="text-[13px] font-bold text-[#2D1B16] tracking-tight">
            Admin Console
          </span>
        </div>

        <button
          onClick={() => setOpen(true)}
          aria-label="Open navigation menu"
          className="text-[#2D1B16] p-2 rounded-xl bg-[#FAF4EB] border border-[#E8D9C7] hover:bg-[#F3E7D6] cursor-pointer transition-colors"
        >
          <Menu size={20} strokeWidth={1.9} />
        </button>
      </div>

      {/* Mobile Overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-[#2D1B16]/40 backdrop-blur-xs z-40 lg:hidden transition-opacity"
        />
      )}

      {/* Sidebar Rail */}
      <aside
        className={`fixed top-0 left-0 z-50 h-screen w-64 text-[#FFF8EF] flex flex-col border-r border-[#F6BD35]/15 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{
          background: "linear-gradient(180deg, #331308 0%, #240B03 100%)",
        }}
      >
        {/* Brand Header */}
        <div className="relative px-5 pt-6 pb-5 border-b border-[#FFF8EF]/10 flex items-center justify-between">
          <Link
            href="/admin"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 min-w-0"
          >
            <div className="px-2 py-1 rounded-xl bg-[#FFF8EF] shrink-0 shadow-sm">
              <Image
                src="/nirvana-logo.avif"
                alt="Nirvana Nuts Logo"
                width={52}
                height={34}
                className="h-8 w-auto object-contain"
              />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#F6BD35]">
                Nirvana Nuts
              </p>
              <h2 className="text-[15px] font-bold text-[#FFFFFF] tracking-tight truncate">
                Admin Panel
              </h2>
            </div>
          </Link>

          <button
            onClick={() => setOpen(false)}
            aria-label="Close navigation menu"
            className="lg:hidden text-[#EBD9C6] hover:text-[#FFFFFF] p-1.5 rounded-lg"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-3.5 py-5 space-y-1.5 overflow-y-auto">
          <p className="px-3 pb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#EBD9C6]/50">
            Management
          </p>
          <ul className="space-y-1">
            {menuList.map((item) => {
              const active = item.matchPaths.includes(pathname);

              return (
                <li key={item.name}>
                  <Link
                    href={item.link}
                    onClick={() => setOpen(false)}
                    className={`group flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13.5px] font-semibold transition-all duration-200 ${
                      active
                        ? "bg-[#B94720] text-[#FFFFFF] shadow-[0_6px_16px_rgba(185,71,32,0.3)]"
                        : "text-[#EBD9C6]/85 hover:bg-[#FFFFFF]/8 hover:text-[#FFFFFF]"
                    }`}
                  >
                    <span
                      className={
                        active
                          ? "text-[#F6BD35]"
                          : "text-[#EBD9C6]/65 group-hover:text-[#F6BD35] transition-colors"
                      }
                    >
                      {item.icon}
                    </span>
                    <span className="flex-1">{item.name}</span>
                    {active && <ChevronRight size={14} className="text-[#FFF8EF]/80" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer Actions */}
        <div className="p-3.5 border-t border-[#FFF8EF]/10 space-y-2">
          <Link
            href="/"
            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#FFFFFF]/6 hover:bg-[#FFFFFF]/12 text-[12.5px] font-semibold text-[#EBD9C6] hover:text-[#FFFFFF] transition-colors"
          >
            <span>View Storefront</span>
            <ExternalLink size={14} className="text-[#F6BD35]" />
          </Link>

          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 w-full px-3.5 py-2.5 rounded-xl bg-[#DC2626]/15 hover:bg-[#DC2626] border border-[#EF4444]/30 hover:border-[#DC2626] text-[#FCA5A5] hover:text-[#FFFFFF] text-[12.5px] font-semibold transition-all cursor-pointer"
          >
            <LogOut size={15} strokeWidth={2} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
