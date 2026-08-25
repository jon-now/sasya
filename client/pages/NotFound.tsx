import { ArrowUpRight, Leaf } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return <section className="bg-cream px-5 py-24 text-center sm:py-32"><span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-cream"><Leaf size={25} /></span><p className="eyebrow mt-8">Page not found</p><h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">This path doesn’t lead to the garden.</h1><p className="mx-auto mt-5 max-w-md text-base leading-7 text-ink/60">Try the catalogue or head back to the Sasya Sanjeevini home page.</p><Link to="/products" className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-cream">Browse products <ArrowUpRight size={17} /></Link></section>;
}
