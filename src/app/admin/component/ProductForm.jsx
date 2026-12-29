"use client";

import { useState } from "react";
import { uploadImage } from "@/lib/cloudinary";
import { createProduct } from "@/services/productService";
import { toast } from "react-toastify";
import { Plus, Trash2, Image as ImageIcon, Layers, Tag } from "lucide-react";

export default function ProductForm() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  const [variants, setVariants] = useState([
    { label: "250gm", price: "", stock: "" },
    { label: "500gm", price: "", stock: "" },
  ]);

  const [offers, setOffers] = useState([{ qty: 2, discount: 10 }]);

  const addVariant = () =>
    setVariants([...variants, { label: "", price: "", stock: "" }]);
  const updateVariant = (i, field, value) => {
    const updated = [...variants];
    updated[i][field] = value;
    setVariants(updated);
  };
  const removeVariant = (i) =>
    setVariants(variants.filter((_, idx) => idx !== i));

  const addOffer = () => setOffers([...offers, { qty: "", discount: "" }]);
  const updateOffer = (i, field, value) => {
    const updated = [...offers];
    updated[i][field] = value;
    setOffers(updated);
  };
  const removeOffer = (i) => setOffers(offers.filter((_, idx) => idx !== i));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!category || images.length === 0) {
      toast.error("Please fill all required fields");
      return;
    }
    setLoading(true);
    try {
      const uploadedImages = await Promise.all(
        images.map((img) => uploadImage(img))
      );
      const cleanVariants = variants
        .filter((v) => v.label && v.price)
        .map((v) => ({
          label: v.label,
          price: Number(v.price),
          stock: Number(v.stock || 0),
        }));

      const totalStock = cleanVariants.reduce(
        (acc, curr) => acc + curr.stock,
        0
      );
      const cleanOffers = offers
        .filter((o) => o.qty && o.discount)
        .map((o) => ({ qty: Number(o.qty), discount: Number(o.discount) }));

      await createProduct({
        name,
        description,
        category,
        images: uploadedImages,
        mainImage: uploadedImages?.[0] || "",
        variants: cleanVariants,
        tieredDiscounts: cleanOffers,
        inStock: totalStock > 0,
        createdAt: new Date(),
      });

      toast.success("Product Added Successfully");
      setName("");
      setImages([]);
    } catch (err) {
      toast.error("Failed to Add Product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full bg-[#FFFFFF] border border-[#E8D9C7] shadow-[0_8px_24px_rgba(45,27,22,0.04)] p-5 sm:p-7 rounded-[24px] space-y-6"
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-[#F1E6D8] pb-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A3A18]">
            Create Listing
          </span>
          <h2 className="text-[20px] sm:text-[22px] font-bold text-[#2D1B16] tracking-tight">
            Add New Product
          </h2>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF4EB] border border-[#E8D9C7]">
          <span
            className={`w-2 h-2 rounded-full ${
              loading ? "bg-[#D97706] animate-pulse" : "bg-[#1C633B]"
            }`}
          />
          <span className="text-[11.5px] font-semibold text-[#5C4940]">
            {loading ? "Uploading Images..." : "Ready"}
          </span>
        </div>
      </div>

      {/* Inputs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
        <div className="space-y-1.5">
          <label className="block text-[11.5px] font-bold uppercase tracking-wider text-[#5C4940]">
            Product Name
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Plain Classic Makhana"
            className="w-full h-11 bg-[#FFFCF7] border border-[#E4D5C3] px-4 rounded-xl text-[13.5px] text-[#2D1B16] placeholder:text-[#A49084] outline-none focus:border-[#8B3516] focus:bg-[#FFFFFF] transition-colors"
            required
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-[11.5px] font-bold uppercase tracking-wider text-[#5C4940]">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full h-11 bg-[#FFFCF7] border border-[#E4D5C3] px-4 rounded-xl text-[13.5px] text-[#2D1B16] outline-none focus:border-[#8B3516] focus:bg-[#FFFFFF] transition-colors"
            required
          >
            <option value="">Select Category</option>
            <option value="plain-makhana">Plain Makhana</option>
            <option value="modern-makhana">Modern Spicy Makhana</option>
            <option value="sweet-makhana">Sweet Makhana</option>
            <option value="fusion-makhana">Fusion Spicy Makhana</option>
            <option value="whey-protein">Whey Protein</option>
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-[11.5px] font-bold uppercase tracking-wider text-[#5C4940]">
          Product Description
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Write a concise description of the product..."
          className="w-full bg-[#FFFCF7] border border-[#E4D5C3] p-4 rounded-xl min-h-[100px] text-[13.5px] text-[#2D1B16] placeholder:text-[#A49084] outline-none focus:border-[#8B3516] focus:bg-[#FFFFFF] transition-colors"
        />
      </div>

      {/* Image Gallery */}
      <div className="bg-[#FAF4EB] p-4 sm:p-5 rounded-2xl border border-[#EFE2D0]">
        <h3 className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#9A3A18] mb-3.5 flex items-center gap-2">
          <ImageIcon size={15} /> Product Images
        </h3>
        <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 gap-3">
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
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#9A3A18] flex items-center gap-2">
              <Layers size={15} /> Pack Sizes &amp; Pricing
            </h3>
            <button
              type="button"
              onClick={addVariant}
              className="text-[12px] font-bold text-[#8B3516] hover:underline cursor-pointer"
            >
              + Add Size
            </button>
          </div>
          <div className="space-y-2.5">
            {variants.map((v, i) => (
              <div
                key={i}
                className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] min-[520px]:grid-cols-[minmax(0,1.2fr)_105px_95px_auto] gap-2 items-center bg-[#FAF4EB]/55 min-[520px]:bg-transparent p-2.5 min-[520px]:p-0 rounded-xl border border-[#EFE2D0] min-[520px]:border-0"
              >
                <input
                  placeholder="Size (e.g. 250gm)"
                  value={v.label}
                  onChange={(e) => updateVariant(i, "label", e.target.value)}
                  className="col-span-full min-[520px]:col-span-1 w-full bg-[#FFFCF7] border border-[#E4D5C3] px-3 py-2.5 rounded-xl text-[13px] text-[#2D1B16] outline-none focus:border-[#8B3516] focus:bg-[#FFFFFF]"
                />
                <input
                  type="number"
                  placeholder="Price (₹)"
                  value={v.price}
                  onChange={(e) => updateVariant(i, "price", e.target.value)}
                  className="w-full bg-[#FFFCF7] border border-[#E4D5C3] px-3 py-2.5 rounded-xl text-[13px] text-[#2D1B16] outline-none focus:border-[#8B3516] focus:bg-[#FFFFFF]"
                />
                <input
                  type="number"
                  placeholder="Stock"
                  value={v.stock}
                  onChange={(e) => updateVariant(i, "stock", e.target.value)}
                  className="w-full bg-[#FFFCF7] border border-[#E4D5C3] px-3 py-2.5 rounded-xl text-[13px] text-[#2D1B16] outline-none focus:border-[#8B3516] focus:bg-[#FFFFFF]"
                />
                <button
                  type="button"
                  onClick={() => removeVariant(i)}
                  className="justify-self-end p-2 text-[#8E7769] hover:text-[#DC2626] cursor-pointer transition-colors"
                  aria-label="Remove size"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#9A3A18] flex items-center gap-2">
              <Tag size={15} /> Multi-Pack Discounts
            </h3>
            <button
              type="button"
              onClick={addOffer}
              className="text-[12px] font-bold text-[#8B3516] hover:underline cursor-pointer"
            >
              + Add Offer
            </button>
          </div>
          <div className="space-y-2.5">
            {offers.map((o, i) => (
              <div
                key={i}
                className="flex flex-wrap min-[480px]:flex-nowrap items-center gap-2.5 sm:gap-3 bg-[#FAF4EB] border border-[#EFE2D0] px-3.5 py-2.5 rounded-xl"
              >
                <div className="flex items-center gap-2 flex-1 min-w-[110px]">
                  <span className="text-[11px] font-bold uppercase text-[#6E5A4F] shrink-0">
                    Buy Qty
                  </span>
                  <input
                    type="number"
                    value={o.qty}
                    onChange={(e) => updateOffer(i, "qty", e.target.value)}
                    className="w-full min-w-0 bg-[#FFFFFF] border border-[#E4D5C3] px-2.5 py-1.5 rounded-lg text-[13px] font-bold text-[#2D1B16] outline-none"
                  />
                </div>
                <div className="flex items-center gap-2 flex-1 min-w-[110px]">
                  <span className="text-[11px] font-bold uppercase text-[#9A3A18] shrink-0">
                    Off %
                  </span>
                  <input
                    type="number"
                    value={o.discount}
                    onChange={(e) => updateOffer(i, "discount", e.target.value)}
                    className="w-full min-w-0 bg-[#FFFFFF] border border-[#E4D5C3] px-2.5 py-1.5 rounded-lg text-[13px] font-bold text-[#9A3A18] outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeOffer(i)}
                  className="p-1.5 text-[#8E7769] hover:text-[#DC2626] cursor-pointer"
                  aria-label="Remove offer"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-2 border-t border-[#F1E6D8]">
        <button
          type="submit"
          disabled={loading}
          className="w-full sm:w-auto bg-[#8B3516] hover:bg-[#6E2810] text-[#FFFFFF] px-7 py-3 rounded-full text-[13.5px] font-semibold shadow-sm transition-colors cursor-pointer disabled:opacity-65"
        >
          {loading ? "Saving Product..." : "Add Product"}
        </button>
      </div>
    </form>
  );
}
