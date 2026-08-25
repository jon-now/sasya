import { useEffect } from "react";
import { ArrowUpRight, Leaf, Sprout } from "lucide-react";
import { Link } from "react-router-dom";
import { categories } from "@/data/catalogue";
import { CategoryCard, SectionHeading } from "@/components/Catalogue";
import { setPageMeta } from "@/lib/seo";

export default function About() {
  useEffect(() => {
    setPageMeta({
      title: "About Sasya Sanjeevini | VYOM GROUP Bangalore",
      description: "Learn about Sasya Sanjeevini, operated by VYOM GROUP. Your trusted local supplier of organic manures, plant fertilizers, growing media and plant stands in Hanumantha Nagar, Bangalore.",
      keywords: ["Sasya Sanjeevini", "VYOM GROUP Bangalore", "gardening shop Hanumantha Nagar", "organic fertilizers Bangalore"],
    });
  }, []);
  return <>
    <section className="bg-deep px-5 pb-16 pt-12 text-cream sm:pb-20 sm:pt-20 lg:px-8"><div className="mx-auto max-w-7xl"><p className="eyebrow text-leaf">About the business</p><h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">A practical place for plant people.</h1><p className="mt-5 max-w-2xl text-lg leading-8 text-cream/65">Sasya Sanjeevini, operated by VYOM GROUP, supplies gardening-related products from its shop in Hanumantha Nagar, Bangalore.</p></div></section>
    <section className="bg-cream py-16 sm:py-20 lg:py-24"><div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-8"><div><span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-cream"><Leaf size={25} /></span><p className="eyebrow mt-8">What we supply</p><h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">The essentials for growing at home or at scale.</h2></div><div className="grid gap-5 sm:grid-cols-2"><div className="rounded-[1.5rem] bg-white p-6 shadow-card"><Sprout className="text-primary" size={24} /><h3 className="mt-8 font-display text-xl font-semibold">For home gardeners</h3><p className="mt-3 text-sm leading-6 text-ink/60">Find manures, fertilizers, growing media, pots and plant stands for your everyday garden.</p></div><div className="rounded-[1.5rem] bg-warm/60 p-6"><Leaf className="text-clay" size={24} /><h3 className="mt-8 font-display text-xl font-semibold">For wholesale needs</h3><p className="mt-3 text-sm leading-6 text-ink/60">The catalogue indicates wholesale supply for customers looking for larger quantities.</p></div></div></div></section>
    <section className="bg-white py-16 sm:py-20"><div className="mx-auto max-w-7xl px-5 lg:px-8"><SectionHeading eyebrow="The range" title="Explore the catalogue by category." action={<Link to="/products" className="inline-flex items-center gap-2 text-sm font-bold text-primary">All products <ArrowUpRight size={16} /></Link>} /><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{categories.map((category, index) => <CategoryCard key={category.slug} category={category} index={index} />)}</div></div></section>
  </>;
}
