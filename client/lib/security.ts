import { z } from "zod";

/**
 * Validates that an image URL begins with a safe web protocol (http:, https:, or relative /)
 * Prevents javascript:, data:text/html, or vbscript: URL injection.
 */
export function isSafeImageUrl(url?: string): boolean {
  if (!url) return false;
  const trimmed = url.trim().toLowerCase();
  return (
    trimmed.startsWith("/") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("./")
  );
}

export const ProductVariantSchema = z.object({
  label: z.string().min(1, "Variant label is required"),
  price: z.number().optional().nullable(),
  mrp: z.number().optional().nullable(),
  isAvailable: z.boolean().optional(),
});

export const ProductSchema = z.object({
  slug: z.string().min(1, "Slug is required"),
  name: z.string().min(1, "Product name is required"),
  category: z.enum([
    "manures-fertilizers",
    "growing-media",
    "pots-planters",
    "hanging-pots",
    "metal-stands",
    "plates-accessories",
  ]),
  image: z
    .string()
    .min(1)
    .refine((url) => isSafeImageUrl(url), {
      message: "Image URL must use http://, https://, or a relative / path",
    }),
  description: z.string().min(1, "Description is required"),
  variants: z.array(ProductVariantSchema).min(1, "At least one variant is required"),
  usage: z.string().optional(),
  keywords: z.array(z.string()).optional(),
  isAvailable: z.boolean().optional(),
  isPublished: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
  offerBadge: z.string().optional(),
  discountPercent: z.number().optional(),
});

export const CatalogueBackupSchema = z.array(ProductSchema);
