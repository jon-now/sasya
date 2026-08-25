import React, { createContext, useContext, useEffect, useState } from "react";
import { categories, products as initialProducts, type Category, type CategorySlug, type Product, type ProductVariant } from "@/data/catalogue";

const STORAGE_KEY = "sasya_catalogue_products_v1";

interface CatalogueContextType {
  products: Product[];
  publishedProducts: Product[];
  featuredProducts: Product[];
  categories: Category[];
  addProduct: (product: Omit<Product, "slug"> & { slug?: string }) => Product;
  updateProduct: (slug: string, updates: Partial<Product>) => void;
  deleteProduct: (slug: string) => void;
  toggleStock: (slug: string) => void;
  togglePublish: (slug: string) => void;
  toggleFeatured: (slug: string) => void;
  resetToDefault: () => void;
  getProduct: (slug: string) => Product | undefined;
  getCategory: (slug: CategorySlug) => Category | undefined;
}

const CatalogueContext = createContext<CatalogueContextType | null>(null);

function prepareInitialProducts(): Product[] {
  const featuredSlugs = ["goat-manure-powder", "gaarden-pros-potting-soil-all-purpose", "cocopeat-block", "neem-powder", "normal-pots", "indigo"];
  
  return initialProducts.map((p) => {
    const isFeatured = featuredSlugs.includes(p.slug);
    // Add sample offer to vermicompost & neem-powder to showcase discount engine
    if (p.slug === "vermicompost") {
      return {
        ...p,
        isAvailable: true,
        isPublished: true,
        isFeatured,
        offerBadge: "20% OFF",
        discountPercent: 20,
        variants: [
          { label: "5 Kg", price: 80, mrp: 100, isAvailable: true },
          { label: "25 Kg", price: 200, mrp: 250, isAvailable: true },
        ],
      };
    }
    if (p.slug === "neem-powder") {
      return {
        ...p,
        isAvailable: true,
        isPublished: true,
        isFeatured,
        offerBadge: "22% OFF",
        discountPercent: 22,
        variants: [{ label: "1 Kg", price: 35, mrp: 45, isAvailable: true }],
      };
    }
    return {
      ...p,
      isAvailable: true,
      isPublished: true,
      isFeatured,
      variants: p.variants.map((v) => ({ ...v, isAvailable: true })),
    };
  });
}

export function CatalogueProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // ignore
    }
    return prepareInitialProducts();
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    } catch {
      // ignore
    }
  }, [products]);

  const publishedProducts = products.filter((p) => p.isPublished !== false);
  const featuredProducts = publishedProducts.filter((p) => p.isFeatured === true);

  const generateSlug = (name: string) => {
    const base = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    let slug = base || "product";
    let counter = 1;
    while (products.some((p) => p.slug === slug)) {
      slug = `${base}-${counter}`;
      counter++;
    }
    return slug;
  };

  const addProduct = (newProd: Omit<Product, "slug"> & { slug?: string }): Product => {
    const slug = newProd.slug && !products.some((p) => p.slug === newProd.slug) 
      ? newProd.slug 
      : generateSlug(newProd.name);

    const product: Product = {
      ...newProd,
      slug,
      isAvailable: newProd.isAvailable ?? true,
      isPublished: newProd.isPublished ?? true,
      isFeatured: newProd.isFeatured ?? false,
      keywords: newProd.keywords?.length ? newProd.keywords : newProd.name.toLowerCase().split(" "),
      variants: newProd.variants?.length ? newProd.variants : [{ label: "Standard", price: undefined, isAvailable: true }],
    };

    setProducts((prev) => [product, ...prev]);
    return product;
  };

  const updateProduct = (slug: string, updates: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((item) => {
        if (item.slug !== slug) return item;
        return {
          ...item,
          ...updates,
        };
      })
    );
  };

  const deleteProduct = (slug: string) => {
    setProducts((prev) => prev.filter((item) => item.slug !== slug));
  };

  const toggleStock = (slug: string) => {
    setProducts((prev) =>
      prev.map((item) => {
        if (item.slug !== slug) return item;
        const nextState = item.isAvailable === false ? true : false;
        return {
          ...item,
          isAvailable: nextState,
          // also sync variants if needed
          variants: item.variants.map((v) => ({ ...v, isAvailable: nextState })),
        };
      })
    );
  };

  const togglePublish = (slug: string) => {
    setProducts((prev) =>
      prev.map((item) => (item.slug === slug ? { ...item, isPublished: item.isPublished === false ? true : false } : item))
    );
  };

  const toggleFeatured = (slug: string) => {
    setProducts((prev) =>
      prev.map((item) => (item.slug === slug ? { ...item, isFeatured: !item.isFeatured } : item))
    );
  };

  const resetToDefault = () => {
    const defaults = prepareInitialProducts();
    setProducts(defaults);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaults));
    } catch {
      // ignore
    }
  };

  const getProduct = (slug: string) => products.find((p) => p.slug === slug);
  const getCategory = (slug: CategorySlug) => categories.find((c) => c.slug === slug);

  return (
    <CatalogueContext.Provider
      value={{
        products,
        publishedProducts,
        featuredProducts,
        categories,
        addProduct,
        updateProduct,
        deleteProduct,
        toggleStock,
        togglePublish,
        toggleFeatured,
        resetToDefault,
        getProduct,
        getCategory,
      }}
    >
      {children}
    </CatalogueContext.Provider>
  );
}

export function useCatalogue() {
  const context = useContext(CatalogueContext);
  if (!context) {
    throw new Error("useCatalogue must be used within a CatalogueProvider");
  }
  return context;
}
