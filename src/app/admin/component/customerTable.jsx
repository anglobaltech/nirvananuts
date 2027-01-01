"use client";

import { Trash2, Mail, Phone, MapPin } from "lucide-react";

export default function CustomerTable({ customers, loading, onDelete }) {
  if (loading) {
    return (
      <div className="grid gap-3">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="h-20 bg-[#FFFFFF] animate-pulse rounded-xl border border-[#E8D9C7]"
          />
        ))}
      </div>
    );
  }

  if (customers.length === 0) {
    return (
      <div className="text-center py-12 rounded-2xl bg-[#FFFFFF] border border-[#E8D9C7]">
        <p className="text-sm font-bold text-[#75665D]">
          No Customers Found
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3.5">
      {/* Desktop Table View */}
      <div className="hidden xl:block bg-[#FFFFFF] rounded-2xl border border-[#E8D9C7] shadow-[0_6px_18px_rgba(45,27,22,0.04)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FAF4EB] border-b border-[#E8D9C7]">
                <th className="px-4 py-3 text-[10.5px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                  Customer
                </th>
                <th className="px-4 py-3 text-[10.5px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                  Contact Details
                </th>
                <th className="px-4 py-3 text-[10.5px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                  Address
                </th>
                <th className="px-4 py-3 text-right text-[10.5px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1E6D8]">
              {customers.map((user) => (
                <TableRow
                  key={user.id}
                  user={user}
                  onDelete={onDelete}
                  isMobile={false}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile / Tablet Card View */}
      <div className="xl:hidden grid grid-cols-1 lg:grid-cols-2 gap-3">
        {customers.map((user) => (
          <TableRow
            key={user.id}
            user={user}
            onDelete={onDelete}
            isMobile={true}
          />
        ))}
      </div>
    </div>
  );
}

function TableRow({ user, onDelete, isMobile }) {
  const name =
    user.fullName || user.name || user.displayName || "Unknown Customer";
  const addressParts = [user.street, user.city, user.state, user.pincode]
    .filter(Boolean)
    .join(", ");

  if (isMobile) {
    return (
      <div className="bg-[#FFFFFF] border border-[#E8D9C7] p-3.5 rounded-xl shadow-2xs space-y-2.5">
        <div className="flex items-center gap-3">
          {user.photoURL ? (
            <img
              src={user.photoURL}
              alt={name}
              className="w-10 h-10 rounded-lg object-cover border border-[#E8D9C7] shrink-0"
            />
          ) : (
            <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#3D1608] text-[#FFF8EF] font-bold text-[15px] shrink-0">
              {name.charAt(0).toUpperCase()}
            </div>
          )}

          <div className="min-w-0 flex-1">
            <h3 className="font-bold text-[#2D1B16] text-[14px] truncate">
              {name}
            </h3>
            <p className="text-[10.5px] font-semibold text-[#9A3A18]">
              Registered Customer
            </p>
          </div>

          <button
            type="button"
            onClick={() => onDelete(user.id)}
            className="p-1.5 bg-[#FEF2F2] text-[#B91C1C] border border-[#FECACA] rounded-lg hover:bg-[#DC2626] hover:text-white transition-colors cursor-pointer"
            aria-label="Delete customer"
          >
            <Trash2 size={14} />
          </button>
        </div>

        <div className="space-y-1.5 border-t border-[#F1E6D8] pt-2.5 text-[12px] text-[#5C4940]">
          <div className="flex items-center gap-2">
            <Mail size={13} className="text-[#9A3A18] shrink-0" />
            <span className="truncate">{user.email || "—"}</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone size={13} className="text-[#9A3A18] shrink-0" />
            <span>{user.phone || user.mobile || "—"}</span>
          </div>
          <div className="flex items-start gap-2">
            <MapPin size={13} className="text-[#9A3A18] mt-0.5 shrink-0" />
            <span className="leading-snug line-clamp-2">
              {addressParts || "Address Not Available"}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <tr className="group hover:bg-[#FFFCF7] transition-colors">
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          {user.photoURL ? (
            <img
              src={user.photoURL}
              alt={name}
              className="w-9 h-9 rounded-lg object-cover border border-[#E8D9C7] shrink-0"
            />
          ) : (
            <div className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#3D1608] text-[#FFF8EF] font-bold text-[13.5px] shrink-0">
              {name.charAt(0).toUpperCase()}
            </div>
          )}
          <div className="min-w-0">
            <p className="font-bold text-[#2D1B16] text-[13.5px]">{name}</p>
            <p className="text-[10.5px] font-semibold text-[#9A3A18]">
              Registered Customer
            </p>
          </div>
        </div>
      </td>

      <td className="px-4 py-3 space-y-0.5">
        <div className="flex items-center gap-2 text-[12px] text-[#2D1B16]">
          <Mail size={12} className="text-[#9A3A18] shrink-0" />
          <span>{user.email || "—"}</span>
        </div>
        <div className="flex items-center gap-2 text-[12px] text-[#5C4940]">
          <Phone size={12} className="text-[#9A3A18] shrink-0" />
          <span>{user.phone || user.mobile || "—"}</span>
        </div>
      </td>

      <td className="px-4 py-3">
        <div className="flex items-start gap-2 max-w-[240px]">
          <MapPin size={12} className="text-[#9A3A18] mt-0.5 shrink-0" />
          <p className="text-[12px] text-[#5C4940] leading-snug line-clamp-2">
            {addressParts || "Address Not Available"}
          </p>
        </div>
      </td>

      <td className="px-4 py-3 text-right">
        <button
          type="button"
          onClick={() => onDelete(user.id)}
          className="p-1.5 bg-[#FEF2F2] text-[#B91C1C] rounded-lg border border-[#FECACA] hover:bg-[#DC2626] hover:text-white transition-colors cursor-pointer"
          aria-label="Delete customer"
        >
          <Trash2 size={14} />
        </button>
      </td>
    </tr>
  );
}
