"use client";

import { useEffect, useState } from "react";
import { db, auth } from "@/lib/firebase";
import {
  collection,
  getDocs,
  setDoc,
  doc,
  query,
  where,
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
  const [submitting, setSubmitting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchAdmins = async () => {
    try {
      const q = query(collection(db, "users"), where("role", "==", "admin"));
      const snapshot = await getDocs(q);
      const adminList = snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      }));
      setAdmins(adminList);
    } catch (error) {
      console.error("Failed to fetch admins:", error);
      toast.error("Failed to load admins");
    }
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
      setSubmitting(true);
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
      const msg =
        error?.code === "auth/email-already-in-use"
          ? "This email address is already registered."
          : error?.code === "auth/invalid-email"
          ? "Please enter a valid email address."
          : error?.message || "Failed to create admin";
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const requestDeleteAdmin = (admin) => {
    const targetUid = admin.uid || admin.id;
    if (!targetUid) {
      toast.error("UID missing");
      return;
    }
    if (auth.currentUser?.uid === targetUid) {
      toast.error("You cannot delete your currently signed-in admin account.");
      return;
    }
    setDeleteTarget({ id: admin.id, uid: targetUid, name: admin.name || admin.email });
  };

  const confirmDeleteAdmin = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const idToken = await auth.currentUser?.getIdToken();
      const res = await fetch("/apiAdmin/deleteAdmin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(idToken ? { Authorization: `Bearer ${idToken}` } : {}),
        },
        body: JSON.stringify({ uid: deleteTarget.uid }),
      });
      if (!res.ok) {
        const data = await res.json();
        toast.error(data.error || "Failed to remove admin");
        return;
      }
      setDeleteTarget(null);
      fetchAdmins();
      toast.success("Admin Removed Successfully");
    } catch (error) {
      toast.error("System Error");
    } finally {
      setDeleting(false);
    }
  };

  const handleEditAdmin = async (id) => {
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanName || !cleanEmail) {
      toast.error("Fill all fields");
      return;
    }

    try {
      setSubmitting(true);
      const idToken = await auth.currentUser?.getIdToken();
      const res = await fetch("/apiAdmin/updateAdmin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(idToken ? { Authorization: `Bearer ${idToken}` } : {}),
        },
        body: JSON.stringify({ uid: id, name: cleanName, email: cleanEmail }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to update admin");
        return;
      }

      resetForm();
      fetchAdmins();
      toast.success("Admin Updated Successfully");
    } catch (error) {
      console.error("Update admin error:", error);
      toast.error("Failed to update admin");
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setEditId(null);
    setName("");
    setEmail("");
    setPassword("");
    setIsFormOpen(false);
  };

  const openAddForm = () => {
    setEditId(null);
    setName("");
    setEmail("");
    setPassword("");
    setIsFormOpen(true);
  };

  const startEdit = (admin) => {
    setEditId(admin.uid || admin.id);
    setName(admin.name || "");
    setEmail(admin.email || "");
    setIsFormOpen(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="bg-[#FAF6F0] text-[#2D1B16] font-sans py-4 lg:py-5 px-4 lg:px-6">
      <ToastContainer position="top-right" autoClose={2000} theme="light" />

      <div className="max-w-7xl mx-auto space-y-4 lg:space-y-5">
        {/* Header Section */}
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 pb-3.5 border-b border-[#E8D9C7]">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[#9A3A18] mb-0.5">
              <ShieldCheck size={14} />
              <span className="text-[10.5px] font-bold uppercase tracking-[0.16em]">
                Access Control
              </span>
            </div>
            <h1 className="text-[22px] lg:text-[26px] font-bold tracking-tight text-[#2D1B16] leading-tight">
              Manage <span className="text-[#9A3A18]">Admins</span>
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="px-3 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E8D9C7] text-[12px] font-bold text-[#2D1B16]">
              Admins: <span className="text-[#9A3A18]">{admins.length}</span>
            </span>

            {!isFormOpen && (
              <button
                type="button"
                onClick={openAddForm}
                className="inline-flex items-center gap-2 bg-[#8B3516] hover:bg-[#6E2810] text-white px-4 py-2 rounded-xl text-[12.5px] font-semibold shadow-sm transition-colors cursor-pointer"
              >
                <Plus size={15} />
                <span>Add Admin</span>
              </button>
            )}
          </div>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          {/* Create / Edit Admin Form */}
          {isFormOpen && (
            <div className="xl:col-span-4">
              <div className="bg-[#FFFFFF] border border-[#E8D9C7] p-4 rounded-2xl shadow-[0_6px_18px_rgba(45,27,22,0.05)] xl:sticky xl:top-4">
                <div className="flex justify-between items-center pb-3 border-b border-[#F1E6D8] mb-3.5">
                  <h2 className="text-[14.5px] font-bold text-[#2D1B16]">
                    {editId ? "Edit Admin Details" : "Add New Admin"}
                  </h2>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="p-1.5 rounded-lg bg-[#FAF4EB] text-[#6E5A4F] hover:text-[#2D1B16] cursor-pointer"
                    aria-label="Close form"
                  >
                    <X size={15} />
                  </button>
                </div>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="block text-[10.5px] font-bold uppercase tracking-wider text-[#5C4940]">
                      Full Name
                    </label>
                    <div className="relative">
                      <User
                        size={14}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9A7F6E]"
                      />
                      <input
                        className="w-full h-10 bg-[#FFFCF7] border border-[#E4D5C3] pl-9 pr-3.5 rounded-xl text-[13px] text-[#2D1B16] outline-none focus:border-[#8B3516] focus:bg-[#FFFFFF]"
                        placeholder="Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10.5px] font-bold uppercase tracking-wider text-[#5C4940]">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail
                        size={14}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9A7F6E]"
                      />
                      <input
                        className="w-full h-10 bg-[#FFFCF7] border border-[#E4D5C3] pl-9 pr-3.5 rounded-xl text-[13px] text-[#2D1B16] outline-none focus:border-[#8B3516] focus:bg-[#FFFFFF]"
                        placeholder="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  {!editId && (
                    <div className="space-y-1">
                      <label className="block text-[10.5px] font-bold uppercase tracking-wider text-[#5C4940]">
                        Password
                      </label>
                      <div className="relative">
                        <Lock
                          size={14}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9A7F6E]"
                        />
                        <input
                          type="password"
                          className="w-full h-10 bg-[#FFFCF7] border border-[#E4D5C3] pl-9 pr-3.5 rounded-xl text-[13px] text-[#2D1B16] outline-none focus:border-[#8B3516] focus:bg-[#FFFFFF]"
                          placeholder="Security Password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                        />
                      </div>
                    </div>
                  )}

                  <button
                    type="button"
                    disabled={submitting}
                    onClick={
                      editId ? () => handleEditAdmin(editId) : handleAddAdmin
                    }
                    className="w-full h-10 cursor-pointer bg-[#8B3516] hover:bg-[#6E2810] disabled:opacity-60 text-white rounded-xl text-[13px] font-semibold transition-colors shadow-sm"
                  >
                    {submitting
                      ? "Saving..."
                      : editId
                      ? "Update Admin"
                      : "Create Admin"}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Admin List */}
          <div className={isFormOpen ? "xl:col-span-8" : "xl:col-span-12"}>
            <div className="bg-[#FFFFFF] rounded-2xl border border-[#E8D9C7] shadow-[0_6px_18px_rgba(45,27,22,0.04)] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#FAF4EB] border-b border-[#E8D9C7]">
                      <th className="px-4 py-3 text-[10.5px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                        Admin Name
                      </th>
                      <th className="px-4 py-3 text-[10.5px] font-bold uppercase tracking-wider text-[#6E5A4F] hidden lg:table-cell">
                        Contact Email
                      </th>
                      <th className="px-4 py-3 text-right text-[10.5px] font-bold uppercase tracking-wider text-[#6E5A4F]">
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
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#3D1608] text-[#FFF8EF] text-[13.5px] font-bold shrink-0">
                              {admin.name?.charAt(0).toUpperCase() || "A"}
                            </div>
                            <div className="min-w-0">
                              <p className="font-bold text-[#2D1B16] text-[13.5px]">
                                {admin.name}
                              </p>
                              <p className="text-[10.5px] font-semibold text-[#9A3A18]">
                                Administrator
                              </p>
                              <p className="text-[11.5px] text-[#5C4940] truncate lg:hidden mt-0.5">
                                {admin.email}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 hidden lg:table-cell">
                          <div className="flex items-center gap-2 text-[12.5px] text-[#5C4940]">
                            <Mail size={13} className="text-[#9A3A18] shrink-0" />
                            <span>{admin.email}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => startEdit(admin)}
                              className="p-1.5 bg-[#FAF4EB] cursor-pointer text-[#2D1B16] rounded-lg border border-[#E8D9C7] hover:bg-[#2D1B16] hover:text-white transition-colors"
                              aria-label="Edit admin"
                            >
                              <Edit3 size={14} />
                            </button>
                            <button
                              type="button"
                              onClick={() => requestDeleteAdmin(admin)}
                              className="p-1.5 bg-[#FEF2F2] cursor-pointer text-[#B91C1C] rounded-lg border border-[#FECACA] hover:bg-[#DC2626] hover:text-white transition-colors"
                              aria-label="Delete admin"
                            >
                              <Trash2 size={14} />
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

      {/* Delete Admin Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-[#2D1B16]/55 backdrop-blur-xs"
            onClick={() => !deleting && setDeleteTarget(null)}
          />
          <div className="relative z-10 bg-[#FFFFFF] border border-[#E8D9C7] rounded-2xl p-5 max-w-sm w-full shadow-2xl space-y-4">
            <div>
              <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#B91C1C]">
                Confirm Removal
              </span>
              <h3 className="text-[17px] font-bold text-[#2D1B16] mt-0.5">
                Remove &ldquo;{deleteTarget.name}&rdquo;?
              </h3>
              <p className="text-[12.5px] text-[#6E5A4F] mt-1">
                This admin will lose panel access and be deleted from Firebase Auth &amp; Firestore.
              </p>
            </div>
            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-xl bg-[#FAF4EB] border border-[#E8D9C7] text-[12.5px] font-semibold text-[#2D1B16] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={confirmDeleteAdmin}
                className="px-4 py-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-[12.5px] font-semibold cursor-pointer disabled:opacity-60"
              >
                {deleting ? "Removing..." : "Remove Admin"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
