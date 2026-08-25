import { useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  Layers,
  Tag,
  Settings,
  ExternalLink,
  Plus,
  Menu,
  X,
  Leaf,
  Store,
  LogOut,
} from "lucide-react";
import { useCatalogue } from "@/context/CatalogueContext";
import { ProductFormModal } from "./ProductFormModal";

const navItems = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard, exact: true },
  { label: "Products", href: "/admin/products", icon: Package },
  { label: "Categories", href: "/admin/categories", icon: Layers },
  { label: "Offers & Deals", href: "/admin/offers", icon: Tag },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export default function AdminLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const { products } = useCatalogue();
  const location = useLocation();

  const outOfStockCount = products.filter((p) => p.isAvailable === false).length;
  const offersCount = products.filter(
    (p) => p.offerBadge || (p.discountPercent && p.discountPercent > 0) || p.variants.some((v) => v.mrp && v.price && v.mrp > v.price)
  ).length;

  return (
    <div className="flex min-h-screen bg-[#F6F5EF] text-ink">
      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-primary/10 bg-white lg:flex">
        {/* Brand */}
        <div className="flex h-20 items-center justify-between border-b border-primary/10 px-6">
          <Link to="/admin" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-cream shadow-xs">
              <Leaf size={19} strokeWidth={2.5} />
            </span>
            <div>
              <span className="block font-display text-sm font-bold text-ink">Sasya Sanjeevini</span>
              <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-moss">Catalogue Admin</span>
            </div>
          </Link>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1.5 px-3 py-6">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.exact
              ? location.pathname === "/admin" || location.pathname === "/admin/"
              : location.pathname.startsWith(item.href) && item.href !== "/admin";

            return (
              <Link
                key={item.href}
                to={item.href}
                className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-bold transition-all ${
                  isActive
                    ? "bg-primary text-cream shadow-sm"
                    : "text-ink/70 hover:bg-sage/30 hover:text-ink"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon size={17} />
                  {item.label}
                </span>

                {item.label === "Products" && outOfStockCount > 0 && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      isActive ? "bg-red-500 text-white" : "bg-red-100 text-red-700"
                    }`}
                  >
                    {outOfStockCount} out
                  </span>
                )}

                {item.label === "Offers & Deals" && offersCount > 0 && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      isActive ? "bg-amber-400 text-deep" : "bg-amber-100 text-amber-900"
                    }`}
                  >
                    {offersCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Quick Store Link & Logout */}
        <div className="border-t border-primary/10 p-4 space-y-2">
          <Link
            to="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-2xl border border-primary/15 bg-cream/70 p-2.5 text-xs font-bold text-primary transition hover:border-primary hover:bg-white"
          >
            <span className="flex items-center gap-2">
              <Store size={15} />
              Public Website
            </span>
            <ExternalLink size={12} />
          </Link>

          <button
            type="button"
            onClick={() => {
              sessionStorage.removeItem("sasya_admin_authenticated");
              window.location.reload();
            }}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-red-200 bg-red-50/60 p-2 text-xs font-bold text-red-700 hover:bg-red-100 transition"
          >
            <LogOut size={13} /> Lock / Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-primary/10 bg-white/95 px-4 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/15 text-primary lg:hidden"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <div className="hidden sm:block">
              <span className="text-xs font-bold uppercase tracking-wider text-moss">Sasya Sanjeevini</span>
              <span className="mx-2 text-ink/30">/</span>
              <span className="text-xs font-semibold text-ink/70">Catalogue Management</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-primary/20 bg-cream px-3.5 text-xs font-bold text-primary transition hover:bg-sage/40 lg:hidden"
            >
              <Store size={14} /> Public Site
            </Link>

            <button
              type="button"
              onClick={() => setIsAddModalOpen(true)}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-primary px-4 text-xs font-bold text-cream shadow-sm transition hover:bg-deep focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              <Plus size={15} /> Add Product
            </button>
          </div>
        </header>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="border-b border-primary/10 bg-white px-4 pb-5 pt-3 lg:hidden">
            <nav className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = item.exact
                  ? location.pathname === "/admin" || location.pathname === "/admin/"
                  : location.pathname.startsWith(item.href) && item.href !== "/admin";
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-bold ${
                      isActive ? "bg-primary text-cream" : "text-ink/75 hover:bg-sage/30"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon size={18} />
                      {item.label}
                    </span>
                  </Link>
                );
              })}
            </nav>
          </div>
        )}

        {/* Page Content View */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-8">
          <Outlet />
        </main>
      </div>

      {/* Global Add Product Modal */}
      <ProductFormModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
    </div>
  );
}
