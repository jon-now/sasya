import { useEffect } from "react";
import { ArrowLeft, ArrowUpRight, Check, MessageCircle, AlertCircle, Tag } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { formatPrice } from "@/data/catalogue";
import { useCatalogue } from "@/context/CatalogueContext";
import { Breadcrumbs, ProductCard } from "@/components/Catalogue";
import { CallButton, EnquiryButton } from "@/components/SiteShell";
import { setPageMeta } from "@/lib/seo";

export default function ProductDetail() {
  const { slug } = useParams();
  const { getProduct, getCategory, publishedProducts } = useCatalogue();
  const product = slug ? getProduct(slug) : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    if (product) {
      const categoryName = getCategory(product.category)?.name || "Gardening Supplies";
      const isOut = product.isAvailable === false;
      const firstVar = product.variants[0];

      const productSchema = {
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        image: product.image.startsWith("http")
          ? product.image
          : `https://sasyasanjeevini.com${product.image}`,
        description: product.description,
        category: categoryName,
        brand: {
          "@type": "Brand",
          name: "Sasya Sanjeevini",
        },
        offers: product.variants.map((v) => ({
          "@type": "Offer",
          name: `${product.name} - ${v.label}`,
          price: v.price || 0,
          priceCurrency: "INR",
          availability:
            v.isAvailable === false || isOut
              ? "https://schema.org/OutOfStock"
              : "https://schema.org/InStock",
          seller: {
            "@type": "Organization",
            name: "Sasya Sanjeevini",
          },
        })),
      };

      setPageMeta({
        title: `${product.name} | Sasya Sanjeevini Bangalore`,
        description: `${product.description} Available at Sasya Sanjeevini in Hanumantha Nagar, Bangalore. ${
          firstVar?.price ? `Price starts at ₹${firstVar.price}.` : "Price on enquiry."
        }`,
        keywords: [
          product.name,
          `${product.name} Bangalore`,
          categoryName,
          "Sasya Sanjeevini",
          "Hanumantha Nagar plant shop",
          ...(product.keywords || []),
        ],
        image: product.image,
        type: "product",
        schema: productSchema,
      });
    } else {
      setPageMeta({
        title: "Product Not Found | Sasya Sanjeevini",
        description: "Explore the Sasya Sanjeevini gardening catalogue in Bangalore.",
      });
    }
  }, [product, slug]);

  if (!product) return <ProductMissing />;
  const category = getCategory(product.category);
  const isOutOfStock = product.isAvailable === false;
  const related = publishedProducts
    .filter((item) => item.category === product.category && item.slug !== product.slug)
    .slice(0, 3);

  const hasOffer = Boolean(
    product.offerBadge ||
      (product.discountPercent && product.discountPercent > 0) ||
      product.variants.some((v) => v.mrp && v.price && v.mrp > v.price)
  );

  return (
    <>
      <section className="bg-cream px-5 pb-14 pt-9 sm:pb-20 sm:pt-12 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Breadcrumbs items={[{ label: "Products", href: "/products" }, { label: product.name }]} />
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-start lg:gap-16">
            <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[2rem] bg-sage/20 p-6 shadow-soft sm:aspect-[1.1] lg:sticky lg:top-28">
              <img
                src={product.image}
                alt={`${product.name} from Sasya Sanjeevini`}
                className={`h-full w-full object-contain ${isOutOfStock ? "grayscale-[20%]" : ""}`}
              />
              <span className="absolute left-5 top-5 rounded-full bg-cream/90 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-primary backdrop-blur-sm shadow-xs">
                {category?.shortName}
              </span>
              {isOutOfStock ? (
                <span className="absolute right-5 top-5 rounded-full bg-red-600 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm">
                  Out of Stock
                </span>
              ) : hasOffer && (product.offerBadge || product.discountPercent) ? (
                <span className="absolute right-5 top-5 flex items-center gap-1.5 rounded-full bg-amber-500 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm">
                  <Tag size={13} /> {product.offerBadge || `${product.discountPercent}% OFF`}
                </span>
              ) : null}
            </div>

            <div className="lg:pt-4">
              <Link to="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-deep">
                <ArrowLeft size={15} /> Back to products
              </Link>
              <p className="eyebrow mt-9">{category?.name}</p>
              
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
                  {product.name}
                </h1>
                {isOutOfStock && (
                  <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-700">
                    Currently Unavailable
                  </span>
                )}
              </div>

              <p className="mt-5 max-w-xl text-lg leading-8 text-ink/60">{product.description}</p>

              {isOutOfStock && (
                <div className="mt-6 flex items-center gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                  <AlertCircle size={20} className="shrink-0 text-red-600" />
                  <span>This product is currently out of stock. You can still message or call us to check when new stock arrives.</span>
                </div>
              )}

              <div className="mt-8 border-y border-primary/10 py-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-moss">Available sizes & pricing</p>
                <div className="mt-4 divide-y divide-primary/10">
                  {product.variants.map((variant) => {
                    const varOutOfStock = variant.isAvailable === false || isOutOfStock;
                    const varHasDiscount = Boolean(variant.mrp && variant.price && variant.mrp > variant.price);
                    const varDiscountPercent = varHasDiscount ? Math.round(((variant.mrp! - variant.price!) / variant.mrp!) * 100) : 0;
                    
                    return (
                      <div key={variant.label} className="flex items-center justify-between gap-4 py-3.5 text-sm">
                        <div className="flex items-center gap-2.5">
                          <span className={`font-medium ${varOutOfStock ? "text-ink/50 line-through" : "text-ink/80"}`}>
                            {variant.label}
                          </span>
                          {varOutOfStock ? (
                            <span className="rounded bg-red-100 px-2 py-0.5 text-[11px] font-semibold text-red-700">
                              Out of Stock
                            </span>
                          ) : varHasDiscount ? (
                            <span className="rounded bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800">
                              {varDiscountPercent}% OFF
                            </span>
                          ) : null}
                        </div>
                        <div className="flex items-baseline gap-2">
                          {varHasDiscount && !varOutOfStock && (
                            <span className="text-xs text-ink/40 line-through">₹{variant.mrp}</span>
                          )}
                          <span className="font-bold text-ink">
                            {formatPrice(variant.price)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {product.usage && (
                <div className="mt-7 rounded-2xl bg-sage/45 p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Product use</p>
                  <p className="mt-2 flex gap-2 text-sm leading-6 text-ink/70">
                    <Check size={17} className="mt-0.5 shrink-0 text-primary" /> {product.usage}
                  </p>
                </div>
              )}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <EnquiryButton
                  productName={isOutOfStock ? `${product.name} (Check Restock Availability)` : product.name}
                  label={isOutOfStock ? "Enquire about restock" : "Enquire about this product"}
                />
                <CallButton label="Call the shop" />
              </div>
              <p className="mt-4 flex items-start gap-2 text-xs leading-5 text-ink/45">
                <MessageCircle size={14} className="mt-0.5 shrink-0" /> Enquiry opens WhatsApp with the product name included. Availability and pricing can be confirmed directly with the shop.
              </p>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Keep exploring</p>
                <h2 className="mt-3 font-display text-3xl font-semibold text-ink">More from this category</h2>
              </div>
              <Link to={`/products?category=${product.category}`} className="hidden items-center gap-2 text-sm font-bold text-primary sm:inline-flex">
                View category <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.slug} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function ProductMissing() { return <section className="bg-cream px-5 py-24 text-center sm:py-32"><p className="eyebrow">Product not found</p><h1 className="mt-4 font-display text-4xl font-semibold text-ink">That product isn’t in the catalogue.</h1><p className="mx-auto mt-4 max-w-md text-ink/60">Explore the full range or speak with the shop directly.</p><Link to="/products" className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-cream">Browse products <ArrowUpRight size={16} /></Link></section>; }
