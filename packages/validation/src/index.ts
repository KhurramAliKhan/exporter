import { z } from "zod";

export const productQuerySchema = z.object({
  q: z.string().trim().max(120).optional(),
  category: z.enum(["car", "truck", "machinery", "part", "accessory"]).optional(),
  manufacturerId: z.uuid().optional(),
  modelId: z.uuid().optional(),
  yearMin: z.coerce.number().int().min(1900).max(2100).optional(),
  yearMax: z.coerce.number().int().min(1900).max(2100).optional(),
  priceMin: z.coerce.number().nonnegative().optional(),
  priceMax: z.coerce.number().nonnegative().optional(),
  availability: z.enum(["available", "reserved", "sold"]).optional(),
  sort: z.enum(["latest", "price_asc", "price_desc", "year", "mileage", "featured"]).default("latest"),
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(24)
}).refine((v) => !v.yearMin || !v.yearMax || v.yearMin <= v.yearMax, { message: "Minimum year must not exceed maximum year" });

export const inquirySchema = z.object({
  productId: z.uuid().optional(),
  name: z.string().trim().min(2).max(100),
  email: z.email(),
  phone: z.string().trim().min(7).max(30),
  country: z.string().trim().min(2).max(80),
  message: z.string().trim().min(10).max(3000),
  source: z.enum(["web", "android"])
});

export type ProductQuery = z.infer<typeof productQuerySchema>;
export type InquiryInput = z.infer<typeof inquirySchema>;
