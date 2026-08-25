import { useState } from "react";
import { Tag, Plus, Edit2, Trash2, Percent, Sparkles, AlertCircle } from "lucide-react";
import { useCatalogue } from "@/context/CatalogueContext";
import { type Product, formatPrice } from "@/data/catalogue";
import { ProductFormModal } from "./ProductFormModal";

export default function AdminOffers() {
  const { products, updateProduct } = useCatalogue();
  const [selectedProductForEdit, setSelectedProductForEdit] = useState<Product | null>(null);
  const [isOfferPickerOpen, setIsOfferPickerOpen] = useState(false);

  const offerProducts = products.filter(
    (p) =>
      p.offerBadge ||
      (p.discountPercent && p.discountPercent > 0) ||
      p.variants.some((v) => v.mrp && v.price && v.mrp > v.price)
  );

  const productsWithoutOffers = products.filter(
    (p) =>
      !p.offerBadge &&
      !(p.discountPercent && p.discountPercent > 0) &&
      !p.variants.some((v) => v.mrp && v.price && v.mrp > v.price)
  );

  const handleQuickDiscount = (product: Product, percent: number) => {
    const updatedVariants = product.variants.map((v) => {
      const baseMrp = v.mrp || v.price || 100;
      const newPrice = Math.round(baseMrp * (1 - percent / 100));
      return {
        ...v,
        mrp: baseMrp,
        price: newPrice,
      };
    });

    updateProduct(product.slug, {
      offerBadge: `${percent}% OFF`,
      discountPercent: percent,
      variants: updatedVariants,
    });
  };

  const handleRemoveOffer = (product: Product) => {
    const clearedVariants = product.variants.map((v) => ({
      ...v,
      price: v.mrp || v.price,
      mrp: undefined,
    }));

    updateProduct(product.slug, {
      offerBadge: undefined,
      discountPercent: undefined,
      variants: clearedVariants,
    });
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Offers & Discounts
          </h1>
          <p className="mt-1 text-sm text-ink/60">
            Set special promotional badges, percentage discounts, and offer prices across catalogue items.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsOfferPickerOpen(true)}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-amber-500 px-5 text-sm font-bold text-white shadow-sm transition hover:bg-amber-600"
        >
          <Plus size={17} /> Add Product to Offers
        </button>
      </div>

      {/* Offer Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-3xl border border-amber-200 bg-amber-50/70 p-6 shadow-card">
          <div className="flex items-center justify-between">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-500 text-white">
              <Tag size={20} />
            </span>
            <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-900">
              Active
            </span>
          </div>
          <p className="mt-4 text-xs font-bold uppercase tracking-wider text-amber-900">Active Promotions</p>
          <p className="font-display text-3xl font-bold text-ink">{offerProducts.length} Products</p>
        </div>

        <div className="rounded-3xl border border-primary/10 bg-white p-6 shadow-card">
          <div className="flex items-center justify-between">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sage text-primary">
              <Percent size={20} />
            </span>
            <span className="text-xs font-semibold text-ink/50">Automatic</span>
          </div>
          <p className="mt-4 text-xs font-bold uppercase tracking-wider text-moss">Badges On Public Site</p>
          <p className="font-display text-base font-semibold text-ink">
            Cards display offer badge & MRP strikethrough automatically
          </p>
        </div>

        <div className="rounded-3xl border border-primary/10 bg-white p-6 shadow-card">
          <div className="flex items-center justify-between">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-warm/80 text-clay">
              <Sparkles size={20} />
            </span>
          </div>
          <p className="mt-4 text-xs font-bold uppercase tracking-wider text-clay">WhatsApp Sync</p>
          <p className="font-display text-base font-semibold text-ink">
            Customer enquiries include the specific discounted product
          </p>
        </div>
      </div>

      {/* Offers Product List */}
      <div className="rounded-3xl border border-primary/10 bg-white p-6 shadow-card">
        <h2 className="font-display text-lg font-bold text-ink mb-4">
          Current Promotional Catalogue ({offerProducts.length})
        </h2>

        {offerProducts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-primary/20 bg-cream/30 p-10 text-center">
            <Tag size={32} className="mx-auto text-amber-500 mb-2" />
            <p className="font-display text-base font-semibold text-ink">No active product offers right now</p>
            <p className="mt-1 text-xs text-ink/50">Click "Add Product to Offers" to select a product and apply a discount.</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {offerProducts.map((product) => {
              const firstVariant = product.variants[0];
              const discountText =
                product.offerBadge ||
                (product.discountPercent ? `${product.discountPercent}% OFF` : undefined) ||
                (firstVariant?.mrp && firstVariant?.price && firstVariant.mrp > firstVariant.price
                  ? `${Math.round(((firstVariant.mrp - firstVariant.price) / firstVariant.mrp) * 100)}% OFF`
                  : "Special Offer");

              return (
                <div
                  key={product.slug}
                  className="flex flex-col justify-between rounded-2xl border border-amber-200 bg-amber-50/30 p-4 shadow-xs"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1 border border-amber-200">
                          <img src={product.image} alt={product.name} className="h-full w-full object-contain" />
                        </div>
                        <div>
                          <h3 className="text-xs font-bold text-ink">{product.name}</h3>
                          <span className="text-[10px] text-ink/50">{product.category}</span>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full bg-amber-500 px-2.5 py-0.5 text-[10px] font-bold text-white shadow-2xs">
                        {discountText}
                      </span>
                    </div>

                    {/* Pricing summary */}
                    <div className="mt-3 rounded-xl bg-white p-2.5 border border-primary/10">
                      <div className="divide-y divide-primary/5">
                        {product.variants.map((v) => (
                          <div key={v.label} className="flex items-center justify-between py-1 text-xs">
                            <span className="text-ink/70 font-medium">{v.label}</span>
                            <div className="flex items-baseline gap-1.5">
                              {v.mrp && v.price && v.mrp > v.price && (
                                <span className="text-[11px] text-ink/40 line-through">₹{v.mrp}</span>
                              )}
                              <span className="font-bold text-ink">{formatPrice(v.price)}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-4 flex items-center justify-between border-t border-amber-200/60 pt-3">
                    <button
                      type="button"
                      onClick={() => handleRemoveOffer(product)}
                      className="text-xs font-semibold text-red-600 hover:underline"
                    >
                      Remove Offer
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedProductForEdit(product)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                    >
                      <Edit2 size={12} /> Edit Details
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Offer Picker Modal */}
      {isOfferPickerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl">
            <h2 className="font-display text-lg font-bold text-ink">Add Offer to a Product</h2>
            <p className="mt-1 text-xs text-ink/60">
              Select a product to apply an instant discount preset:
            </p>

            <div className="mt-4 max-h-72 space-y-2 overflow-y-auto pr-1">
              {productsWithoutOffers.map((p) => (
                <div
                  key={p.slug}
                  className="flex items-center justify-between rounded-xl border border-primary/10 bg-cream/40 p-2.5 transition hover:bg-sage/10"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-0.5 border">
                      <img src={p.image} alt={p.name} className="h-full w-full object-contain" />
                    </div>
                    <span className="truncate text-xs font-bold text-ink">{p.name}</span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {[10, 20, 30].map((pct) => (
                      <button
                        type="button"
                        key={pct}
                        onClick={() => {
                          handleQuickDiscount(p, pct);
                          setIsOfferPickerOpen(false);
                        }}
                        className="rounded-lg bg-amber-100 px-2 py-1 text-[11px] font-bold text-amber-900 hover:bg-amber-200"
                      >
                        {pct}%
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        setIsOfferPickerOpen(false);
                        setSelectedProductForEdit(p);
                      }}
                      className="rounded-lg bg-primary px-2 py-1 text-[11px] font-bold text-cream hover:bg-deep"
                    >
                      Custom
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setIsOfferPickerOpen(false)}
                className="min-h-10 rounded-full border border-primary/20 px-5 text-xs font-bold text-ink/70 hover:bg-sage/30"
              >
                Close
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
    </div>
  );
}
