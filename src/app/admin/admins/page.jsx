"use client";

import { useEffect, useState } from "react";
import { db, auth } from "@/lib/firebase";
import {
  collection,
  getDocs,
  setDoc,
  doc,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";
import { initializeApp, getApps } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signOut } from "firebase/auth";
import { ShieldCheck, Trash2, Edit3, Mail, Lock, User, X, Plus } from "lucide-react";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function AdminPage() {
  const [admins, setAdmins] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [editId, setEditId] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const fetchAdmins = async () => {
    const snapshot = await getDocs(collection(db, "users"));
    const adminList = snapshot.docs
      .map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))
      .filter((user) => user.role === "admin");
    setAdmins(adminList);
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  const handleAddAdmin = async () => {
    if (!name.trim() || !email.trim() || !password) {
      toast.error("Please fill all fields");
      return;
    }
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    let secondaryAuth = null;
    try {
      const secondaryApp =
        getApps().find((app) => app.name === "AdminCreator") ||
        initializeApp(auth.app.options, "AdminCreator");
      secondaryAuth = getAuth(secondaryApp);

      const cleanEmail = email.trim().toLowerCase();
      const userCredential = await createUserWithEmailAndPassword(
        secondaryAuth,
        cleanEmail,
        password
      );
      await setDoc(doc(db, "users", userCredential.user.uid), {
        uid: userCredential.user.uid,
        name: name.trim(),
        email: cleanEmail,
        role: "admin",
        createdAt: serverTimestamp(),
      });
      await signOut(secondaryAuth);
      resetForm();
      fetchAdmins();
      toast.success("Admin Added Successfully");
    } catch (error) {
      if (secondaryAuth) {
        try {
          await signOut(secondaryAuth);
        } catch {}
      }
      toast.error(error?.message || "Failed to create admin");
    }
  };

  const deleteAdmin = async (id, uid) => {
    if (!uid) {
      toast.error("UID missing");
      return;
    }
    if (auth.currentUser?.uid === uid) {
      toast.error("You cannot delete your currently signed-in admin account.");
      return;
    }
    if (!confirm("Remove this admin?")) return;

    try {
      const idToken = await auth.currentUser?.getIdToken();
      const res = await fetch("/apiAdmin/deleteAdmin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(idToken ? { Authorization: `Bearer ${idToken}` } : {}),
        },
        body: JSON.stringify({ uid }),
      });
      if (!res.ok) {
        const data = await res.json();
        toast.error(data.error || "Failed to remove admin");
        return;
      }
      fetchAdmins();
      toast.success("Admin Removed Successfully");
    } catch (error) {
      toast.error("System Error");
    }
  };

  const handleEditAdmin = async (id) => {
    if (!name || !email) {
      toast.error("Fill all fields");
      return;
    }
    await updateDoc(doc(db, "users", id), { name, email });
    resetForm();
    fetchAdmins();
    toast.success("Admin Updated Successfully");
  };

  const resetForm = () => {
    setEditId(null);
    setName("");
    setEmail("");
    setPassword("");
    setIsFormOpen(false);
  };

  const startEdit = (admin) => {
    setEditId(admin.id);
    setName(admin.name);
    setEmail(admin.email);
    setIsFormOpen(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#2D1B16] font-sans py-6 sm:py-8 px-4 sm:px-6 lg:px-10">
      <ToastContainer position="top-right" autoClose={2000} theme="light" />

      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Section */}
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E8D9C7]">
          <div>
            <div className="inline-flex items-center gap-2 text-[#9A3A18] mb-1.5">
              <ShieldCheck size={15} />
              <span className="text-[11px] font-bold uppercase tracking-[0.18em]">
                Access Control
              </span>
            </div>
            <h1 className="text-[28px] sm:text-[36px] font-bold tracking-tight text-[#2D1B16] leading-tight">
              Manage <span className="text-[#9A3A18]">Admins</span>
            </h1>
          </div>

          {!isFormOpen && (
            <button
              type="button"
              onClick={() => setIsFormOpen(true)}
              className="inline-flex items-center gap-2 bg-[#8B3516] hover:bg-[#6E2810] text-white px-5 py-2.5 rounded-full text-[13px] font-semibold shadow-sm transition-colors cursor-pointer w-fit"
            >
              <Plus size={15} />
              <span>Add Admin</span>
            </button>
          )}
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Create / Edit Admin Form */}
          {isFormOpen && (
            <div className="lg:col-span-4">
              <div className="bg-[#FFFFFF] border border-[#E8D9C7] p-5 sm:p-6 rounded-[24px] shadow-[0_8px_24px_rgba(45,27,22,0.05)] sticky top-20">
                <div className="flex justify-between items-center pb-3.5 border-b border-[#F1E6D8] mb-4">
                  <h2 className="text-[15px] font-bold text-[#2D1B16]">
                    {editId ? "Edit Admin Details" : "Add New Admin"}
                  </h2>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="p-1.5 rounded-lg bg-[#FAF4EB] text-[#6E5A4F] hover:text-[#2D1B16] cursor-pointer"
                    aria-label="Close form"
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5C4940]">
                      Full Name
                    </label>
                    <div className="relative">
                      <User
                        size={15}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9A7F6E]"
                      />
                      <input
                        className="w-full h-11 bg-[#FFFCF7] border border-[#E4D5C3] pl-10 pr-4 rounded-xl text-[13.5px] text-[#2D1B16] outline-none focus:border-[#8B3516] focus:bg-[#FFFFFF]"
                        placeholder="Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5C4940]">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail
                        size={15}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9A7F6E]"
                      />
                      <input
                        className="w-full h-11 bg-[#FFFCF7] border border-[#E4D5C3] pl-10 pr-4 rounded-xl text-[13.5px] text-[#2D1B16] outline-none focus:border-[#8B3516] focus:bg-[#FFFFFF]"
                        placeholder="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  {!editId && (
                    <div className="space-y-1.5">
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5C4940]">
                        Password
                      </label>
                      <div className="relative">
                        <Lock
                          size={15}
                          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9A7F6E]"
                        />
                        <input
                          type="password"
                          className="w-full h-11 bg-[#FFFCF7] border border-[#E4D5C3] pl-10 pr-4 rounded-xl text-[13.5px] text-[#2D1B16] outline-none focus:border-[#8B3516] focus:bg-[#FFFFFF]"
                          placeholder="Security Password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                        />
                      </div>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={
                      editId ? () => handleEditAdmin(editId) : handleAddAdmin
                    }
                    className="w-full h-11 cursor-pointer bg-[#8B3516] hover:bg-[#6E2810] text-white rounded-full text-[13.5px] font-semibold transition-colors shadow-sm"
                  >
                    {editId ? "Update Admin" : "Create Admin"}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Admin List */}
          <div className={isFormOpen ? "lg:col-span-8" : "lg:col-span-12"}>
            <div className="bg-[#FFFFFF] rounded-[24px] border border-[#E8D9C7] shadow-[0_8px_24px_rgba(45,27,22,0.04)] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#FAF4EB] border-b border-[#E8D9C7]">
                      <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                        Admin Name
                      </th>
                      <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-[#6E5A4F] hidden sm:table-cell">
                        Contact Email
                      </th>
                      <th className="px-6 py-4 text-right text-[11px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1E6D8]">
                    {admins.map((admin) => (
                      <tr
                        key={admin.id}
                        className="group hover:bg-[#FFFCF7] transition-colors"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3.5">
                            <div className="w-11 h-11 flex items-center justify-center rounded-xl bg-[#3D1608] text-[#FFF8EF] text-[15px] font-bold shrink-0">
                              {admin.name?.charAt(0).toUpperCase() || "A"}
                            </div>
                            <div>
                              <p className="font-bold text-[#2D1B16] text-[14.5px]">
                                {admin.name}
                              </p>
                              <p className="text-[11px] font-semibold text-[#9A3A18]">
                                Administrator
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 hidden sm:table-cell">
                          <div className="flex items-center gap-2 text-[13px] text-[#5C4940]">
                            <Mail size={14} className="text-[#9A3A18]" />
                            <span>{admin.email}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => startEdit(admin)}
                              className="p-2 bg-[#FAF4EB] cursor-pointer text-[#2D1B16] rounded-xl border border-[#E8D9C7] hover:bg-[#2D1B16] hover:text-white transition-colors"
                              aria-label="Edit admin"
                            >
                              <Edit3 size={15} />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteAdmin(admin.id, admin.uid)}
                              className="p-2 bg-[#FEF2F2] cursor-pointer text-[#B91C1C] rounded-xl border border-[#FECACA] hover:bg-[#DC2626] hover:text-white transition-colors"
                              aria-label="Delete admin"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
