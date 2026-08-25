import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Search,
  Plus,
  Edit2,
  Trash2,
  Tag,
  Sparkles,
  Eye,
  EyeOff,
  SlidersHorizontal,
  CheckCircle2,
  AlertTriangle,
  Layers,
  ArrowUpDown,
} from "lucide-react";
import { useCatalogue } from "@/context/CatalogueContext";
import { type CategorySlug, type Product, formatPrice } from "@/data/catalogue";
import { ProductFormModal } from "./ProductFormModal";

export default function AdminProducts() {
  const { products, categories, toggleStock, togglePublish, toggleFeatured, deleteProduct } = useCatalogue();
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<CategorySlug | "all">("all");
  const stockParam = searchParams.get("stock");
  const [stockFilter, setStockFilter] = useState<"all" | "in" | "out">(
    stockParam === "out" ? "out" : stockParam === "in" ? "in" : "all"
  );
  const [offerFilter, setOfferFilter] = useState<"all" | "offers">("all");
  const [publishFilter, setPublishFilter] = useState<"all" | "published" | "draft">("all");

  const [selectedProductForEdit, setSelectedProductForEdit] = useState<Product | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      // Search
      const matchSearch =
        !q ||
        [p.name, p.slug, p.description, ...(p.keywords || []), ...p.variants.map((v) => v.label)]
          .join(" ")
          .toLowerCase()
          .includes(q);

      // Category
      const matchCat = activeCategory === "all" || p.category === activeCategory;

      // Stock
      const isOut = p.isAvailable === false;
      const matchStock =
        stockFilter === "all" ? true : stockFilter === "out" ? isOut : !isOut;

      // Offers
      const hasOffer = Boolean(
        p.offerBadge || (p.discountPercent && p.discountPercent > 0) || p.variants.some((v) => v.mrp && v.price && v.mrp > v.price)
      );
      const matchOffer = offerFilter === "all" ? true : hasOffer;

      // Publish
      const isPub = p.isPublished !== false;
      const matchPub =
        publishFilter === "all" ? true : publishFilter === "published" ? isPub : !isPub;

      return matchSearch && matchCat && matchStock && matchOffer && matchPub;
    });
  }, [products, search, activeCategory, stockFilter, offerFilter, publishFilter]);

  const handleDeleteConfirm = () => {
    if (productToDelete) {
      deleteProduct(productToDelete.slug);
      setProductToDelete(null);
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Product Management
          </h1>
          <p className="mt-1 text-sm text-ink/60">
            View, edit, add, restock and manage offers across {products.length} products.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-cream shadow-sm transition hover:bg-deep"
        >
          <Plus size={17} /> Add Product
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="rounded-3xl border border-primary/10 bg-white p-5 shadow-card space-y-4">
        {/* Search & Quick Filters */}
        <div className="grid gap-3 sm:grid-cols-12">
          <div className="relative sm:col-span-6 lg:col-span-5">
            <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/40" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by product name, sizes or keywords..."
              className="min-h-11 w-full rounded-2xl border border-primary/15 bg-cream pl-11 pr-4 text-xs text-ink outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
            />
          </div>

          <div className="sm:col-span-3 lg:col-span-3">
            <select
              value={activeCategory}
              onChange={(e) => setActiveCategory(e.target.value as any)}
              className="min-h-11 w-full rounded-2xl border border-primary/15 bg-cream px-3 text-xs font-semibold text-ink outline-none focus:border-primary"
            >
              <option value="all">All Categories ({categories.length})</option>
              {categories.map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-3 lg:col-span-2">
            <select
              value={stockFilter}
              onChange={(e) => setStockFilter(e.target.value as any)}
              className="min-h-11 w-full rounded-2xl border border-primary/15 bg-cream px-3 text-xs font-semibold text-ink outline-none focus:border-primary"
            >
              <option value="all">All Stock Status</option>
              <option value="in">In Stock Only</option>
              <option value="out">Out of Stock Only</option>
            </select>
          </div>

          <div className="sm:col-span-12 lg:col-span-2 flex gap-2">
            <button
              type="button"
              onClick={() => setOfferFilter((prev) => (prev === "all" ? "offers" : "all"))}
              className={`min-h-11 flex-1 rounded-2xl border text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                offerFilter === "offers"
                  ? "border-amber-400 bg-amber-50 text-amber-900"
                  : "border-primary/15 bg-cream text-ink/70 hover:bg-sage/20"
              }`}
            >
              <Tag size={14} /> Offers
            </button>
          </div>
        </div>

        {/* Results summary & Reset */}
        <div className="flex items-center justify-between text-xs text-ink/50 border-t border-primary/10 pt-3">
          <span>
            Showing <strong className="text-ink">{filteredProducts.length}</strong> of {products.length} products
          </span>
          {(search || activeCategory !== "all" || stockFilter !== "all" || offerFilter !== "all" || publishFilter !== "all") && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveCategory("all");
                setStockFilter("all");
                setOfferFilter("all");
                setPublishFilter("all");
              }}
              className="font-bold text-primary hover:underline"
            >
              Reset all filters
            </button>
          )}
        </div>
      </div>

      {/* Products Table */}
      <div className="overflow-hidden rounded-3xl border border-primary/10 bg-white shadow-card">
        {filteredProducts.length === 0 ? (
          <div className="p-12 text-center text-ink/60">
            <p className="font-display text-lg font-semibold text-ink">No products match the selected filters</p>
            <p className="mt-1 text-xs text-ink/50">Try adjusting your search keywords or clearing active filters.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-primary/10 bg-cream/60 text-[11px] font-bold uppercase tracking-wider text-ink/60">
                  <th className="py-3.5 pl-6">Product</th>
                  <th className="py-3.5">Category</th>
                  <th className="py-3.5">Sizes / Prices</th>
                  <th className="py-3.5 text-center">Offer</th>
                  <th className="py-3.5 text-center">Stock</th>
                  <th className="py-3.5 text-center">Featured</th>
                  <th className="py-3.5 text-center">Visibility</th>
                  <th className="py-3.5 text-right pr-6">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-primary/5">
                {filteredProducts.map((product) => {
                  const isOutOfStock = product.isAvailable === false;
                  const isPublished = product.isPublished !== false;
                  const isFeatured = Boolean(product.isFeatured);
                  const firstVariant = product.variants[0];

                  const hasOffer = Boolean(
                    product.offerBadge ||
                      (product.discountPercent && product.discountPercent > 0) ||
                      (firstVariant?.mrp && firstVariant?.price && firstVariant.mrp > firstVariant.price)
                  );

                  const offerText =
                    product.offerBadge ||
                    (product.discountPercent ? `${product.discountPercent}% OFF` : undefined) ||
                    (firstVariant?.mrp && firstVariant?.price && firstVariant.mrp > firstVariant.price
                      ? `${Math.round(((firstVariant.mrp - firstVariant.price) / firstVariant.mrp) * 100)}% OFF`
                      : undefined);

                  return (
                    <tr key={product.slug} className="group hover:bg-sage/10 transition">
                      {/* Product Name & Image */}
                      <td className="py-4 pl-6">
                        <div className="flex items-center gap-3.5">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-primary/10 bg-sage/20 p-1">
                            <img
                              src={product.image}
                              alt={product.name}
                              className={`h-full w-full object-contain ${isOutOfStock ? "grayscale-[20%]" : ""}`}
                            />
                          </div>
                          <div>
                            <p className="font-bold text-ink hover:text-primary">{product.name}</p>
                            <p className="mt-0.5 line-clamp-1 max-w-[200px] text-[11px] text-ink/50">
                              {product.description}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="py-4">
                        <span className="rounded-full bg-cream px-2.5 py-1 text-[10px] font-semibold text-moss">
                          {product.category}
                        </span>
                      </td>

                      {/* Sizes / Prices */}
                      <td className="py-4">
                        <div className="flex flex-col">
                          <div className="flex items-baseline gap-1.5">
                            <span className="font-bold text-ink">{formatPrice(firstVariant?.price)}</span>
                            {firstVariant?.mrp && firstVariant?.price && firstVariant.mrp > firstVariant.price && (
                              <span className="text-[11px] text-ink/40 line-through">₹{firstVariant.mrp}</span>
                            )}
                          </div>
                          <span className="text-[10px] text-ink/50">
                            {product.variants.map((v) => v.label).join(", ")}
                          </span>
                        </div>
                      </td>

                      {/* Offer */}
                      <td className="py-4 text-center">
                        {hasOffer && offerText ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-800">
                            <Tag size={11} /> {offerText}
                          </span>
                        ) : (
                          <span className="text-[11px] text-ink/30">—</span>
                        )}
                      </td>

                      {/* Stock Toggle */}
                      <td className="py-4 text-center">
                        <button
                          type="button"
                          onClick={() => toggleStock(product.slug)}
                          className={`rounded-full px-3 py-1 text-[10px] font-bold transition ${
                            isOutOfStock
                              ? "bg-red-100 text-red-700 hover:bg-red-200"
                              : "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                          }`}
                          title="Toggle Stock Availability"
                        >
                          {isOutOfStock ? "Out of Stock" : "In Stock"}
                        </button>
                      </td>

                      {/* Featured Toggle */}
                      <td className="py-4 text-center">
                        <button
                          type="button"
                          onClick={() => toggleFeatured(product.slug)}
                          className={`rounded-xl p-1.5 transition ${
                            isFeatured
                              ? "bg-amber-100 text-amber-600 hover:bg-amber-200"
                              : "text-ink/30 hover:bg-sage/40 hover:text-ink"
                          }`}
                          title={isFeatured ? "Featured on Homepage" : "Click to feature on homepage"}
                        >
                          <Sparkles size={16} />
                        </button>
                      </td>

                      {/* Publish / Visibility */}
                      <td className="py-4 text-center">
                        <button
                          type="button"
                          onClick={() => togglePublish(product.slug)}
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold transition ${
                            isPublished
                              ? "bg-primary/10 text-primary hover:bg-primary/20"
                              : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                          }`}
                          title={isPublished ? "Visible on public site" : "Draft (hidden from public site)"}
                        >
                          {isPublished ? <Eye size={12} /> : <EyeOff size={12} />}
                          {isPublished ? "Live" : "Draft"}
                        </button>
                      </td>

                      {/* Actions */}
                      <td className="py-4 text-right pr-6">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setSelectedProductForEdit(product)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/20 bg-white text-ink/70 hover:border-primary hover:text-primary shadow-2xs"
                            title="Edit product"
                          >
                            <Edit2 size={13} />
                          </button>
                          <button
                            type="button"
                            onClick={() => setProductToDelete(product)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 bg-white text-red-500 hover:bg-red-50 hover:text-red-700 shadow-2xs"
                            title="Delete product"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {productToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
            <h2 className="font-display text-lg font-bold text-red-700">Delete Product</h2>
            <p className="mt-2 text-xs text-ink/70">
              Are you sure you want to delete <strong>"{productToDelete.name}"</strong>? This will remove it from the catalogue. (You can restore defaults in Settings if needed).
            </p>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setProductToDelete(null)}
                className="min-h-10 rounded-full border border-primary/20 px-5 text-xs font-bold text-ink/70 hover:bg-sage/30"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteConfirm}
                className="min-h-10 rounded-full bg-red-600 px-5 text-xs font-bold text-white shadow-sm hover:bg-red-700"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {selectedProductForEdit && (
        <ProductFormModal
          isOpen={Boolean(selectedProductForEdit)}
          onClose={() => setSelectedProductForEdit(null)}
          productToEdit={selectedProductForEdit}
        />
      )}

      {/* Add Modal */}
      <ProductFormModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
    </div>
  );
}
