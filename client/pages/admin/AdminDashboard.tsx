import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Package,
  CheckCircle2,
  AlertTriangle,
  Tag,
  Plus,
  ArrowUpRight,
  Sparkles,
  TrendingUp,
  Store,
  Layers,
  Edit2,
  Eye,
  EyeOff,
} from "lucide-react";
import { useCatalogue } from "@/context/CatalogueContext";
import { ProductFormModal } from "./ProductFormModal";
import { type Product, formatPrice } from "@/data/catalogue";

export default function AdminDashboard() {
  const { products, categories, toggleStock, togglePublish, toggleFeatured } = useCatalogue();
  const [selectedProductForEdit, setSelectedProductForEdit] = useState<Product | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const totalProducts = products.length;
  const availableCount = products.filter((p) => p.isAvailable !== false).length;
  const outOfStockCount = products.filter((p) => p.isAvailable === false).length;
  const offersCount = products.filter(
    (p) =>
      p.offerBadge ||
      (p.discountPercent && p.discountPercent > 0) ||
      p.variants.some((v) => v.mrp && v.price && v.mrp > v.price)
  ).length;
  const featuredCount = products.filter((p) => p.isFeatured).length;

  const outOfStockItems = products.filter((p) => p.isAvailable === false);
  const featuredItems = products.filter((p) => p.isFeatured);

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Welcome & Top Action */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Catalogue Overview
          </h1>
          <p className="mt-1 text-sm text-ink/60">
            Manage your gardening catalogue, pricing, offers, and store stock.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsAddModalOpen(true)}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-cream shadow-sm transition hover:bg-deep"
          >
            <Plus size={17} /> Add New Product
          </button>
        </div>
      </div>

      {/* 4 Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Total Products */}
        <div className="rounded-3xl border border-primary/10 bg-white p-6 shadow-card transition hover:shadow-soft">
          <div className="flex items-center justify-between">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sage/50 text-primary">
              <Package size={22} />
            </span>
            <span className="rounded-full bg-cream px-2.5 py-1 text-xs font-semibold text-ink/60">
              {categories.length} Categories
            </span>
          </div>
          <p className="mt-5 text-xs font-bold uppercase tracking-wider text-moss">Total Catalogue</p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-display text-3xl font-bold text-ink">{totalProducts}</span>
            <span className="text-xs text-ink/50">products listed</span>
          </div>
        </div>

        {/* Available / In Stock */}
        <div className="rounded-3xl border border-primary/10 bg-white p-6 shadow-card transition hover:shadow-soft">
          <div className="flex items-center justify-between">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
              <CheckCircle2 size={22} />
            </span>
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
              {Math.round((availableCount / (totalProducts || 1)) * 100)}% Ready
            </span>
          </div>
          <p className="mt-5 text-xs font-bold uppercase tracking-wider text-emerald-800">Available In Stock</p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-display text-3xl font-bold text-ink">{availableCount}</span>
            <span className="text-xs text-ink/50">available to buy</span>
          </div>
        </div>

        {/* Out of Stock */}
        <div className="rounded-3xl border border-primary/10 bg-white p-6 shadow-card transition hover:shadow-soft">
          <div className="flex items-center justify-between">
            <span
              className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                outOfStockCount > 0 ? "bg-red-100 text-red-700" : "bg-sage/40 text-primary"
              }`}
            >
              <AlertTriangle size={22} />
            </span>
            {outOfStockCount > 0 ? (
              <span className="rounded-full bg-red-100 px-2.5 py-1 text-xs font-bold text-red-700">
                Action needed
              </span>
            ) : (
              <span className="rounded-full bg-cream px-2.5 py-1 text-xs font-medium text-ink/60">
                All in stock
              </span>
            )}
          </div>
          <p className="mt-5 text-xs font-bold uppercase tracking-wider text-red-800">Out of Stock</p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className={`font-display text-3xl font-bold ${outOfStockCount > 0 ? "text-red-700" : "text-ink"}`}>
              {outOfStockCount}
            </span>
            <span className="text-xs text-ink/50">marked out of stock</span>
          </div>
        </div>

        {/* Active Offers */}
        <div className="rounded-3xl border border-primary/10 bg-white p-6 shadow-card transition hover:shadow-soft">
          <div className="flex items-center justify-between">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
              <Tag size={22} />
            </span>
            <Link
              to="/admin/offers"
              className="text-xs font-bold text-amber-700 hover:underline"
            >
              Manage →
            </Link>
          </div>
          <p className="mt-5 text-xs font-bold uppercase tracking-wider text-amber-900">Products on Offer</p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-display text-3xl font-bold text-ink">{offersCount}</span>
            <span className="text-xs text-ink/50">active promotions</span>
          </div>
        </div>
      </div>

      {/* Out of Stock Alert Strip */}
      {outOfStockCount > 0 && (
        <div className="flex flex-col justify-between gap-4 rounded-3xl border border-red-200 bg-red-50/80 p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-center gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-red-600 text-white shadow-xs">
              <AlertTriangle size={20} />
            </span>
            <div>
              <h2 className="text-sm font-bold text-red-950">
                {outOfStockCount} product{outOfStockCount > 1 ? "s" : ""} currently marked as Out of Stock
              </h2>
              <p className="text-xs text-red-900/70">
                Customers on the public website see the "Out of Stock" badge and restock enquiry button.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/admin/products?stock=out"
              className="inline-flex min-h-9 items-center gap-1 rounded-full bg-red-600 px-4 text-xs font-bold text-white shadow-xs hover:bg-red-700"
            >
              Review out of stock items
            </Link>
          </div>
        </div>
      )}

      {/* Featured on Homepage Spotlight */}
      <div className="rounded-3xl border border-primary/10 bg-white p-6 shadow-card">
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles size={18} className="text-leaf" />
              <h2 className="font-display text-lg font-bold text-ink">
                Homepage Featured Products ({featuredCount})
              </h2>
            </div>
            <p className="text-xs text-ink/60">
              These items are showcased in the "Featured catalogue" block on the homepage.
            </p>
          </div>
          <Link
            to="/admin/products"
            className="text-xs font-bold text-primary hover:underline"
          >
            Manage all products →
          </Link>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredItems.slice(0, 6).map((product) => (
            <div
              key={product.slug}
              className="flex items-center justify-between rounded-2xl border border-primary/10 bg-cream/50 p-3.5 transition hover:bg-cream"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1 border border-primary/10">
                  <img src={product.image} alt={product.name} className="h-full w-full object-contain" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-ink">{product.name}</p>
                  <p className="text-[11px] text-ink/50">{formatPrice(product.variants[0]?.price)}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleFeatured(product.slug)}
                  className="rounded-lg bg-primary/10 px-2.5 py-1 text-[11px] font-bold text-primary hover:bg-red-50 hover:text-red-600"
                  title="Remove from featured"
                >
                  Featured ★
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Products Management Table */}
      <div className="rounded-3xl border border-primary/10 bg-white p-6 shadow-card">
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-lg font-bold text-ink">Catalogue Products</h2>
            <p className="text-xs text-ink/60">Quick glance and fast toggles for your products.</p>
          </div>
          <Link
            to="/admin/products"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-primary/20 bg-cream px-4 text-xs font-bold text-primary hover:bg-sage/30"
          >
            View Full Products Table ({totalProducts}) <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-primary/10 text-[11px] font-bold uppercase tracking-wider text-ink/50">
                <th className="pb-3 pl-2">Product</th>
                <th className="pb-3">Category</th>
                <th className="pb-3">Price / Variants</th>
                <th className="pb-3 text-center">Stock</th>
                <th className="pb-3 text-center">Status</th>
                <th className="pb-3 text-right pr-2">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-primary/5">
              {products.slice(0, 8).map((product) => {
                const isOutOfStock = product.isAvailable === false;
                const isPublished = product.isPublished !== false;
                return (
                  <tr key={product.slug} className="group hover:bg-sage/10 transition">
                    <td className="py-3.5 pl-2">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-primary/10 bg-sage/20 p-1">
                          <img src={product.image} alt={product.name} className="h-full w-full object-contain" />
                        </div>
                        <div>
                          <p className="font-bold text-ink">{product.name}</p>
                          <span className="text-[10px] text-ink/40">/{product.slug}</span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 font-medium text-ink/70">
                      <span className="rounded-full bg-cream px-2.5 py-1 text-[10px] font-semibold text-moss">
                        {product.category}
                      </span>
                    </td>

                    <td className="py-3.5">
                      <span className="font-bold text-ink">{formatPrice(product.variants[0]?.price)}</span>
                      <span className="ml-1 text-[11px] text-ink/45">
                        ({product.variants.length} size{product.variants.length > 1 ? "s" : ""})
                      </span>
                    </td>

                    <td className="py-3.5 text-center">
                      <button
                        type="button"
                        onClick={() => toggleStock(product.slug)}
                        className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition ${
                          isOutOfStock
                            ? "bg-red-100 text-red-700 hover:bg-red-200"
                            : "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                        }`}
                        title="Click to toggle stock availability"
                      >
                        {isOutOfStock ? "Out of Stock" : "In Stock"}
                      </button>
                    </td>

                    <td className="py-3.5 text-center">
                      <button
                        type="button"
                        onClick={() => togglePublish(product.slug)}
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold transition ${
                          isPublished
                            ? "bg-primary/10 text-primary hover:bg-primary/20"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {isPublished ? <Eye size={12} /> : <EyeOff size={12} />}
                        {isPublished ? "Live" : "Draft"}
                      </button>
                    </td>

                    <td className="py-3.5 text-right pr-2">
                      <button
                        type="button"
                        onClick={() => setSelectedProductForEdit(product)}
                        className="inline-flex items-center gap-1 rounded-lg border border-primary/20 bg-white px-2.5 py-1 text-[11px] font-semibold text-ink/80 hover:border-primary hover:text-primary"
                      >
                        <Edit2 size={12} /> Edit
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Product Modal */}
      {selectedProductForEdit && (
        <ProductFormModal
          isOpen={Boolean(selectedProductForEdit)}
          onClose={() => setSelectedProductForEdit(null)}
          productToEdit={selectedProductForEdit}
        />
      )}

      {/* Add Product Modal */}
      <ProductFormModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
    </div>
  );
}
