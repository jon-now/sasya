import { Link } from "react-router-dom";
import { Layers, ArrowRight, CheckCircle2, AlertTriangle } from "lucide-react";
import { useCatalogue } from "@/context/CatalogueContext";

export default function AdminCategories() {
  const { categories, products } = useCatalogue();

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          Categories ({categories.length})
        </h1>
        <p className="mt-1 text-sm text-ink/60">
          Overview of catalogue categories and their respective inventory distribution.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat, index) => {
          const categoryProducts = products.filter((p) => p.category === cat.slug);
          const inStock = categoryProducts.filter((p) => p.isAvailable !== false).length;
          const outOfStock = categoryProducts.filter((p) => p.isAvailable === false).length;

          return (
            <div
              key={cat.slug}
              className="flex flex-col justify-between overflow-hidden rounded-3xl border border-primary/10 bg-white p-6 shadow-card transition hover:shadow-soft"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sage/50 text-xs font-bold text-primary">
                    0{index + 1}
                  </span>
                  <span className="rounded-full bg-cream px-3 py-1 text-[11px] font-bold text-moss">
                    {categoryProducts.length} Products
                  </span>
                </div>

                <div className="mt-5 flex items-center gap-3.5">
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-sage/20 p-1 border border-primary/10">
                    <img src={cat.image} alt={cat.name} className="h-full w-full object-contain" />
                  </div>
                  <div>
                    <h2 className="font-display text-lg font-bold text-ink">{cat.name}</h2>
                    <p className="text-[11px] text-ink/40">/{cat.slug}</p>
                  </div>
                </div>

                <p className="mt-3 text-xs leading-5 text-ink/60">{cat.description}</p>

                {/* Stock distribution */}
                <div className="mt-5 flex items-center gap-4 rounded-2xl bg-cream/70 p-3 text-xs">
                  <div className="flex items-center gap-1.5 text-emerald-800 font-semibold">
                    <CheckCircle2 size={15} /> {inStock} in stock
                  </div>
                  {outOfStock > 0 ? (
                    <div className="flex items-center gap-1.5 text-red-700 font-bold">
                      <AlertTriangle size={15} /> {outOfStock} out of stock
                    </div>
                  ) : (
                    <div className="text-ink/40 text-[11px]">All available</div>
                  )}
                </div>
              </div>

              <div className="mt-6 border-t border-primary/10 pt-4">
                <Link
                  to={`/admin/products`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-deep"
                >
                  View {cat.shortName} in Products Table <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
