"use client";

import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { updateProduct, deleteProduct } from "@/services/productService";
import { toast } from "react-toastify";
import { hasProductStock } from "@/lib/storefrontCatalog";
import {
  X,
  Edit3,
  Trash2,
  UploadCloud,
  Search,
  Filter,
  Plus,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

export default function ProductTable() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [stockFilter, setStockFilter] = useState("all"); // "all" | "inStock" | "outOfStock"
  const [togglingId, setTogglingId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uploadingImageIdx, setUploadingImageIdx] = useState(null);
  const [newImages, setNewImages] = useState([]);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "products"),
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setProducts(data);
      },
      () => {
        toast.error("Unable to load products");
      }
    );

    return () => unsubscribe();
  }, []);

  const handleQuickStockToggle = async (product) => {
    const currentlyInStock = hasProductStock(product);
    const nextInStock = !currentlyInStock;

    setTogglingId(product.id);
    try {
      const existingVariants = Array.isArray(product.variants)
        ? product.variants
        : [];

      let nextVariants = existingVariants;
      if (
        nextInStock &&
        existingVariants.length > 0 &&
        existingVariants.every((v) => Number(v.stock || 0) <= 0)
      ) {
        nextVariants = existingVariants.map((v) => ({ ...v, stock: 25 }));
      }

      await updateProduct(product.id, {
        inStock: nextInStock,
        ...(existingVariants.length > 0 ? { variants: nextVariants } : {}),
      });

      toast.success(
        nextInStock
          ? `${product.name} marked In Stock`
          : `${product.name} marked Out of Stock`
      );
    } catch (error) {
      console.error("Quick stock toggle error:", error);
      toast.error("Failed to update stock status");
    } finally {
      setTogglingId(null);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteProduct(deleteTarget.id);
      toast.success("Product deleted successfully");
      setDeleteTarget(null);
    } catch (error) {
      toast.error("Failed to delete product");
    } finally {
      setDeleting(false);
    }
  };

  const openManageModal = (p) => {
    const clonedVariants = Array.isArray(p.variants)
      ? p.variants.map((v) => {
          const hasNum =
            v.stock !== undefined && v.stock !== null && v.stock !== "";
          return {
            label: v.label || "",
            price: Number(v.price || 0),
            stock: hasNum ? Number(v.stock) : p.inStock ? 25 : 0,
          };
        })
      : [];
    const clonedOffers = Array.isArray(p.tieredDiscounts)
      ? p.tieredDiscounts.map((o) => ({
          qty: Number(o.qty || 0),
          discount: Number(o.discount || 0),
        }))
      : [];

    setCurrentProduct({
      ...p,
      description: p.description || "",
      category: p.category || "",
      images: Array.isArray(p.images) ? [...p.images] : p.mainImage ? [p.mainImage] : [],
      variants: clonedVariants,
      tieredDiscounts: clonedOffers,
      inStock: hasProductStock(p),
    });
    setNewImages([]);
    setIsModalOpen(true);
  };

  const closeManageModal = () => {
    setIsModalOpen(false);
    setCurrentProduct(null);
    setNewImages([]);
  };

  const handleVariantChange = (idx, field, value) => {
    setCurrentProduct((prev) => {
      if (!prev) return prev;
      const updatedVariants = prev.variants.map((item, i) =>
        i === idx
          ? {
              ...item,
              [field]: field === "label" ? value : value === "" ? "" : Number(value),
            }
          : item
      );
      const nextState = { ...prev, variants: updatedVariants };
      if (field === "stock") {
        const total = updatedVariants.reduce(
          (sum, v) => sum + Math.max(0, Number(v.stock || 0)),
          0
        );
        nextState.inStock = total > 0;
      }
      return nextState;
    });
  };

  const saveChanges = async () => {
    if (!currentProduct?.name?.trim()) {
      toast.error("Product name is required");
      return;
    }
    setLoading(true);

    try {
      const cleanVariants = (currentProduct.variants || [])
        .filter((v) => v.label?.trim())
        .map((v) => ({
          label: v.label.trim(),
          price: Math.max(0, Number(v.price || 0)),
          stock: Math.max(0, Number(v.stock || 0)),
        }));

      const wantInStock = Boolean(currentProduct.inStock);
      const normalizedVariants =
        wantInStock &&
        cleanVariants.length > 0 &&
        cleanVariants.every((v) => v.stock <= 0)
          ? cleanVariants.map((v) => ({ ...v, stock: 25 }))
          : cleanVariants;

      const finalInStock = wantInStock;

      let uploadedNewImages = [];
      if (newImages.length > 0) {
        const { uploadImage } = await import("@/lib/cloudinary");
        uploadedNewImages = await Promise.all(
          newImages.map((img) => uploadImage(img.file))
        );
      }

      const finalImages = [
        ...(currentProduct.images || []),
        ...uploadedNewImages,
      ];

      const cleanOffers = (currentProduct.tieredDiscounts || [])
        .filter((o) => Number(o.qty) > 0 && Number(o.discount) > 0)
        .map((o) => ({ qty: Number(o.qty), discount: Number(o.discount) }));

      const { id: _docId, ...productFields } = currentProduct;
      await updateProduct(currentProduct.id, {
        ...productFields,
        name: currentProduct.name.trim(),
        description: (currentProduct.description || "").trim(),
        category: currentProduct.category || "",
        images: finalImages,
        mainImage: finalImages[0] || currentProduct.mainImage || "",
        variants: normalizedVariants,
        tieredDiscounts: cleanOffers,
        inStock: finalInStock,
      });

      toast.success("Product updated successfully");
      closeManageModal();
    } catch (err) {
      console.error("Save product changes error:", err);
      toast.error(err?.message || "Failed to save changes");
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter((p) => {
    const isStockAvailable = hasProductStock(p);
    if (stockFilter === "inStock" && !isStockAvailable) return false;
    if (stockFilter === "outOfStock" && isStockAvailable) return false;

    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name?.toLowerCase().includes(q) ||
      p.category?.toLowerCase().includes(q)
    );
  });

  const outOfStockCount = products.filter((p) => !hasProductStock(p)).length;

  return (
    <div className="space-y-3.5">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-2.5">
        <div>
          <span className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#9A3A18]">
            Catalog Records
          </span>
          <div className="flex items-center gap-2.5">
            <h2 className="text-[18px] lg:text-[20px] font-bold text-[#2D1B16] tracking-tight">
              Product List
            </h2>
            {outOfStockCount > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-[#FEF2F2] border border-[#FECACA] text-[10.5px] font-bold text-[#B91C1C]">
                {outOfStockCount} Out of Stock
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
          <div className="relative flex-1 min-w-[160px] lg:w-56">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8E6F5E]"
            />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-9 bg-[#FFFFFF] border border-[#E4D5C3] pl-9 pr-3 rounded-xl text-[12.5px] text-[#2D1B16] placeholder:text-[#A49084] outline-none focus:border-[#8B3516] transition-colors"
            />
          </div>

          <div className="relative">
            <Filter
              size={13}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#8E6F5E] pointer-events-none"
            />
            <select
              value={stockFilter}
              onChange={(e) => setStockFilter(e.target.value)}
              aria-label="Filter by stock status"
              className="appearance-none h-9 bg-[#FFFFFF] border border-[#E4D5C3] pl-8 pr-6 rounded-xl text-[12px] font-bold text-[#2D1B16] outline-none cursor-pointer focus:border-[#8B3516]"
            >
              <option value="all">All Stock ({products.length})</option>
              <option value="inStock">
                In Stock ({products.length - outOfStockCount})
              </option>
              <option value="outOfStock">
                Out of Stock ({outOfStockCount})
              </option>
            </select>
          </div>

          <span className="px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#E8D9C7] text-[11.5px] font-semibold text-[#5C4940] shrink-0">
            Showing {filteredProducts.length}
          </span>
        </div>
      </div>

      {/* Desktop Table View */}
      <div className="hidden xl:block bg-[#FFFFFF] rounded-2xl border border-[#E8D9C7] overflow-hidden shadow-[0_6px_18px_rgba(45,27,22,0.04)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FAF4EB] border-b border-[#E8D9C7]">
                <th className="px-4 py-3 text-[10.5px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                  Product Details
                </th>
                <th className="px-4 py-3 text-[10.5px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                  Pack Sizes &amp; Stock
                </th>
                <th className="px-4 py-3 text-[10.5px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                  Status (Click to Switch)
                </th>
                <th className="px-4 py-3 text-right text-[10.5px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1E6D8]">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="py-10 text-center text-[13px] font-medium text-[#75665D]"
                  >
                    No products match your filter.
                  </td>
                </tr>
              ) : (
                filteredProducts.map((p) => {
                  const isAvailable = hasProductStock(p);
                  const isBusy = togglingId === p.id;
                  return (
                    <tr
                      key={p.id}
                      className="group hover:bg-[#FFFCF7] transition-colors"
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={p.mainImage || "/nirvana-logo.avif"}
                            alt={p.name}
                            className="w-12 h-12 rounded-xl object-cover border border-[#E8D9C7] bg-[#FAF4EB] shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="font-bold text-[#2D1B16] text-[14px]">
                              {p.name}
                            </p>
                            <span className="inline-block mt-0.5 px-2 py-0.5 rounded-full bg-[#FAF1E6] border border-[#E5CFBA] text-[10.5px] font-semibold text-[#9A3A18]">
                              {p.category}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-3">
                        {Array.isArray(p.variants) && p.variants.length > 0 ? (
                          <div className="flex flex-wrap gap-1.5">
                            {p.variants.map((v, idx) => {
                              const hasNumericStock =
                                v.stock !== undefined &&
                                v.stock !== null &&
                                v.stock !== "";
                              const count = hasNumericStock ? Number(v.stock) : null;
                              const variantAvailable =
                                p.inStock && (count === null || count > 0);
                              return (
                                <span
                                  key={idx}
                                  className={`px-2 py-0.5 rounded-md border text-[11px] font-semibold ${
                                    variantAvailable
                                      ? "bg-[#FAF4EB] border-[#E8D9C7] text-[#2D1B16]"
                                      : "bg-[#FEF2F2] border-[#FECACA] text-[#B91C1C]"
                                  }`}
                                >
                                  {v.label}: {count === null ? "—" : count}
                                </span>
                              );
                            })}
                          </div>
                        ) : (
                          <span className="text-[12px] text-[#75665D]">
                            No pack sizes
                          </span>
                        )}
                      </td>

                      <td className="px-4 py-3">
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleQuickStockToggle(p)}
                          title={
                            isAvailable
                              ? "Click to mark Out of Stock"
                              : "Click to mark In Stock"
                          }
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11.5px] font-bold transition-all cursor-pointer disabled:opacity-60 ${
                            isAvailable
                              ? "bg-[#E8F6EE] hover:bg-[#D5EFE0] border-[#BDE2CB] text-[#175B34]"
                              : "bg-[#FEF2F2] hover:bg-[#8B3516] border-[#FECACA] hover:border-[#8B3516] text-[#B91C1C] hover:text-white"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              isAvailable ? "bg-[#1C6E3F]" : "bg-current"
                            }`}
                          />
                          <span>
                            {isBusy
                              ? "Updating..."
                              : isAvailable
                              ? "In Stock"
                              : "Out of Stock · Restock"}
                          </span>
                        </button>
                      </td>

                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => openManageModal(p)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#2D1B16] hover:bg-[#8B3516] text-white rounded-lg text-[11.5px] font-semibold cursor-pointer transition-colors"
                          >
                            <Edit3 size={13} />
                            <span>Edit</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setDeleteTarget(p)}
                            className="p-2 cursor-pointer bg-[#FEF2F2] hover:bg-[#DC2626] border border-[#FECACA] text-[#B91C1C] hover:text-white rounded-lg transition-colors"
                            aria-label="Delete product"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile / Tablet Card View */}
      <div className="xl:hidden grid grid-cols-1 lg:grid-cols-2 gap-3">
        {filteredProducts.length === 0 ? (
          <div className="col-span-full bg-[#FFFFFF] p-8 rounded-2xl border border-[#E8D9C7] text-center text-[13px] font-medium text-[#75665D]">
            No products match your filter.
          </div>
        ) : (
          filteredProducts.map((p) => {
            const isAvailable = hasProductStock(p);
            const isBusy = togglingId === p.id;
            return (
              <div
                key={p.id}
                className="bg-[#FFFFFF] p-3.5 rounded-xl border border-[#E8D9C7] shadow-2xs space-y-2.5"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={p.mainImage || "/nirvana-logo.avif"}
                    alt={p.name}
                    className="w-12 h-12 rounded-xl object-cover border border-[#E8D9C7] shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-[#2D1B16] text-[14px] truncate">
                      {p.name}
                    </h3>
                    <p className="text-[11px] font-semibold text-[#9A3A18] mt-0.5">
                      {p.category} · {p.variants?.length || 0} sizes
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => handleQuickStockToggle(p)}
                    className={`px-2.5 py-1 rounded-full text-[10.5px] font-bold shrink-0 cursor-pointer border transition-colors ${
                      isAvailable
                        ? "bg-[#E8F6EE] border-[#BDE2CB] text-[#175B34]"
                        : "bg-[#FEF2F2] border-[#FECACA] text-[#B91C1C]"
                    }`}
                  >
                    {isBusy
                      ? "..."
                      : isAvailable
                      ? "In Stock"
                      : "Out · Restock"}
                  </button>
                </div>

                {Array.isArray(p.variants) && p.variants.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {p.variants.map((v, idx) => {
                      const hasNum =
                        v.stock !== undefined &&
                        v.stock !== null &&
                        v.stock !== "";
                      return (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-md bg-[#FAF4EB] border border-[#E8D9C7] text-[10.5px] font-semibold text-[#5C4940]"
                        >
                          {v.label}: ₹{v.price} ({hasNum ? `${Number(v.stock)} left` : "—"})
                        </span>
                      );
                    })}
                  </div>
                )}

                <div className="flex gap-2 pt-0.5">
                  <button
                    type="button"
                    onClick={() => handleQuickStockToggle(p)}
                    disabled={isBusy}
                    className={`px-3 py-2 rounded-lg text-[11.5px] font-semibold cursor-pointer border transition-colors ${
                      isAvailable
                        ? "bg-[#FEF2F2] border-[#FECACA] text-[#B91C1C]"
                        : "bg-[#E8F6EE] border-[#BDE2CB] text-[#175B34]"
                    }`}
                  >
                    {isAvailable ? "Mark Out" : "Mark In Stock"}
                  </button>

                  <button
                    type="button"
                    onClick={() => openManageModal(p)}
                    className="flex-1 bg-[#2D1B16] hover:bg-[#8B3516] text-white py-2 rounded-lg text-[12px] font-semibold cursor-pointer transition-colors"
                  >
                    Edit Product
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeleteTarget(p)}
                    className="px-3.5 bg-[#FEF2F2] hover:bg-[#DC2626] border border-[#FECACA] text-[#B91C1C] hover:text-white cursor-pointer rounded-lg transition-colors"
                    aria-label="Delete product"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Edit Modal */}
      {isModalOpen && currentProduct && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5">
          <div
            className="absolute inset-0 bg-[#2D1B16]/55 backdrop-blur-sm"
            onClick={closeManageModal}
          />

          <div className="bg-[#FFFFFF] border border-[#E8D9C7] w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl shadow-2xl relative z-10 p-4 lg:p-5">
            <div className="flex justify-between items-center pb-3 border-b border-[#F1E6D8] mb-4">
              <div>
                <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#9A3A18]">
                  Modify Listing
                </span>
                <h3 className="text-[19px] font-bold text-[#2D1B16]">
                  Edit Product
                </h3>
              </div>

              <button
                type="button"
                onClick={closeManageModal}
                className="p-1.5 rounded-lg bg-[#FAF4EB] text-[#6E5A4F] hover:text-[#2D1B16] cursor-pointer"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4">
              {/* Stock Availability Banner */}
              <div
                className={`p-3 rounded-xl border flex flex-wrap items-center justify-between gap-2.5 ${
                  currentProduct.inStock
                    ? "bg-[#E8F6EE]/70 border-[#BDE2CB]"
                    : "bg-[#FEF2F2] border-[#FECACA]"
                }`}
              >
                <div className="flex items-center gap-2">
                  {currentProduct.inStock ? (
                    <CheckCircle2 size={16} className="text-[#175B34] shrink-0" />
                  ) : (
                    <AlertCircle size={16} className="text-[#B91C1C] shrink-0" />
                  )}
                  <div>
                    <p
                      className={`text-[12.5px] font-bold ${
                        currentProduct.inStock
                          ? "text-[#175B34]"
                          : "text-[#B91C1C]"
                      }`}
                    >
                      {currentProduct.inStock
                        ? "Product is In Stock"
                        : "Product is Currently Out of Stock"}
                    </p>
                    <p className="text-[11px] text-[#5C4940]">
                      Switch availability or set pack stock counts below.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setCurrentProduct((prev) => {
                      const nextInStock = !prev.inStock;
                      const updatedVariants =
                        nextInStock &&
                        prev.variants.length > 0 &&
                        prev.variants.every((v) => Number(v.stock || 0) <= 0)
                          ? prev.variants.map((v) => ({ ...v, stock: 25 }))
                          : prev.variants;
                      return {
                        ...prev,
                        inStock: nextInStock,
                        variants: updatedVariants,
                      };
                    })
                  }
                  className={`px-3.5 py-1.5 rounded-lg text-[11.5px] font-bold cursor-pointer transition-colors ${
                    currentProduct.inStock
                      ? "bg-[#FFFFFF] border border-[#FECACA] text-[#B91C1C] hover:bg-[#DC2626] hover:text-white"
                      : "bg-[#175B34] text-white hover:bg-[#124628]"
                  }`}
                >
                  {currentProduct.inStock
                    ? "Mark Out of Stock"
                    : "Mark In Stock"}
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10.5px] font-bold uppercase tracking-wider text-[#5C4940] mb-1">
                    Product Name
                  </label>
                  <input
                    value={currentProduct.name || ""}
                    onChange={(e) =>
                      setCurrentProduct({
                        ...currentProduct,
                        name: e.target.value,
                      })
                    }
                    className="w-full h-10 bg-[#FFFCF7] border border-[#E4D5C3] px-3.5 rounded-xl outline-none text-[13.5px] font-semibold text-[#2D1B16] focus:border-[#8B3516]"
                  />
                </div>

                <div>
                  <label className="block text-[10.5px] font-bold uppercase tracking-wider text-[#5C4940] mb-1">
                    Category
                  </label>
                  <select
                    value={currentProduct.category || ""}
                    onChange={(e) =>
                      setCurrentProduct({
                        ...currentProduct,
                        category: e.target.value,
                      })
                    }
                    className="w-full h-10 bg-[#FFFCF7] border border-[#E4D5C3] px-3.5 rounded-xl outline-none text-[13px] font-semibold text-[#2D1B16] focus:border-[#8B3516]"
                  >
                    <option value="">Select Category</option>
                    <option value="plain-makhana">Plain Makhana</option>
                    <option value="modern-spicy-makhana">
                      Modern Spicy Makhana
                    </option>
                    <option value="modern-makhana">
                      Modern Makhana (Legacy)
                    </option>
                    <option value="sweet-makhana">Sweet Makhana</option>
                    <option value="fusion-makhana">Fusion Spicy Makhana</option>
                    <option value="whey-protein">Whey Protein</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10.5px] font-bold uppercase tracking-wider text-[#5C4940] mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={currentProduct.description || ""}
                  onChange={(e) =>
                    setCurrentProduct({
                      ...currentProduct,
                      description: e.target.value,
                    })
                  }
                  className="w-full bg-[#FFFCF7] border border-[#E4D5C3] px-3.5 py-2 rounded-xl outline-none text-[13px] text-[#2D1B16] focus:border-[#8B3516]"
                />
              </div>

              {/* PRODUCT IMAGES */}
              <div className="space-y-2">
                <h4 className="text-[10.5px] font-bold uppercase tracking-wider text-[#5C4940]">
                  Product Images
                </h4>

                <div
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const files = Array.from(e.dataTransfer.files);
                    const updated = files.map((f) => ({
                      file: f,
                      url: URL.createObjectURL(f),
                    }));

                    setNewImages((prev) => [...prev, ...updated]);
                  }}
                  className="w-full p-3.5 border-2 border-dashed border-[#D2B9A1] rounded-xl bg-[#FAF4EB]"
                >
                  <label className="cursor-pointer inline-flex items-center gap-2 text-[12px] font-semibold text-[#9A3A18] hover:underline">
                    <UploadCloud size={15} />
                    <span>Upload or Drop Product Images</span>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const files = Array.from(e.target.files);
                        const updated = files.map((f) => ({
                          file: f,
                          url: URL.createObjectURL(f),
                        }));

                        setNewImages((prev) => [...prev, ...updated]);
                      }}
                    />
                  </label>

                  <div className="flex flex-wrap gap-2.5 mt-3">
                    {currentProduct.images?.map((img, i) => (
                      <div key={i} className="relative group">
                        <img
                          src={img}
                          alt={`Product ${i + 1}`}
                          className="w-16 h-16 object-cover rounded-xl border border-[#E8D9C7] bg-[#FFFFFF]"
                        />

                        <button
                          type="button"
                          onClick={() => {
                            const updated = currentProduct.images.filter(
                              (_, idx) => idx !== i
                            );
                            setCurrentProduct({
                              ...currentProduct,
                              images: updated,
                            });
                          }}
                          className="absolute -top-1.5 -right-1.5 bg-[#DC2626] cursor-pointer text-white rounded-full p-1 shadow-md"
                          aria-label="Delete image"
                        >
                          <Trash2 size={10} />
                        </button>

                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          id={`replace-${i}`}
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            try {
                              setUploadingImageIdx(i);
                              const { uploadImage } = await import(
                                "@/lib/cloudinary"
                              );
                              const url = await uploadImage(file);
                              setCurrentProduct((prev) => {
                                const updated = [...(prev.images || [])];
                                updated[i] = url;
                                return { ...prev, images: updated };
                              });
                              toast.success("Image replaced");
                            } catch (err) {
                              toast.error("Failed to upload replacement image");
                            } finally {
                              setUploadingImageIdx(null);
                            }
                          }}
                        />

                        <label
                          htmlFor={`replace-${i}`}
                          className="absolute bottom-0 inset-x-0 text-[9.5px] font-semibold text-center bg-[#2D1B16]/75 text-white py-0.5 rounded-b-xl cursor-pointer"
                        >
                          {uploadingImageIdx === i ? "..." : "Change"}
                        </label>
                      </div>
                    ))}

                    {newImages.map((img, i) => (
                      <div key={i} className="relative group">
                        <img
                          src={img.url}
                          alt={`New preview ${i + 1}`}
                          className="w-16 h-16 object-cover rounded-xl border border-[#E8D9C7]"
                        />

                        <button
                          type="button"
                          onClick={() => {
                            setNewImages(
                              newImages.filter((_, idx) => idx !== i)
                            );
                          }}
                          className="absolute -top-1.5 -right-1.5 bg-[#DC2626] cursor-pointer text-white rounded-full p-1 shadow-md"
                        >
                          <Trash2 size={10} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* VARIANTS */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-[10.5px] font-bold uppercase tracking-wider text-[#5C4940]">
                    Pack Sizes, Pricing (₹) &amp; Stock
                  </h4>
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentProduct((prev) => ({
                        ...prev,
                        variants: [
                          ...(prev.variants || []),
                          { label: "", price: "", stock: 25 },
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[#8B3516] hover:underline cursor-pointer"
                  >
                    <Plus size={13} /> Add Size
                  </button>
                </div>

                {(currentProduct.variants || []).length === 0 ? (
                  <p className="text-[12px] text-[#75665D] bg-[#FAF4EB] px-3 py-2 rounded-xl border border-[#EFE2D0]">
                    No pack sizes defined yet. Click &ldquo;+ Add Size&rdquo; to add one.
                  </p>
                ) : (
                  (currentProduct.variants || []).map((v, i) => (
                    <div
                      key={i}
                      className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] min-[480px]:grid-cols-[minmax(0,1.2fr)_100px_90px_auto] gap-2 items-end bg-[#FAF4EB]/55 min-[480px]:bg-transparent p-2.5 min-[480px]:p-0 rounded-xl border border-[#EFE2D0] min-[480px]:border-0"
                    >
                      <div className="col-span-full min-[480px]:col-span-1 space-y-0.5">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                          Size
                        </span>
                        <input
                          value={v.label}
                          placeholder="e.g. 250gm"
                          onChange={(e) =>
                            handleVariantChange(i, "label", e.target.value)
                          }
                          className="w-full bg-[#FFFCF7] border border-[#E4D5C3] px-3 py-2 rounded-xl text-[12.5px] font-semibold text-[#2D1B16] outline-none focus:border-[#8B3516]"
                        />
                      </div>

                      <div className="space-y-0.5">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                          Price (₹)
                        </span>
                        <input
                          type="number"
                          value={v.price}
                          onChange={(e) =>
                            handleVariantChange(i, "price", e.target.value)
                          }
                          className="w-full bg-[#FFFCF7] border border-[#E4D5C3] px-3 py-2 rounded-xl text-[12.5px] text-[#2D1B16] outline-none focus:border-[#8B3516]"
                        />
                      </div>

                      <div className="space-y-0.5">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                          Stock
                        </span>
                        <input
                          type="number"
                          value={v.stock}
                          onChange={(e) =>
                            handleVariantChange(i, "stock", e.target.value)
                          }
                          className="w-full bg-[#FFFCF7] border border-[#E4D5C3] px-3 py-2 rounded-xl text-[12.5px] text-[#2D1B16] outline-none focus:border-[#8B3516]"
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setCurrentProduct((prev) => ({
                            ...prev,
                            variants: prev.variants.filter((_, idx) => idx !== i),
                          }))
                        }
                        className="p-2 text-[#8E7769] hover:text-[#DC2626] cursor-pointer"
                        aria-label="Remove variant"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* OFFERS */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <h4 className="text-[10.5px] font-bold uppercase tracking-wider text-[#5C4940]">
                    Multi-Pack Discounts
                  </h4>

                  <button
                    type="button"
                    onClick={() => {
                      setCurrentProduct({
                        ...currentProduct,
                        tieredDiscounts: [
                          ...(currentProduct.tieredDiscounts || []),
                          { qty: "", discount: "" },
                        ],
                      });
                    }}
                    className="text-[11.5px] font-bold text-[#8B3516] hover:underline cursor-pointer"
                  >
                    + Add Discount
                  </button>
                </div>

                {(currentProduct.tieredDiscounts || []).map((offer, i) => (
                  <div key={i} className="flex gap-2.5 items-center">
                    <input
                      type="number"
                      value={offer.qty}
                      placeholder="Buy Qty"
                      onChange={(e) => {
                        setCurrentProduct((prev) => ({
                          ...prev,
                          tieredDiscounts: prev.tieredDiscounts.map((item, idx) =>
                            idx === i
                              ? { ...item, qty: Number(e.target.value) }
                              : item
                          ),
                        }));
                      }}
                      className="flex-1 bg-[#FFFCF7] border border-[#E4D5C3] px-3 py-2 rounded-xl text-[12.5px] text-[#2D1B16] outline-none focus:border-[#8B3516]"
                    />

                    <input
                      type="number"
                      value={offer.discount}
                      placeholder="% Off"
                      onChange={(e) => {
                        setCurrentProduct((prev) => ({
                          ...prev,
                          tieredDiscounts: prev.tieredDiscounts.map((item, idx) =>
                            idx === i
                              ? { ...item, discount: Number(e.target.value) }
                              : item
                          ),
                        }));
                      }}
                      className="flex-1 bg-[#FFFCF7] border border-[#E4D5C3] px-3 py-2 rounded-xl text-[12.5px] text-[#2D1B16] outline-none focus:border-[#8B3516]"
                    />

                    <button
                      type="button"
                      onClick={() => {
                        setCurrentProduct((prev) => ({
                          ...prev,
                          tieredDiscounts: prev.tieredDiscounts.filter(
                            (_, idx) => idx !== i
                          ),
                        }));
                      }}
                      className="p-2 text-[#DC2626] hover:bg-[#FEF2F2] rounded-lg cursor-pointer"
                      aria-label="Remove discount"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex gap-2.5 pt-2 border-t border-[#F1E6D8]">
                <button
                  type="button"
                  onClick={closeManageModal}
                  className="px-5 h-10 rounded-xl bg-[#FAF4EB] hover:bg-[#EFE2D0] border border-[#E8D9C7] text-[13px] font-semibold text-[#5C4940] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={saveChanges}
                  disabled={loading}
                  className="flex-1 h-10 bg-[#8B3516] hover:bg-[#6E2810] text-white rounded-xl text-[13px] font-semibold shadow-sm cursor-pointer transition-colors disabled:opacity-65"
                >
                  {loading ? "Saving Changes..." : "Save Changes"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Styled Delete Confirmation Modal */}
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
                Delete &ldquo;{deleteTarget.name}&rdquo;?
              </h3>
              <p className="text-[12.5px] text-[#6E5A4F] mt-1">
                This will permanently remove the product from Firestore and your storefront.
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
                onClick={confirmDelete}
                className="px-4 py-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-[12.5px] font-semibold cursor-pointer disabled:opacity-60"
              >
                {deleting ? "Deleting..." : "Delete Product"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
