import { useState, useEffect } from "react";
import { X, Plus, Trash2, Tag, Image as ImageIcon, Sparkles, Check, Info } from "lucide-react";
import { type CategorySlug, type Product, type ProductVariant } from "@/data/catalogue";
import { useCatalogue } from "@/context/CatalogueContext";
import { isSafeImageUrl } from "@/lib/security";

const availablePredefinedImages = [
  { label: "Goat Manure Powder", url: "/images/fertilizers/Goat Manure Powder.png" },
  { label: "Vermi Compost", url: "/images/fertilizers/VERMI COMPOST.png" },
  { label: "Cow Organic Manure", url: "/images/fertilizers/COW ORGANIC MANURE.png" },
  { label: "Neem Powder", url: "/images/fertilizers/Neem Powder.png" },
  { label: "Bone Meal", url: "/images/fertilizers/Bone Meal.png" },
  { label: "Mustard Cake", url: "/images/fertilizers/MUSTARD CAKE FERTILIZER.png" },
  { label: "Honge Cake", url: "/images/fertilizers/Honge Cake.png" },
  { label: "Rock Mineral", url: "/images/fertilizers/ROCK MINERAl FERTILISER AND SOIL IMPROVER.png" },
  { label: "Epsom Salt", url: "/images/fertilizers/EPSOM SALT.png" },
  { label: "Silk Worm Compost", url: "/images/fertilizers/Silk Worm Compost.png" },
  { label: "Compost Maker", url: "/images/fertilizers/COMPOST MAKER.png" },
  { label: "Potting Soil", url: "/images/fertilizers/POTTING SOIL.png" },
  { label: "Cocopeat Powder", url: "/images/fertilizers/COCO PEAT POWDER.png" },
  { label: "Cocopeat Block", url: "/images/fertilizers/Cocopeat Block.png" },
  { label: "Rose Mix", url: "/images/fertilizers/ROSE MIX.png" },
  { label: "Succulent & Cactus", url: "/images/fertilizers/Succulent & Cactus (Potting Soil Mix).png" },
  { label: "Perlite", url: "/images/fertilizers/Perlite (Improver Drainage & Aeration In Potting Mixes).png" },
  { label: "Vermiculite", url: "/images/fertilizers/VERMICULITE (Improve the Aeration of Soil).png" },
  { label: "Planter Pot", url: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=900&q=82" },
  { label: "Hanging Pot", url: "https://images.unsplash.com/photo-1592150621744-aca64f48394a?auto=format&fit=crop&w=900&q=82" },
  { label: "Metal Stand", url: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=82" },
];

interface ProductFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  productToEdit?: Product | null;
  onSaved?: (product: Product) => void;
}

export function ProductFormModal({ isOpen, onClose, productToEdit, onSaved }: ProductFormModalProps) {
  const { categories, addProduct, updateProduct } = useCatalogue();

  const [name, setName] = useState("");
  const [category, setCategory] = useState<CategorySlug>("manures-fertilizers");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [usage, setUsage] = useState("");
  const [isAvailable, setIsAvailable] = useState(true);
  const [isPublished, setIsPublished] = useState(true);
  const [isFeatured, setIsFeatured] = useState(false);
  const [offerBadge, setOfferBadge] = useState("");
  const [discountPercent, setDiscountPercent] = useState<number | undefined>(undefined);
  const [variants, setVariants] = useState<ProductVariant[]>([
    { label: "5 Kg", price: 100, mrp: 120, isAvailable: true },
  ]);

  const [showImagePicker, setShowImagePicker] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (productToEdit) {
      setName(productToEdit.name);
      setCategory(productToEdit.category);
      setImage(productToEdit.image || "");
      setDescription(productToEdit.description || "");
      setUsage(productToEdit.usage || "");
      setIsAvailable(productToEdit.isAvailable !== false);
      setIsPublished(productToEdit.isPublished !== false);
      setIsFeatured(Boolean(productToEdit.isFeatured));
      setOfferBadge(productToEdit.offerBadge || "");
      setDiscountPercent(productToEdit.discountPercent);
      setVariants(
        productToEdit.variants?.length
          ? productToEdit.variants.map((v) => ({ ...v, isAvailable: v.isAvailable !== false }))
          : [{ label: "Standard", price: undefined, isAvailable: true }]
      );
    } else {
      // Reset form
      setName("");
      setCategory("manures-fertilizers");
      setImage("/images/fertilizers/Goat Manure Powder.png");
      setDescription("");
      setUsage("");
      setIsAvailable(true);
      setIsPublished(true);
      setIsFeatured(false);
      setOfferBadge("");
      setDiscountPercent(undefined);
      setVariants([{ label: "Standard", price: undefined, isAvailable: true }]);
    }
    setErrors({});
  }, [productToEdit, isOpen]);

  if (!isOpen) return null;

  const handleAddVariant = () => {
    setVariants((prev) => [...prev, { label: "", price: undefined, mrp: undefined, isAvailable: true }]);
  };

  const handleRemoveVariant = (index: number) => {
    if (variants.length <= 1) return;
    setVariants((prev) => prev.filter((_, i) => i !== index));
  };

  const handleVariantChange = (index: number, field: keyof ProductVariant, value: any) => {
    setVariants((prev) =>
      prev.map((v, i) => {
        if (i !== index) return v;
        const updated = { ...v, [field]: value };
        return updated;
      })
    );
  };

  // Auto-calculate discount badge if MRP & price are entered
  const applyOfferCalculation = (pct: number) => {
    setDiscountPercent(pct);
    setOfferBadge(`${pct}% OFF`);
    // update variants prices if MRP is set
    setVariants((prev) =>
      prev.map((v) => {
        if (v.mrp && v.mrp > 0) {
          const newPrice = Math.round(v.mrp * (1 - pct / 100));
          return { ...v, price: newPrice };
        }
        return v;
      })
    );
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = "Product name is required";
    if (!image.trim()) {
      errs.image = "Product image URL is required";
    } else if (!isSafeImageUrl(image)) {
      errs.image = "Image URL must start with http://, https://, or /";
    }
    if (!description.trim()) errs.description = "Product description is required";
    if (!variants.some((v) => v.label.trim().length > 0)) {
      errs.variants = "At least one variant label is required";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const cleanedVariants = variants
      .filter((v) => v.label.trim().length > 0)
      .map((v) => ({
        label: v.label.trim(),
        price: v.price !== undefined && !isNaN(Number(v.price)) && v.price !== null && v.price !== ("" as any) ? Number(v.price) : undefined,
        mrp: v.mrp !== undefined && !isNaN(Number(v.mrp)) && v.mrp !== null && v.mrp !== ("" as any) ? Number(v.mrp) : undefined,
        isAvailable: v.isAvailable !== false,
      }));

    const payload = {
      name: name.trim(),
      category,
      image: image.trim(),
      description: description.trim(),
      usage: usage.trim() || undefined,
      variants: cleanedVariants,
      keywords: name.toLowerCase().split(" ").filter((k) => k.length > 1),
      isAvailable,
      isPublished,
      isFeatured,
      offerBadge: offerBadge.trim() || undefined,
      discountPercent: discountPercent && discountPercent > 0 ? Number(discountPercent) : undefined,
    };

    if (productToEdit) {
      updateProduct(productToEdit.slug, payload);
      onSaved?.({ ...productToEdit, ...payload });
    } else {
      const created = addProduct(payload);
      onSaved?.(created);
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative flex max-h-[92vh] w-full max-w-2xl flex-col rounded-3xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-primary/10 px-6 py-4.5">
          <div>
            <h2 className="font-display text-xl font-bold text-ink">
              {productToEdit ? "Edit Product" : "Add New Product"}
            </h2>
            <p className="text-xs text-ink/55">
              {productToEdit ? `Updating details for "${productToEdit.name}"` : "Create a new product entry for the catalogue"}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full text-ink/50 hover:bg-sage/40 hover:text-ink"
          >
            <X size={19} />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-5">
          <div className="space-y-5">
            {/* Name & Category */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink/70">
                  Product Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Organic Neem Fertilizer"
                  className={`min-h-11 w-full rounded-xl border bg-cream px-3.5 text-sm text-ink outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15 ${
                    errors.name ? "border-red-500" : "border-primary/20"
                  }`}
                />
                {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink/70">
                  Category <span className="text-red-500">*</span>
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as CategorySlug)}
                  className="min-h-11 w-full rounded-xl border border-primary/20 bg-cream px-3.5 text-sm text-ink outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                >
                  {categories.map((cat) => (
                    <option key={cat.slug} value={cat.slug}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Image Selection */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="block text-xs font-bold uppercase tracking-wider text-ink/70">
                  Product Image URL <span className="text-red-500">*</span>
                </label>
                <button
                  type="button"
                  onClick={() => setShowImagePicker(!showImagePicker)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                >
                  <ImageIcon size={13} /> {showImagePicker ? "Hide quick selector" : "Choose from library"}
                </button>
              </div>

              <div className="flex gap-3">
                <input
                  type="text"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="/images/fertilizers/Neem Powder.png or https://..."
                  className={`min-h-11 flex-1 rounded-xl border bg-cream px-3.5 text-sm text-ink outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15 ${
                    errors.image ? "border-red-500" : "border-primary/20"
                  }`}
                />
                {image && (
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-primary/15 bg-sage/20 p-1">
                    <img src={image} alt="Preview" className="h-full w-full object-contain" />
                  </div>
                )}
              </div>
              {errors.image && <p className="mt-1 text-xs text-red-600">{errors.image}</p>}

              {/* Quick Image Picker */}
              {showImagePicker && (
                <div className="mt-3 rounded-2xl border border-primary/15 bg-sage/10 p-3">
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-moss">
                    Available Product Images (Click to apply)
                  </p>
                  <div className="grid max-h-44 grid-cols-3 gap-2 overflow-y-auto sm:grid-cols-4">
                    {availablePredefinedImages.map((img) => (
                      <button
                        type="button"
                        key={img.url}
                        onClick={() => {
                          setImage(img.url);
                          setShowImagePicker(false);
                        }}
                        className={`flex flex-col items-center gap-1.5 rounded-xl border p-1.5 text-center transition ${
                          image === img.url
                            ? "border-primary bg-primary/10 ring-2 ring-primary/20"
                            : "border-primary/10 bg-white hover:border-primary/40"
                        }`}
                      >
                        <div className="h-12 w-full overflow-hidden rounded-lg bg-sage/20 p-1">
                          <img src={img.url} alt={img.label} className="h-full w-full object-contain" />
                        </div>
                        <span className="line-clamp-1 text-[10px] font-semibold text-ink/75">{img.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Description */}
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink/70">
                Description <span className="text-red-500">*</span>
              </label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Short description highlighting product benefits..."
                className={`w-full rounded-xl border bg-cream p-3 text-sm text-ink outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15 ${
                  errors.description ? "border-red-500" : "border-primary/20"
                }`}
              />
              {errors.description && <p className="mt-1 text-xs text-red-600">{errors.description}</p>}
            </div>

            {/* Usage Guide */}
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink/70">
                Product Usage / Application Guide (Optional)
              </label>
              <input
                type="text"
                value={usage}
                onChange={(e) => setUsage(e.target.value)}
                placeholder="e.g. Suitable for flowering, vegetable and fruit plants. Apply once every 15 days."
                className="min-h-11 w-full rounded-xl border border-primary/20 bg-cream px-3.5 text-sm text-ink outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
              />
            </div>

            {/* Variants & Pricing */}
            <div className="rounded-2xl border border-primary/15 bg-sage/10 p-4">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-ink">
                    Sizes, Variants & Pricing
                  </h3>
                  <p className="text-[11px] text-ink/55">
                    Add different weights, volumes or planter sizes. Leave Price blank for "Price on enquiry".
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAddVariant}
                  className="inline-flex items-center gap-1 rounded-lg bg-primary px-2.5 py-1 text-xs font-bold text-cream hover:bg-deep"
                >
                  <Plus size={13} /> Add Size
                </button>
              </div>

              {errors.variants && <p className="mb-2 text-xs text-red-600">{errors.variants}</p>}

              <div className="space-y-2.5">
                {variants.map((v, idx) => {
                  const hasDiscount = Boolean(v.mrp && v.price && v.mrp > v.price);
                  const pct = hasDiscount ? Math.round(((v.mrp! - v.price!) / v.mrp!) * 100) : 0;
                  return (
                    <div
                      key={idx}
                      className="grid grid-cols-12 items-center gap-2 rounded-xl border border-primary/10 bg-white p-2.5 shadow-xs"
                    >
                      <div className="col-span-4 sm:col-span-3">
                        <label className="text-[10px] font-bold text-ink/50 sm:hidden">Size/Variant</label>
                        <input
                          type="text"
                          value={v.label}
                          onChange={(e) => handleVariantChange(idx, "label", e.target.value)}
                          placeholder="e.g. 5 Kg"
                          className="h-9 w-full rounded-lg border border-primary/20 bg-cream px-2.5 text-xs text-ink outline-none focus:border-primary"
                        />
                      </div>
                      <div className="col-span-3 sm:col-span-3">
                        <label className="text-[10px] font-bold text-ink/50 sm:hidden">Selling ₹</label>
                        <input
                          type="number"
                          value={v.price ?? ""}
                          onChange={(e) => handleVariantChange(idx, "price", e.target.value === "" ? undefined : Number(e.target.value))}
                          placeholder="Price ₹"
                          className="h-9 w-full rounded-lg border border-primary/20 bg-cream px-2.5 text-xs text-ink outline-none focus:border-primary"
                        />
                      </div>
                      <div className="col-span-3 sm:col-span-3">
                        <label className="text-[10px] font-bold text-ink/50 sm:hidden">MRP ₹</label>
                        <input
                          type="number"
                          value={v.mrp ?? ""}
                          onChange={(e) => handleVariantChange(idx, "mrp", e.target.value === "" ? undefined : Number(e.target.value))}
                          placeholder="MRP ₹"
                          className="h-9 w-full rounded-lg border border-primary/20 bg-cream px-2.5 text-xs text-ink outline-none focus:border-primary"
                        />
                      </div>
                      <div className="col-span-2 flex items-center justify-end gap-1.5 sm:col-span-3">
                        {hasDiscount && (
                          <span className="hidden rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800 sm:inline-block">
                            {pct}% off
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => handleRemoveVariant(idx)}
                          disabled={variants.length <= 1}
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-ink/40 hover:bg-red-50 hover:text-red-600 disabled:opacity-30"
                          title="Delete variant"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Offer / Discount Engine */}
            <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4">
              <div className="mb-2.5 flex items-center gap-2">
                <Tag size={16} className="text-amber-600" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-amber-900">
                  Offers & Promotions
                </h3>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] font-bold text-amber-950">
                    Offer Badge Text
                  </label>
                  <input
                    type="text"
                    value={offerBadge}
                    onChange={(e) => setOfferBadge(e.target.value)}
                    placeholder="e.g. 20% OFF or Monsoon Deal"
                    className="h-9.5 w-full rounded-xl border border-amber-300 bg-white px-3 text-xs text-ink outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-bold text-amber-950">
                    Quick Preset Discounts
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {[10, 15, 20, 25, 30].map((p) => (
                      <button
                        type="button"
                        key={p}
                        onClick={() => applyOfferCalculation(p)}
                        className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                          discountPercent === p
                            ? "bg-amber-600 text-white"
                            : "border border-amber-300 bg-white text-amber-900 hover:bg-amber-100"
                        }`}
                      >
                        {p}% OFF
                      </button>
                    ))}
                    {(offerBadge || discountPercent) && (
                      <button
                        type="button"
                        onClick={() => {
                          setOfferBadge("");
                          setDiscountPercent(undefined);
                        }}
                        className="rounded-lg border border-red-200 bg-white px-2 py-1 text-[11px] font-semibold text-red-600 hover:bg-red-50"
                      >
                        Clear Offer
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Visibility & Status Toggles */}
            <div className="grid gap-3 sm:grid-cols-3">
              <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-primary/15 bg-white p-3.5 transition hover:bg-sage/10">
                <div>
                  <span className="block text-xs font-bold text-ink">In Stock</span>
                  <span className="block text-[11px] text-ink/50">Available to purchase</span>
                </div>
                <input
                  type="checkbox"
                  checked={isAvailable}
                  onChange={(e) => setIsAvailable(e.target.checked)}
                  className="h-4.5 w-4.5 rounded text-primary focus:ring-primary"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-primary/15 bg-white p-3.5 transition hover:bg-sage/10">
                <div>
                  <span className="block text-xs font-bold text-ink">Published</span>
                  <span className="block text-[11px] text-ink/50">Visible in catalogue</span>
                </div>
                <input
                  type="checkbox"
                  checked={isPublished}
                  onChange={(e) => setIsPublished(e.target.checked)}
                  className="h-4.5 w-4.5 rounded text-primary focus:ring-primary"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-primary/15 bg-white p-3.5 transition hover:bg-sage/10">
                <div>
                  <span className="block text-xs font-bold text-ink">Featured</span>
                  <span className="block text-[11px] text-ink/50">Show on homepage</span>
                </div>
                <input
                  type="checkbox"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="h-4.5 w-4.5 rounded text-primary focus:ring-primary"
                />
              </label>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="mt-6 flex items-center justify-end gap-3 border-t border-primary/10 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="min-h-10 rounded-full border border-primary/20 px-5 text-xs font-bold text-ink/70 hover:bg-sage/30"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-10 rounded-full bg-primary px-6 text-xs font-bold text-cream shadow-md transition hover:bg-deep focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              {productToEdit ? "Save Changes" : "Create Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
