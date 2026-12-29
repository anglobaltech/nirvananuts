"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { updateProduct, deleteProduct } from "@/services/productService";
import { toast } from "react-toastify";
import { X, Edit3, Trash2, UploadCloud } from "lucide-react";

export default function ProductTable() {
  const [products, setProducts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [newImages, setNewImages] = useState([]);

  const handleDelete = async (id) => {
    toast(
      ({ closeToast }) => (
        <div className="space-y-3">
          <p className="text-sm font-semibold text-[#2D1B16]">
            Are you sure you want to delete this product permanently?
          </p>

          <div className="flex gap-2.5">
            <button
              type="button"
              onClick={async () => {
                try {
                  await deleteProduct(id);
                  toast.success("Product deleted successfully");
                  fetchProducts();
                } catch (error) {
                  toast.error("Failed to Delete Product");
                }
                closeToast();
              }}
              className="px-4 py-1.5 bg-[#DC2626] text-white rounded-lg text-xs font-bold cursor-pointer"
            >
              Delete
            </button>

            <button
              type="button"
              onClick={closeToast}
              className="px-4 py-1.5 bg-[#FAF4EB] text-[#2D1B16] border border-[#E8D9C7] rounded-lg text-xs font-bold cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      ),
      {
        autoClose: false,
        closeOnClick: false,
      }
    );
  };

  const fetchProducts = async () => {
    try {
      const snapshot = await getDocs(collection(db, "products"));
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setProducts(data);
    } catch (error) {
      toast.error("Unable to Load Products");
    }
  };

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "products"),
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setProducts(data);
      },
      () => {
        toast.error("Unable to Load Products");
      }
    );

    return () => unsubscribe();
  }, []);

  const openManageModal = (p) => {
    setCurrentProduct({ ...p });
    setNewImages([]);
    setIsModalOpen(true);
  };
  const closeManageModal = () => {
    setIsModalOpen(false);
    setCurrentProduct(null);
    setNewImages([]);
  };

  const saveChanges = async () => {
    setLoading(true);

    try {
      const totalStock = (currentProduct.variants || []).reduce(
        (acc, v) => acc + Number(v.stock || 0),
        0
      );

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

      const { id: _docId, ...productFields } = currentProduct;
      await updateProduct(currentProduct.id, {
        ...productFields,
        images: finalImages,
        mainImage: finalImages[0] || "",
        inStock: totalStock > 0,
      });

      toast.success("Product Updated Successfully");
      fetchProducts();
      closeManageModal();
      setNewImages([]);
    } catch (err) {
      toast.error("Failed to Save Changes");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A3A18]">
            Catalog Records
          </span>
          <h2 className="text-[22px] sm:text-[26px] font-bold text-[#2D1B16] tracking-tight">
            Product List
          </h2>
        </div>
        <span className="px-3.5 py-1 rounded-full bg-[#FFFFFF] border border-[#E8D9C7] text-[12px] font-semibold text-[#5C4940]">
          {products.length} {products.length === 1 ? "Product" : "Products"}
        </span>
      </div>

      {/* Desktop Table View */}
      <div className="hidden lg:block bg-[#FFFFFF] rounded-[24px] border border-[#E8D9C7] overflow-hidden shadow-[0_8px_24px_rgba(45,27,22,0.04)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FAF4EB] border-b border-[#E8D9C7]">
                <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                  Product Details
                </th>
                <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                  Variants
                </th>
                <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                  Status
                </th>
                <th className="px-6 py-4 text-right text-[11px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1E6D8]">
              {products.map((p) => (
                <tr
                  key={p.id}
                  className="group hover:bg-[#FFFCF7] transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <img
                        src={p.mainImage || "/nirvana-logo.avif"}
                        alt={p.name}
                        className="w-16 h-16 rounded-xl object-cover border border-[#E8D9C7] bg-[#FAF4EB] shrink-0"
                      />
                      <div>
                        <p className="font-bold text-[#2D1B16] text-[15px]">
                          {p.name}
                        </p>
                        <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-[#FAF1E6] border border-[#E5CFBA] text-[11px] font-semibold text-[#9A3A18]">
                          {p.category}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4 text-[13px] font-medium text-[#5C4940]">
                    {p.variants?.length || 0} pack sizes
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11.5px] font-bold ${
                        p.inStock
                          ? "bg-[#E8F6EE] border-[#BDE2CB] text-[#175B34]"
                          : "bg-[#FEF2F2] border-[#FECACA] text-[#B91C1C]"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          p.inStock ? "bg-[#1C6E3F]" : "bg-[#DC2626]"
                        }`}
                      />
                      {p.inStock ? "In Stock" : "Out of Stock"}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => openManageModal(p)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#2D1B16] hover:bg-[#8B3516] text-white rounded-xl text-[12px] font-semibold cursor-pointer transition-colors"
                      >
                        <Edit3 size={14} />
                        <span>Edit</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(p.id)}
                        className="p-2.5 cursor-pointer bg-[#FEF2F2] hover:bg-[#DC2626] border border-[#FECACA] text-[#B91C1C] hover:text-white rounded-xl transition-colors"
                        aria-label="Delete product"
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

      {/* Mobile Card View */}
      <div className="lg:hidden grid gap-4">
        {products.map((p) => (
          <div
            key={p.id}
            className="bg-[#FFFFFF] p-4 rounded-2xl border border-[#E8D9C7] shadow-2xs space-y-4"
          >
            <div className="flex items-center gap-3.5">
              <img
                src={p.mainImage || "/nirvana-logo.avif"}
                alt={p.name}
                className="w-16 h-16 rounded-xl object-cover border border-[#E8D9C7]"
              />
              <div className="min-w-0 flex-1">
                <h3 className="font-bold text-[#2D1B16] text-[15px] truncate">
                  {p.name}
                </h3>
                <p className="text-[11.5px] font-semibold text-[#9A3A18] mt-0.5">
                  {p.category}
                </p>
              </div>
              <span
                className={`px-2.5 py-1 rounded-full text-[10.5px] font-bold shrink-0 ${
                  p.inStock
                    ? "bg-[#E8F6EE] text-[#175B34]"
                    : "bg-[#FEF2F2] text-[#B91C1C]"
                }`}
              >
                {p.inStock ? "In Stock" : "Out"}
              </span>
            </div>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => openManageModal(p)}
                className="flex-1 bg-[#2D1B16] hover:bg-[#8B3516] text-white py-2.5 rounded-xl text-[12px] font-semibold cursor-pointer transition-colors"
              >
                Edit Product
              </button>

              <button
                type="button"
                onClick={() => handleDelete(p.id)}
                className="px-4 bg-[#FEF2F2] hover:bg-[#DC2626] border border-[#FECACA] text-[#B91C1C] hover:text-white cursor-pointer rounded-xl transition-colors"
                aria-label="Delete product"
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Modal */}
      {isModalOpen && currentProduct && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div
            className="absolute inset-0 bg-[#2D1B16]/55 backdrop-blur-sm"
            onClick={closeManageModal}
          />

          <div className="bg-[#FFFFFF] border border-[#E8D9C7] w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-[24px] shadow-2xl relative z-10 p-5 sm:p-7">
            <div className="flex justify-between items-center pb-4 border-b border-[#F1E6D8] mb-5">
              <div>
                <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#9A3A18]">
                  Modify Listing
                </span>
                <h3 className="text-[20px] font-bold text-[#2D1B16]">
                  Edit Product
                </h3>
              </div>

              <button
                type="button"
                onClick={closeManageModal}
                className="p-2 rounded-xl bg-[#FAF4EB] text-[#6E5A4F] hover:text-[#2D1B16] cursor-pointer"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5C4940] mb-1.5">
                  Product Name
                </label>
                <input
                  value={currentProduct.name}
                  onChange={(e) =>
                    setCurrentProduct({
                      ...currentProduct,
                      name: e.target.value,
                    })
                  }
                  className="w-full h-11 bg-[#FFFCF7] border border-[#E4D5C3] px-4 rounded-xl outline-none text-[15px] font-semibold text-[#2D1B16] focus:border-[#8B3516]"
                />
              </div>

              {/* PRODUCT IMAGES */}
              <div className="space-y-2.5">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#5C4940]">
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
                  className="w-full p-4 border-2 border-dashed border-[#D2B9A1] rounded-2xl bg-[#FAF4EB]"
                >
                  <label className="cursor-pointer inline-flex items-center gap-2 text-[12.5px] font-semibold text-[#9A3A18] hover:underline">
                    <UploadCloud size={16} />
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

                  <div className="flex flex-wrap gap-3 mt-4">
                    {currentProduct.images?.map((img, i) => (
                      <div key={i} className="relative group">
                        <img
                          src={img}
                          alt={`Product ${i + 1}`}
                          className="w-20 h-20 object-cover rounded-xl border border-[#E8D9C7] bg-[#FFFFFF]"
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
                          className="absolute -top-2 -right-2 bg-[#DC2626] cursor-pointer text-white rounded-full p-1 shadow-md"
                          aria-label="Delete image"
                        >
                          <Trash2 size={11} />
                        </button>

                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          id={`replace-${i}`}
                          onChange={async (e) => {
                            const file = e.target.files[0];
                            if (!file) return;

                            const { uploadImage } = await import(
                              "@/lib/cloudinary"
                            );
                            const url = await uploadImage(file);

                            const updated = [...currentProduct.images];
                            updated[i] = url;

                            setCurrentProduct({
                              ...currentProduct,
                              images: updated,
                            });
                          }}
                        />

                        <label
                          htmlFor={`replace-${i}`}
                          className="absolute bottom-0 inset-x-0 text-[10px] font-semibold text-center bg-[#2D1B16]/75 text-white py-0.5 rounded-b-xl cursor-pointer"
                        >
                          Change
                        </label>
                      </div>
                    ))}

                    {newImages.map((img, i) => (
                      <div key={i} className="relative group">
                        <img
                          src={img.url}
                          alt={`New preview ${i + 1}`}
                          className="w-20 h-20 object-cover rounded-xl border border-[#E8D9C7]"
                        />

                        <button
                          type="button"
                          onClick={() => {
                            setNewImages(
                              newImages.filter((_, idx) => idx !== i)
                            );
                          }}
                          className="absolute -top-2 -right-2 bg-[#DC2626] cursor-pointer text-white rounded-full p-1 shadow-md"
                        >
                          <Trash2 size={11} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* VARIANTS */}
              <div className="space-y-2.5">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#5C4940]">
                  Product Variants (Size / Price ₹ / Stock)
                </h4>

                {(currentProduct.variants || []).map((v, i) => (
                  <div
                    key={i}
                    className="grid grid-cols-2 min-[460px]:grid-cols-3 gap-2.5 bg-[#FAF4EB]/55 min-[460px]:bg-transparent p-2.5 min-[460px]:p-0 rounded-xl border border-[#EFE2D0] min-[460px]:border-0"
                  >
                    <div className="col-span-2 min-[460px]:col-span-1 space-y-1">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                        Size
                      </span>
                      <input
                        value={v.label}
                        className="w-full bg-[#FAF4EB] border border-[#E8D9C7] px-3 py-2 rounded-xl text-[13px] font-semibold text-[#5C4940] outline-none"
                        readOnly
                      />
                    </div>

                    <div className="space-y-1">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                        Price (₹)
                      </span>
                      <input
                        type="number"
                        value={v.price}
                        onChange={(e) => {
                          const upd = [...currentProduct.variants];
                          upd[i].price = Number(e.target.value);

                          setCurrentProduct({
                            ...currentProduct,
                            variants: upd,
                          });
                        }}
                        className="w-full bg-[#FFFCF7] border border-[#E4D5C3] px-3 py-2 rounded-xl text-[13px] text-[#2D1B16] outline-none focus:border-[#8B3516]"
                      />
                    </div>

                    <div className="space-y-1">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#6E5A4F]">
                        Stock
                      </span>
                      <input
                        type="number"
                        value={v.stock}
                        onChange={(e) => {
                          const upd = [...currentProduct.variants];
                          upd[i].stock = Number(e.target.value);

                          setCurrentProduct({
                            ...currentProduct,
                            variants: upd,
                          });
                        }}
                        className="w-full bg-[#FFFCF7] border border-[#E4D5C3] px-3 py-2 rounded-xl text-[13px] text-[#2D1B16] outline-none focus:border-[#8B3516]"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* OFFERS */}
              <div className="space-y-2.5">
                <div className="flex justify-between items-center">
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#5C4940]">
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
                    className="text-[12px] font-bold text-[#8B3516] hover:underline cursor-pointer"
                  >
                    + Add Discount
                  </button>
                </div>

                {(currentProduct.tieredDiscounts || []).map((offer, i) => (
                  <div key={i} className="flex gap-3 items-center">
                    <input
                      type="number"
                      value={offer.qty}
                      placeholder="Quantity"
                      onChange={(e) => {
                        const upd = [...currentProduct.tieredDiscounts];
                        upd[i].qty = Number(e.target.value);

                        setCurrentProduct({
                          ...currentProduct,
                          tieredDiscounts: upd,
                        });
                      }}
                      className="flex-1 bg-[#FFFCF7] border border-[#E4D5C3] px-3 py-2.5 rounded-xl text-[13px] text-[#2D1B16] outline-none focus:border-[#8B3516]"
                    />

                    <input
                      type="number"
                      value={offer.discount}
                      placeholder="% Off"
                      onChange={(e) => {
                        const upd = [...currentProduct.tieredDiscounts];
                        upd[i].discount = Number(e.target.value);

                        setCurrentProduct({
                          ...currentProduct,
                          tieredDiscounts: upd,
                        });
                      }}
                      className="flex-1 bg-[#FFFCF7] border border-[#E4D5C3] px-3 py-2.5 rounded-xl text-[13px] text-[#2D1B16] outline-none focus:border-[#8B3516]"
                    />

                    <button
                      type="button"
                      onClick={() => {
                        const upd = currentProduct.tieredDiscounts.filter(
                          (_, idx) => idx !== i
                        );

                        setCurrentProduct({
                          ...currentProduct,
                          tieredDiscounts: upd,
                        });
                      }}
                      className="p-2 text-[#DC2626] hover:bg-[#FEF2F2] rounded-lg cursor-pointer"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={saveChanges}
                disabled={loading}
                className="w-full h-12 bg-[#8B3516] hover:bg-[#6E2810] text-white rounded-full text-[13.5px] font-semibold shadow-sm cursor-pointer transition-colors disabled:opacity-65"
              >
                {loading ? "Saving Changes..." : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
