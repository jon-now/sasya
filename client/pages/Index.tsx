import { useEffect } from "react";
import { ArrowDownRight, ArrowUpRight, Leaf, MapPin, Phone, Sprout } from "lucide-react";
import { Link } from "react-router-dom";
import { useCatalogue } from "@/context/CatalogueContext";
import { CategoryCard, LocationSection, ProductCard, SectionHeading, WholesaleCTA } from "@/components/Catalogue";
import { CallButton, EnquiryButton } from "@/components/SiteShell";
import { setPageMeta } from "@/lib/seo";

const heroImage = "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=1500&q=88";

export default function Index() {
  useEffect(() => {
    setPageMeta({
      title: "Sasya Sanjeevini | Gardening Products, Manures & Pots in Bangalore",
      description: "Sasya Sanjeevini (VYOM GROUP) supplies organic manures, potting soil, cocopeat, planter pots, hanging pots & metal plant stands at wholesale prices in Hanumantha Nagar, Bangalore.",
      keywords: [
        "Sasya Sanjeevini",
        "gardening products Bangalore",
        "organic manure Bangalore",
        "vermicompost Bangalore",
        "goat manure Bangalore",
        "cow manure Bangalore",
        "potting soil Bangalore",
        "plant stands Bangalore",
        "plant pots Hanumantha Nagar",
        "gardening store Basavanagudi",
      ],
      image: "/images/fertilizers/Goat%20Manure%20Powder.png",
    });
  }, []);
  const { categories, featuredProducts, publishedProducts } = useCatalogue();
  const featured = featuredProducts.length > 0 ? featuredProducts : publishedProducts.slice(0, 6);
  return (
    <>
      <section className="relative overflow-hidden bg-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-10 sm:pb-20 sm:pt-16 lg:grid-cols-[1fr_0.95fr] lg:gap-16 lg:px-8 lg:pb-24 lg:pt-20">
          <div className="relative z-10">
            <p className="eyebrow flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-leaf" /> Gardening essentials, Bangalore</p>
            <h1 className="mt-5 max-w-2xl font-display text-[3.25rem] font-semibold leading-[0.98] tracking-[-0.055em] text-ink sm:text-6xl lg:text-[5.25rem]">Everything you need to <span className="text-primary">grow better.</span></h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-ink/60 sm:text-lg">Sasya Sanjeevini supplies organic manures, fertilizers, potting media, pots, planters and metal plant stands at wholesale prices.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row"><Link to="/products" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-cream shadow-soft transition hover:bg-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Browse products <ArrowUpRight size={17} /></Link><CallButton label="Call 82965 99392" /></div>
            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-primary/10 pt-5 text-sm text-ink/55"><span className="inline-flex items-center gap-2"><Sprout size={16} className="text-leaf" /> Products for every grower</span><span className="inline-flex items-center gap-2"><MapPin size={16} className="text-leaf" /> Hanumantha Nagar, Bangalore</span></div>
          </div>
          <div className="relative mx-auto w-full max-w-[32rem] lg:max-w-none">
            <div className="absolute -right-5 -top-5 h-24 w-24 rounded-full border border-leaf/40 sm:-right-9 sm:-top-9 sm:h-32 sm:w-32" />
            <div className="relative aspect-[0.9] overflow-hidden rounded-[2rem] bg-deep shadow-soft sm:aspect-[1.05] lg:aspect-[0.88]">
              <img src={heroImage} alt="Lush green plants in a home garden" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-deep/70 via-transparent to-deep/5" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-cream sm:bottom-7 sm:left-7 sm:right-7"><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-leaf">Start with the right base</p><p className="mt-2 max-w-[13rem] font-display text-2xl font-semibold leading-tight">Make space for more green.</p></div><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cream/30 bg-cream/10 backdrop-blur"><Leaf size={19} /></span></div>
            </div>
            <div className="absolute -bottom-5 -left-4 hidden rounded-2xl bg-white p-4 shadow-soft sm:block lg:-left-8"><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-moss">One easy stop</p><p className="mt-1 font-display text-lg font-semibold text-ink">Soil · pots · stands</p></div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8"><SectionHeading eyebrow="Browse the range" title="A better starting point for every plant corner." copy="From the mix beneath your plant to the pot it grows in, find everyday gardening supplies in one catalogue." action={<Link to="/products" className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-deep">View all products <ArrowUpRight size={16} /></Link>} /><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{categories.map((category, index) => <CategoryCard key={category.slug} category={category} index={index} />)}</div></div>
      </section>

      <section className="bg-cream py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8"><SectionHeading eyebrow="Featured catalogue" title="Good things for your next growing project." copy="A few catalogue favourites to help you get started. Prices are shown where provided; ask us about the rest." action={<Link to="/products" className="hidden items-center gap-2 text-sm font-bold text-primary hover:text-deep sm:inline-flex">Explore catalogue <ArrowUpRight size={16} /></Link>} /><div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{featured.map((product) => <ProductCard key={product.slug} product={product} />)}</div><Link to="/products" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-deep sm:hidden">Explore the full catalogue <ArrowUpRight size={16} /></Link></div>
      </section>

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8"><div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-end"><div><p className="eyebrow">Why Sasya Sanjeevini</p><h2 className="mt-3 max-w-lg font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Less searching. More growing.</h2><p className="mt-4 max-w-md text-base leading-7 text-ink/60">A straightforward way to discover gardening products, check catalogue details and speak directly to the shop.</p></div><div className="grid gap-4 sm:grid-cols-3"><div className="rounded-[1.5rem] bg-sage/45 p-5"><span className="font-display text-3xl font-semibold text-primary">01</span><h3 className="mt-8 font-semibold text-ink">Browse clearly</h3><p className="mt-2 text-sm leading-6 text-ink/55">Explore products by the way you garden.</p></div><div className="rounded-[1.5rem] bg-warm/70 p-5"><span className="font-display text-3xl font-semibold text-clay">02</span><h3 className="mt-8 font-semibold text-ink">Ask directly</h3><p className="mt-2 text-sm leading-6 text-ink/55">Call or send an enquiry with a product name.</p></div><div className="rounded-[1.5rem] bg-sage/45 p-5"><span className="font-display text-3xl font-semibold text-primary">03</span><h3 className="mt-8 font-semibold text-ink">Visit the shop</h3><p className="mt-2 text-sm leading-6 text-ink/55">Find us in Hanumantha Nagar, Bangalore.</p></div></div></div></div>
      </section>

      <section className="bg-cream py-16 sm:py-20 lg:py-24"><div className="mx-auto max-w-7xl px-5 lg:px-8"><WholesaleCTA /></div></section>

      <section className="bg-white py-16 sm:py-20 lg:py-24"><div className="mx-auto max-w-7xl px-5 lg:px-8"><LocationSection /></div></section>

      <section className="bg-deep px-5 py-16 text-center text-cream sm:py-20 lg:px-8 lg:py-24"><p className="eyebrow text-leaf">Your next plant project starts here</p><h2 className="mx-auto mt-4 max-w-2xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">Find what you need. Then grow from there.</h2><p className="mx-auto mt-5 max-w-lg text-base leading-7 text-cream/65">Browse the catalogue or speak with Sasya Sanjeevini about the products you’re looking for.</p><div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><Link to="/products" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-leaf px-6 text-sm font-bold text-deep hover:bg-cream">Browse products <ArrowDownRight size={17} /></Link><EnquiryButton label="Send an enquiry" /></div><a href="tel:8296599392" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-cream/70 hover:text-cream"><Phone size={15} /> 82965 99392</a></section>
    </>
  );
}
