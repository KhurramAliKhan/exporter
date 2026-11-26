export type ProductCategory = "car" | "truck" | "machinery" | "part" | "accessory";
export type AvailabilityStatus = "available" | "reserved" | "sold";
export type PublicationStatus = "draft" | "published" | "unpublished" | "archived";
export type InquiryStatus = "new" | "in_progress" | "contacted" | "completed" | "closed";

export interface ProductSummary {
  id: string;
  slug: string;
  stockNumber: string;
  title: string;
  category: ProductCategory;
  manufacturer?: string;
  model?: string;
  year?: number;
  price?: { amount: string; currency: string };
  priceOnRequest: boolean;
  availability: AvailabilityStatus;
  featured: boolean;
  primaryImageUrl?: string;
}

export interface PageMeta { page: number; pageSize: number; total: number; pageCount: number }
export interface ApiSuccess<T> { data: T; meta?: PageMeta }
export interface ApiFailure { error: { code: string; message: string; details?: unknown } }
