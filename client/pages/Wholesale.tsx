import { useEffect } from "react";
import { ArrowUpRight, Check, Package, Phone, Sprout } from "lucide-react";
import { Link } from "react-router-dom";
import { useCatalogue } from "@/context/CatalogueContext";
import { EnquiryButton } from "@/components/SiteShell";
import { LocationSection, ProductCard, SectionHeading, WholesaleCTA } from "@/components/Catalogue";
import { setPageMeta } from "@/lib/seo";

export default function Wholesale() {
  useEffect(() => {
    setPageMeta({
      title: "Wholesale Gardening Products & Bulk Manures | Sasya Sanjeevini Bangalore",
      description: "Direct wholesale supplier for nurseries, landscapers and big projects in Bangalore. Bulk manure bags, potting soil 25kg, cocopeat 5kg blocks, planters and metal stands.",
      keywords: [
        "wholesale gardening supplies Bangalore",
        "bulk manure supplier Bangalore",
        "wholesale plant pots Bangalore",
        "wholesale potting mix Bangalore",
        "nursery bulk supplies Bangalore",
      ],
    });
  }, []);
  const { publishedProducts } = useCatalogue();
  const bulkProducts = publishedProducts.filter((product) => ["manures-fertilizers", "growing-media", "pots-planters", "metal-stands"].includes(product.category)).slice(0, 6);
  return <>
    <section className="bg-deep px-5 pb-16 pt-12 text-cream sm:pb-20 sm:pt-20 lg:px-8"><div className="mx-auto grid max-w-7xl items-end gap-10 lg:grid-cols-[1fr_0.8fr]"><div><p className="eyebrow text-leaf">Wholesale supply</p><h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">Growing a little bigger?</h1><p className="mt-5 max-w-2xl text-lg leading-8 text-cream/65">Sasya Sanjeevini supplies gardening products at wholesale prices. Tell us what you need and enquire directly about available products and quantities.</p><div className="mt-8"><EnquiryButton label="Make a wholesale enquiry" /></div></div><div className="grid grid-cols-2 gap-3"><div className="rounded-[1.5rem] bg-cream/10 p-5"><Package className="text-leaf" size={22} /><p className="mt-8 font-display text-xl font-semibold">Bulk quantities</p><p className="mt-2 text-sm leading-6 text-cream/55">For nurseries, businesses and bigger planting projects.</p></div><div className="rounded-[1.5rem] bg-clay/20 p-5"><Phone className="text-warm" size={22} /><p className="mt-8 font-display text-xl font-semibold">Direct contact</p><p className="mt-2 text-sm leading-6 text-cream/55">Call or message the shop about your requirements.</p></div></div></div></section>
    <section className="bg-cream py-16 sm:py-20"><div className="mx-auto max-w-7xl px-5 lg:px-8"><SectionHeading eyebrow="A simple process" title="Plan your order with a real conversation." copy="There are no minimum order quantities or discounts listed here. Contact the shop to discuss what you’re looking for." /><div className="grid gap-4 sm:grid-cols-3"><div className="rounded-[1.5rem] bg-white p-6 shadow-card"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-sage text-primary">01</span><h2 className="mt-8 font-display text-xl font-semibold">Share your list</h2><p className="mt-2 text-sm leading-6 text-ink/55">Mention the products, sizes or kinds of pots you need.</p></div><div className="rounded-[1.5rem] bg-white p-6 shadow-card"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-warm text-clay">02</span><h2 className="mt-8 font-display text-xl font-semibold">Enquire directly</h2><p className="mt-2 text-sm leading-6 text-ink/55">Call or send a WhatsApp enquiry to Sasya Sanjeevini.</p></div><div className="rounded-[1.5rem] bg-white p-6 shadow-card"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-sage text-primary">03</span><h2 className="mt-8 font-display text-xl font-semibold">Visit or purchase</h2><p className="mt-2 text-sm leading-6 text-ink/55">Confirm the details and visit the physical shop.</p></div></div></div></section>
    <section className="bg-white py-16 sm:py-20"><div className="mx-auto max-w-7xl px-5 lg:px-8"><SectionHeading eyebrow="Where to start" title="Products often useful in larger quantities." action={<Link to="/products" className="inline-flex items-center gap-2 text-sm font-bold text-primary">View full catalogue <ArrowUpRight size={16} /></Link>} /><div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{bulkProducts.map((product) => <ProductCard key={product.slug} product={product} />)}</div></div></section>
    <section className="bg-cream py-16 sm:py-20"><div className="mx-auto max-w-7xl px-5 lg:px-8"><WholesaleCTA /></div></section>
    <section className="bg-white py-16 sm:py-20"><div className="mx-auto max-w-7xl px-5 lg:px-8"><LocationSection /></div></section>
  </>;
}
