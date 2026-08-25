import { type ReactNode } from "react";
import { ArrowUpRight, Check, ChevronRight, Search, SlidersHorizontal } from "lucide-react";
import { Link } from "react-router-dom";
import { categories, type CategorySlug, type Product, formatPrice, getCategory } from "@/data/catalogue";
import { EnquiryButton } from "./SiteShell";

export function SectionHeading({ eyebrow, title, copy, action }: { eyebrow: string; title: string; copy?: string; action?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div className="max-w-2xl">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{title}</h2>
        {copy && <p className="mt-4 max-w-xl text-base leading-7 text-ink/60">{copy}</p>}
      </div>
      {action}
    </div>
  );
}

export function CategoryCard({ category, index = 0 }: { category: (typeof categories)[number]; index?: number }) {
  return (
    <Link to={`/products?category=${category.slug}`} className="group relative min-h-[17rem] overflow-hidden rounded-[1.5rem] bg-deep shadow-soft transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-cream">
      <img src={category.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-55 transition duration-500 group-hover:scale-105 group-hover:opacity-65" />
      <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/35 to-transparent" />
      <div className="relative flex h-full flex-col justify-between p-5 text-cream">
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/25 bg-deep/25 text-sm text-cream/80">0{index + 1}</span>
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-leaf">{category.countLabel}</p>
          <h3 className="max-w-[14rem] font-display text-2xl font-semibold leading-tight">{category.name}</h3>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-cream/80">Browse category <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
        </div>
      </div>
    </Link>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const category = getCategory(product.category);
  const shownVariants = product.variants.slice(0, 2);
  const isOutOfStock = product.isAvailable === false;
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
    <article className={`group flex min-w-0 flex-col overflow-hidden rounded-[1.5rem] border border-primary/10 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-soft ${isOutOfStock ? "opacity-90" : ""}`}>
      <Link to={`/products/${product.slug}`} className="relative flex aspect-[1.12] items-center justify-center overflow-hidden bg-sage/20 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset" aria-label={`View details for ${product.name}`}>
        <img src={product.image} alt={`${product.name} from Sasya Sanjeevini`} loading="lazy" className={`h-full w-full object-contain transition duration-500 group-hover:scale-105 ${isOutOfStock ? "grayscale-[25%]" : ""}`} />
        <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-primary backdrop-blur-sm shadow-xs">{category?.shortName}</span>
        
        {isOutOfStock ? (
          <span className="absolute right-4 top-4 rounded-full bg-red-600 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
            Out of Stock
          </span>
        ) : hasOffer && offerText ? (
          <span className="absolute right-4 top-4 rounded-full bg-amber-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
            {offerText}
          </span>
        ) : null}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <Link to={`/products/${product.slug}`} className="font-display text-xl font-semibold leading-tight text-ink hover:text-primary">{product.name}</Link>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-ink/55">{product.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {shownVariants.map((variant) => (
            <span key={variant.label} className={`rounded-full px-2.5 py-1 text-xs font-medium ${variant.isAvailable === false ? "bg-red-50 text-red-700 line-through opacity-75" : "bg-sage/50 text-primary"}`}>
              {variant.label}
            </span>
          ))}
          {product.variants.length > 2 && <span className="rounded-full bg-sage/50 px-2.5 py-1 text-xs font-medium text-primary">+{product.variants.length - 2}</span>}
        </div>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-primary/10 pt-5">
          <div className="flex flex-col">
            {firstVariant?.mrp && firstVariant?.price && firstVariant.mrp > firstVariant.price && (
              <span className="text-xs text-ink/40 line-through">₹{firstVariant.mrp}</span>
            )}
            <span className="text-sm font-bold text-ink">
              {isOutOfStock ? <span className="text-red-600 font-semibold">Out of Stock</span> : formatPrice(firstVariant?.price)}
            </span>
          </div>
          <Link to={`/products/${product.slug}`} className="inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-primary hover:text-deep">
            Details <ChevronRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({ products, emptyMessage = "No products match that search." }: { products: Product[]; emptyMessage?: string }) {
  if (!products.length) return <div className="rounded-[1.5rem] border border-dashed border-primary/25 bg-white p-12 text-center text-ink/60">{emptyMessage}</div>;
  return <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{products.map((product) => <ProductCard key={product.slug} product={product} />)}</div>;
}

export function ProductFilters({ search, onSearch, activeCategory, onCategory }: { search: string; onSearch: (value: string) => void; activeCategory: CategorySlug | "all"; onCategory: (value: CategorySlug | "all") => void }) {
  return (
    <div className="mb-8 rounded-[1.5rem] border border-primary/10 bg-white p-4 shadow-card sm:p-5">
      <div className="relative">
        <Search size={19} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-primary/60" aria-hidden="true" />
        <label htmlFor="product-search" className="sr-only">Search products</label>
        <input id="product-search" type="search" value={search} onChange={(event) => onSearch(event.target.value)} placeholder="Search cocopeat, manure, pots..." className="min-h-12 w-full rounded-xl border border-primary/15 bg-cream pl-12 pr-4 text-sm text-ink outline-none transition placeholder:text-ink/40 focus:border-primary focus:ring-2 focus:ring-primary/15" />
      </div>
      <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1" aria-label="Filter by category">
        <SlidersHorizontal size={16} className="mr-1 shrink-0 text-primary/70" aria-hidden="true" />
        <button type="button" onClick={() => onCategory("all")} className={`min-h-10 shrink-0 rounded-full px-4 text-sm font-semibold transition ${activeCategory === "all" ? "bg-primary text-cream" : "bg-sage/50 text-primary hover:bg-sage"}`}>All products</button>
        {categories.map((category) => <button type="button" key={category.slug} onClick={() => onCategory(category.slug)} className={`min-h-10 shrink-0 rounded-full px-4 text-sm font-semibold transition ${activeCategory === category.slug ? "bg-primary text-cream" : "bg-sage/50 text-primary hover:bg-sage"}`}>{category.shortName}</button>)}
      </div>
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-ink/45"><Link to="/" className="hover:text-primary">Home</Link>{items.map((item) => <span key={item.label} className="flex items-center gap-2"><ChevronRight size={13} aria-hidden="true" />{item.href ? <Link to={item.href} className="hover:text-primary">{item.label}</Link> : <span className="text-ink/70">{item.label}</span>}</span>)}</nav>;
}

export function WholesaleCTA() {
  return (
    <section className="overflow-hidden rounded-[2rem] bg-primary text-cream">
      <div className="relative grid items-center gap-8 px-6 py-10 sm:px-10 lg:grid-cols-[1fr_auto] lg:px-14 lg:py-14">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-cream/10" />
        <div className="absolute -bottom-32 right-24 h-64 w-64 rounded-full border border-cream/10" />
        <div className="relative">
          <p className="eyebrow text-leaf">For nurseries & growing businesses</p>
          <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">Looking for bulk quantities?</h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-cream/70">The catalogue indicates wholesale supply. Share what you need with Sasya Sanjeevini and enquire directly about available products and quantities.</p>
        </div>
        <EnquiryButton label="Make a wholesale enquiry" />
      </div>
    </section>
  );
}

export function LocationSection() {
  return (
    <section className="grid overflow-hidden rounded-[2rem] border border-primary/10 bg-white shadow-card lg:grid-cols-[1fr_1.1fr]">
      <div className="relative min-h-[18rem] overflow-hidden bg-deep p-8 text-cream sm:p-10">
        <div className="absolute inset-0 opacity-35" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, #a8d596 0 1px, transparent 1.5px)", backgroundSize: "22px 22px" }} />
        <div className="relative flex h-full flex-col justify-between">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-leaf text-deep"><Check size={23} /></span>
          <div><p className="eyebrow text-leaf">Come by the shop</p><h2 className="mt-3 max-w-sm font-display text-3xl font-semibold">Find your next growing essential in Bangalore.</h2></div>
        </div>
      </div>
      <div className="p-8 sm:p-10">
        <p className="eyebrow">Visit Sasya Sanjeevini</p>
        <address className="mt-4 not-italic text-lg font-medium leading-8 text-ink">67, Ground Floor, Kanaka Complex,<br />Kabir Mutt Road, Near Ganesh Bavana,<br />Hanumantha Nagar,<br />Bangalore - 560 019.</address>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row"><a href="https://www.google.com/maps/search/?api=1&query=67%20Ground%20Floor%20Kanaka%20Complex%20Kabir%20Mutt%20Road%20Near%20Ganesh%20Bavana%20Hanumantha%20Nagar%20Bangalore%20560019" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-cream hover:bg-primary/90">Get directions <ArrowUpRight size={15} className="ml-2" /></a><a href="tel:8296599392" className="inline-flex min-h-11 items-center justify-center rounded-full border border-primary/20 px-5 text-sm font-semibold text-primary hover:bg-sage/40">82965 99392</a></div>
      </div>
    </section>
  );
}
