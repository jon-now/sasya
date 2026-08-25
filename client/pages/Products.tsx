import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useCatalogue } from "@/context/CatalogueContext";
import { type CategorySlug } from "@/data/catalogue";
import { ProductFilters, ProductGrid, SectionHeading } from "@/components/Catalogue";
import { EnquiryButton } from "@/components/SiteShell";
import { setPageMeta } from "@/lib/seo";

export default function Products() {
  useEffect(() => {
    setPageMeta({
      title: "Buy Gardening Products, Manures & Pots Online | Sasya Sanjeevini Bangalore",
      description: "Browse organic goat & cow manure, vermicompost, potting soil mix, cocopeat blocks, planters and plant stands available from Sasya Sanjeevini in Bangalore.",
      keywords: [
        "gardening catalogue Bangalore",
        "buy vermicompost Bangalore",
        "buy potting soil Bangalore",
        "buy cocopeat block Bangalore",
        "flower pots Bangalore",
        "plant stands Bangalore",
        "wholesale garden supplies",
      ],
      image: "/images/fertilizers/POTTING%20SOIL.png",
    });
  }, []);
  const { categories, publishedProducts } = useCatalogue();
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get("category");
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<CategorySlug | "all">(categories.some((category) => category.slug === initialCategory) ? initialCategory as CategorySlug : "all");
  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return publishedProducts.filter((product) => {
      const categoryMatch = activeCategory === "all" || product.category === activeCategory;
      const searchMatch = !query || [product.name, product.description, ...product.keywords].join(" ").toLowerCase().includes(query);
      return categoryMatch && searchMatch;
    });
  }, [activeCategory, publishedProducts, search]);

  return <>
    <section className="bg-deep px-5 pb-14 pt-12 text-cream sm:pb-16 sm:pt-16 lg:px-8"><div className="mx-auto max-w-7xl"><p className="eyebrow text-leaf">The catalogue</p><h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight sm:text-6xl">Tools, materials and places for plants to thrive.</h1><p className="mt-5 max-w-2xl text-base leading-7 text-cream/65 sm:text-lg">Browse gardening products available from Sasya Sanjeevini in Bangalore. Search by product, or explore by category.</p></div></section>
    <section className="bg-cream py-12 sm:py-16 lg:py-20"><div className="mx-auto max-w-7xl px-5 lg:px-8"><ProductFilters search={search} onSearch={setSearch} activeCategory={activeCategory} onCategory={setActiveCategory} /><div className="mb-5 flex items-center justify-between gap-4"><p className="text-sm text-ink/55"><span className="font-bold text-ink">{filteredProducts.length}</span> products in the catalogue</p>{search || activeCategory !== "all" ? <button type="button" onClick={() => { setSearch(""); setActiveCategory("all"); }} className="text-sm font-semibold text-primary hover:text-deep">Clear filters</button> : null}</div><ProductGrid products={filteredProducts} /></div></section>
    <section className="bg-white py-16 sm:py-20"><div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center lg:px-8"><div><p className="eyebrow">Can’t find what you need?</p><h2 className="mt-2 font-display text-3xl font-semibold text-ink">Ask the shop directly.</h2></div><EnquiryButton label="Send an enquiry" /></div></section>
  </>;
}
