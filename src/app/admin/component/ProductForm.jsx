"use client";

import { useState } from "react";
import { uploadImage } from "@/lib/cloudinary";
import { createProduct } from "@/services/productService";
import { toast } from "react-toastify";
import { Plus, Trash2, Image as ImageIcon, Layers, Tag } from "lucide-react";

export default function ProductForm({ onCreated, onCancel }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  const [variants, setVariants] = useState([
    { label: "250gm", price: "", stock: "25" },
    { label: "500gm", price: "", stock: "25" },
  ]);

  const [offers, setOffers] = useState([{ qty: 2, discount: 10 }]);

  const addVariant = () =>
    setVariants([...variants, { label: "", price: "", stock: "25" }]);
  const updateVariant = (i, field, value) => {
    setVariants((prev) =>
      prev.map((item, idx) => (idx === i ? { ...item, [field]: value } : item))
    );
  };
  const removeVariant = (i) =>
    setVariants(variants.filter((_, idx) => idx !== i));

  const addOffer = () => setOffers([...offers, { qty: "", discount: "" }]);
  const updateOffer = (i, field, value) => {
    setOffers((prev) =>
      prev.map((item, idx) => (idx === i ? { ...item, [field]: value } : item))
    );
  };
  const removeOffer = (i) => setOffers(offers.filter((_, idx) => idx !== i));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !category || images.length === 0) {
      toast.error("Please fill product name, category, and add at least one image");
      return;
    }
    setLoading(true);
    try {
      const uploadedImages = await Promise.all(
        images.map((img) => uploadImage(img))
      );
      const cleanVariants = variants
        .filter((v) => v.label?.trim() && Number(v.price) > 0)
        .map((v) => ({
          label: v.label.trim(),
          price: Number(v.price),
          stock: Math.max(0, Number(v.stock || 0)),
        }));

      const totalStock = cleanVariants.reduce(
        (acc, curr) => acc + curr.stock,
        0
      );
      const cleanOffers = offers
        .filter((o) => Number(o.qty) > 0 && Number(o.discount) > 0)
        .map((o) => ({ qty: Number(o.qty), discount: Number(o.discount) }));

      await createProduct({
        name: name.trim(),
        description: description.trim(),
        category,
        images: uploadedImages,
        mainImage: uploadedImages?.[0] || "",
        variants: cleanVariants,
        tieredDiscounts: cleanOffers,
        inStock: cleanVariants.length === 0 ? true : totalStock > 0,
        createdAt: new Date(),
      });

      toast.success("Product Added Successfully");
      setName("");
      setDescription("");
      setCategory("");
      setImages([]);
      setVariants([
        { label: "250gm", price: "", stock: "25" },
        { label: "500gm", price: "", stock: "25" },
      ]);
      setOffers([{ qty: 2, discount: 10 }]);
      onCreated?.();
    } catch (err) {
      toast.error(err?.message || "Failed to Add Product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full bg-[#FFFFFF] border border-[#E8D9C7] shadow-[0_6px_18px_rgba(45,27,22,0.04)] p-4 lg:p-5 rounded-2xl space-y-4"
    >
      <div className="flex flex-wrap justify-between items-center gap-2.5 border-b border-[#F1E6D8] pb-3">
        <div>
          <span className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#9A3A18]">
            Create Listing
          </span>
          <h2 className="text-[17px] lg:text-[19px] font-bold text-[#2D1B16] tracking-tight">
            Add New Product
          </h2>
        </div>

        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#FAF4EB] border border-[#E8D9C7]">
          <span
            className={`w-2 h-2 rounded-full ${
              loading ? "bg-[#D97706] animate-pulse" : "bg-[#1C633B]"
            }`}
          />
          <span className="text-[11px] font-semibold text-[#5C4940]">
            {loading ? "Uploading Images..." : "Ready"}
          </span>
        </div>
      </div>

      {/* Inputs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
        <div className="space-y-1">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5C4940]">
            Product Name
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Plain Classic Makhana"
            className="w-full h-10 bg-[#FFFCF7] border border-[#E4D5C3] px-3.5 rounded-xl text-[13px] text-[#2D1B16] placeholder:text-[#A49084] outline-none focus:border-[#8B3516] focus:bg-[#FFFFFF] transition-colors"
            required
          />
        </div>

        <div className="space-y-1">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5C4940]">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full h-10 bg-[#FFFCF7] border border-[#E4D5C3] px-3.5 rounded-xl text-[13px] text-[#2D1B16] outline-none focus:border-[#8B3516] focus:bg-[#FFFFFF] transition-colors"
            required
          >
            <option value="">Select Category</option>
            <option value="plain-makhana">Plain Makhana</option>
            <option value="modern-spicy-makhana">Modern Spicy Makhana</option>
            <option value="sweet-makhana">Sweet Makhana</option>
            <option value="fusion-makhana">Fusion Spicy Makhana</option>
            <option value="whey-protein">Whey Protein</option>
          </select>
        </div>
      </div>

      <div className="space-y-1">
        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5C4940]">
          Product Description
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Write a concise description of the product..."
          className="w-full bg-[#FFFCF7] border border-[#E4D5C3] p-3 rounded-xl min-h-[76px] text-[13px] text-[#2D1B16] placeholder:text-[#A49084] outline-none focus:border-[#8B3516] focus:bg-[#FFFFFF] transition-colors"
        />
      </div>

      {/* Image Gallery */}
      <div className="bg-[#FAF4EB] p-3.5 rounded-xl border border-[#EFE2D0]">
        <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9A3A18] mb-2.5 flex items-center gap-1.5">
          <ImageIcon size={14} /> Product Images
        </h3>
        <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 gap-2.5">
          <label className="aspect-square flex flex-col items-center justify-center border-2 border-dashed border-[#D2B9A1] bg-[#FFFFFF] rounded-xl cursor-pointer hover:border-[#8B3516] transition-colors text-[#8E6F5E] hover:text-[#8B3516] gap-1">
            <Plus size={20} />
            <span className="text-[10px] font-bold uppercase">Add</span>
            <input
              type="file"
              multiple
              className="hidden"
              onChange={(e) =>
                setImages([...images, ...Array.from(e.target.files)])
              }
            />
          </label>
          {images.map((img, i) => (
            <div key={i} className="relative aspect-square group">
              <img
                src={URL.createObjectURL(img)}
                alt={`Upload preview ${i + 1}`}
                className="w-full h-full object-cover rounded-xl border border-[#E8D9C7]"
              />
              <button
                type="button"
                onClick={() => setImages(images.filter((_, idx) => idx !== i))}
                className="cursor-pointer absolute -top-2 -right-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white p-1.5 rounded-full shadow-md transition-colors"
                aria-label="Remove image"
              >
                <Trash2 size={11} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Variants and Offers */}
      <div className="grid xl:grid-cols-2 gap-4">
        <div className="space-y-2.5">
          <div className="flex justify-between items-center">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9A3A18] flex items-center gap-1.5">
              <Layers size={14} /> Pack Sizes &amp; Pricing
            </h3>
            <button
              type="button"
              onClick={addVariant}
              className="text-[11.5px] font-bold text-[#8B3516] hover:underline cursor-pointer"
            >
              + Add Size
            </button>
          </div>
          <div className="space-y-2">
            {variants.map((v, i) => (
              <div
                key={i}
                className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] min-[520px]:grid-cols-[minmax(0,1.2fr)_96px_86px_auto] gap-2 items-center bg-[#FAF4EB]/55 min-[520px]:bg-transparent p-2 min-[520px]:p-0 rounded-xl border border-[#EFE2D0] min-[520px]:border-0"
              >
                <input
                  placeholder="Size (e.g. 250gm)"
                  value={v.label}
                  onChange={(e) => updateVariant(i, "label", e.target.value)}
                  className="col-span-full min-[520px]:col-span-1 w-full bg-[#FFFCF7] border border-[#E4D5C3] px-3 py-2 rounded-xl text-[12.5px] text-[#2D1B16] outline-none focus:border-[#8B3516] focus:bg-[#FFFFFF]"
                />
                <input
                  type="number"
                  placeholder="Price (₹)"
                  value={v.price}
                  onChange={(e) => updateVariant(i, "price", e.target.value)}
                  className="w-full bg-[#FFFCF7] border border-[#E4D5C3] px-3 py-2 rounded-xl text-[12.5px] text-[#2D1B16] outline-none focus:border-[#8B3516] focus:bg-[#FFFFFF]"
                />
                <input
                  type="number"
                  placeholder="Stock"
                  value={v.stock}
                  onChange={(e) => updateVariant(i, "stock", e.target.value)}
                  className="w-full bg-[#FFFCF7] border border-[#E4D5C3] px-3 py-2 rounded-xl text-[12.5px] text-[#2D1B16] outline-none focus:border-[#8B3516] focus:bg-[#FFFFFF]"
                />
                <button
                  type="button"
                  onClick={() => removeVariant(i)}
                  className="justify-self-end p-1.5 text-[#8E7769] hover:text-[#DC2626] cursor-pointer transition-colors"
                  aria-label="Remove size"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          <div className="flex justify-between items-center">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9A3A18] flex items-center gap-1.5">
              <Tag size={14} /> Multi-Pack Discounts
            </h3>
            <button
              type="button"
              onClick={addOffer}
              className="text-[11.5px] font-bold text-[#8B3516] hover:underline cursor-pointer"
            >
              + Add Offer
            </button>
          </div>
          <div className="space-y-2">
            {offers.map((o, i) => (
              <div
                key={i}
                className="flex flex-wrap min-[480px]:flex-nowrap items-center gap-2 bg-[#FAF4EB] border border-[#EFE2D0] px-3 py-2 rounded-xl"
              >
                <div className="flex items-center gap-2 flex-1 min-w-[100px]">
                  <span className="text-[10.5px] font-bold uppercase text-[#6E5A4F] shrink-0">
                    Buy Qty
                  </span>
                  <input
                    type="number"
                    value={o.qty}
                    onChange={(e) => updateOffer(i, "qty", e.target.value)}
                    className="w-full min-w-0 bg-[#FFFFFF] border border-[#E4D5C3] px-2.5 py-1.5 rounded-lg text-[12.5px] font-bold text-[#2D1B16] outline-none"
                  />
                </div>
                <div className="flex items-center gap-2 flex-1 min-w-[100px]">
                  <span className="text-[10.5px] font-bold uppercase text-[#9A3A18] shrink-0">
                    Off %
                  </span>
                  <input
                    type="number"
                    value={o.discount}
                    onChange={(e) => updateOffer(i, "discount", e.target.value)}
                    className="w-full min-w-0 bg-[#FFFFFF] border border-[#E4D5C3] px-2.5 py-1.5 rounded-lg text-[12.5px] font-bold text-[#9A3A18] outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeOffer(i)}
                  className="p-1.5 text-[#8E7769] hover:text-[#DC2626] cursor-pointer"
                  aria-label="Remove offer"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-2.5 border-t border-[#F1E6D8] flex flex-wrap items-center gap-2.5">
        <button
          type="submit"
          disabled={loading}
          className="w-full sm:w-auto bg-[#8B3516] hover:bg-[#6E2810] text-[#FFFFFF] px-5 py-2.5 rounded-xl text-[13px] font-semibold shadow-sm transition-colors cursor-pointer disabled:opacity-65"
        >
          {loading ? "Saving Product..." : "Add Product"}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="w-full sm:w-auto bg-[#FAF4EB] hover:bg-[#F0E3D2] border border-[#E8D9C7] text-[#5C4940] px-4 py-2.5 rounded-xl text-[13px] font-semibold transition-colors cursor-pointer"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
