import { useEffect } from "react";
import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { EnquiryButton, CallButton } from "@/components/SiteShell";
import { LocationSection } from "@/components/Catalogue";
import { setPageMeta } from "@/lib/seo";

export default function Contact() {
  useEffect(() => {
    setPageMeta({
      title: "Contact & Visit Sasya Sanjeevini | Hanumantha Nagar Bangalore",
      description: "Visit Sasya Sanjeevini at 67, Ground Floor, Kanaka Complex, Kabir Mutt Road, Hanumantha Nagar, Bangalore - 560019. Call or WhatsApp 82965 99392 for instant gardening enquiries.",
      keywords: [
        "Sasya Sanjeevini contact",
        "Sasya Sanjeevini phone number",
        "gardening shop Hanumantha Nagar",
        "plant store near Ganesh Bavana",
        "Bangalore plant nursery contact",
      ],
    });
  }, []);
  return <>
    <section className="bg-deep px-5 pb-16 pt-12 text-cream sm:pb-20 sm:pt-20 lg:px-8"><div className="mx-auto max-w-7xl"><p className="eyebrow text-leaf">Contact Sasya Sanjeevini</p><h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">Let’s find the right thing for your plants.</h1><p className="mt-5 max-w-xl text-lg leading-8 text-cream/65">Call the shop, send an enquiry or visit us in Hanumantha Nagar, Bangalore.</p></div></section>
    <section className="bg-cream py-16 sm:py-20"><div className="mx-auto grid max-w-7xl gap-5 px-5 sm:grid-cols-3 lg:px-8"><a href="tel:8296599392" className="rounded-[1.5rem] bg-white p-6 shadow-card transition hover:-translate-y-1"><Phone className="text-primary" size={23} /><p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-moss">Call now</p><p className="mt-2 font-display text-2xl font-semibold text-ink">82965 99392</p></a><EnquiryButton label="WhatsApp enquiry" /><div className="rounded-[1.5rem] bg-warm/60 p-6"><MapPin className="text-clay" size={23} /><p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-clay">Visit the shop</p><p className="mt-2 font-display text-xl font-semibold text-ink">Hanumantha Nagar, Bangalore</p></div></div></section>
    <section className="bg-white py-16 sm:py-20"><div className="mx-auto max-w-7xl px-5 lg:px-8"><LocationSection /></div></section>
    <section className="bg-cream py-16 sm:py-20"><div className="mx-auto max-w-3xl px-5 text-center"><MessageCircle className="mx-auto text-primary" size={28} /><h2 className="mt-5 font-display text-3xl font-semibold text-ink">Know what you’re looking for?</h2><p className="mt-4 text-base leading-7 text-ink/60">Send the product name or category and ask about availability and pricing directly.</p><div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row"><EnquiryButton label="Start an enquiry" /><CallButton label="Call the shop" /></div></div></section>
  </>;
}
