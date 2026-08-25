import { useState, type ReactNode } from "react";
import { Link, NavLink } from "react-router-dom";
import { Leaf, Menu, MessageCircle, Phone, X } from "lucide-react";

const phoneNumber = "8296599392";
const displayPhone = "82965 99392";
const whatsappHref = (message: string) => `https://wa.me/918296599392?text=${encodeURIComponent(message)}`;

export function EnquiryButton({ productName, label = "Enquire" }: { productName?: string; label?: string }) {
  const message = productName
    ? `Hi, I am interested in ${productName}. Please let me know about availability and pricing.`
    : "Hi, I would like to enquire about gardening products from Sasya Sanjeevini.";

  return (
    <a
      href={whatsappHref(message)}
      target="_blank"
      rel="noreferrer"
      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      <MessageCircle size={16} aria-hidden="true" />
      {label}
    </a>
  );
}

export function CallButton({ label = "Call now", className = "" }: { label?: string; className?: string }) {
  return (
    <a
      href={`tel:${phoneNumber}`}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-primary/20 bg-white px-5 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${className}`}
    >
      <Phone size={16} aria-hidden="true" />
      {label}
    </a>
  );
}

const navItems = [
  ["Home", "/"],
  ["Products", "/products"],
  ["Wholesale", "/wholesale"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-primary/10 bg-cream/95 backdrop-blur-md">
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link to="/" className="group flex items-center gap-3" onClick={() => setMenuOpen(false)} aria-label="Sasya Sanjeevini home">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-cream shadow-soft transition-transform group-hover:-rotate-6">
            <Leaf size={21} strokeWidth={2.5} aria-hidden="true" />
          </span>
          <span className="leading-none">
            <span className="block font-display text-lg font-bold tracking-tight text-ink">Sasya Sanjeevini</span>
            <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.24em] text-moss">VYOM GROUP</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {navItems.map(([label, href]) => (
            <NavLink
              key={href}
              to={href}
              className={({ isActive }) => `text-sm font-medium transition-colors ${isActive ? "text-primary" : "text-ink/65 hover:text-primary"}`}
            >
              {label}
            </NavLink>
          ))}
          <a href={`tel:${phoneNumber}`} className="inline-flex min-h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
            <Phone size={15} aria-hidden="true" /> Call now
          </a>
        </nav>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/15 text-primary lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      {menuOpen && (
        <nav className="border-t border-primary/10 bg-cream px-5 pb-5 pt-2 lg:hidden" aria-label="Mobile navigation">
          {navItems.map(([label, href]) => (
            <NavLink
              key={href}
              to={href}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) => `flex min-h-12 items-center border-b border-primary/10 text-base font-medium ${isActive ? "text-primary" : "text-ink/75"}`}
            >
              {label}
            </NavLink>
          ))}
          <a href={`tel:${phoneNumber}`} className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary font-semibold text-primary-foreground">
            <Phone size={16} aria-hidden="true" /> Call {displayPhone}
          </a>
        </nav>
      )}
    </header>
  );
}

export function MobileContactBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-primary/10 bg-cream/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(29,65,46,0.08)] backdrop-blur-md lg:hidden">
      <a href={`tel:${phoneNumber}`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-primary/20 bg-white text-sm font-bold text-primary">
        <Phone size={17} aria-hidden="true" /> Call now
      </a>
      <a href={whatsappHref("Hi, I would like to enquire about gardening products from Sasya Sanjeevini.")} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary text-sm font-bold text-primary-foreground">
        <MessageCircle size={17} aria-hidden="true" /> WhatsApp
      </a>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-primary/10 bg-deep text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr] lg:px-8">
        <div>
          <Link to="/" className="flex items-center gap-3" aria-label="Sasya Sanjeevini home">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-leaf text-deep"><Leaf size={20} /></span>
            <span><span className="block font-display text-lg font-bold">Sasya Sanjeevini</span><span className="text-[10px] uppercase tracking-[0.2em] text-cream/55">VYOM GROUP</span></span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-cream/65">A gardening-products catalogue for finding the right growing supplies, pots and plant stands in Bangalore.</p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-leaf">Explore</p>
          <div className="mt-4 grid gap-3 text-sm text-cream/70"><Link to="/products" className="hover:text-cream">All products</Link><Link to="/wholesale" className="hover:text-cream">Wholesale</Link><Link to="/about" className="hover:text-cream">About</Link><Link to="/contact" className="hover:text-cream">Contact</Link></div>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-leaf">Visit or call</p>
          <address className="mt-4 not-italic text-sm leading-6 text-cream/70">67, Ground Floor, Kanaka Complex,<br />Kabir Mutt Road, Near Ganesh Bavana,<br />Hanumantha Nagar, Bangalore - 560 019.</address>
          <a href={`tel:${phoneNumber}`} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-cream hover:text-leaf"><Phone size={15} /> {displayPhone}</a>
        </div>
      </div>
      <div className="border-t border-cream/10 px-5 py-5 text-center text-xs text-cream/40 lg:px-8">Sasya Sanjeevini · Operated by VYOM GROUP</div>
    </footer>
  );
}

import { Outlet } from "react-router-dom";

export function SiteLayout({ children }: { children?: ReactNode }) {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <SiteHeader />
      <main className="pb-24 lg:pb-0">{children || <Outlet />}</main>
      <SiteFooter />
      <MobileContactBar />
    </div>
  );
}

