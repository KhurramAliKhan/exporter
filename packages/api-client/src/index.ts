import type { ApiFailure, ApiSuccess, ProductSummary } from "@st-group/shared-types";

export class ApiError extends Error {
  constructor(public status: number, public code: string, message: string, public details?: unknown) { super(message); }
}

export interface ApiClientOptions { baseUrl: string; getAccessToken?: () => Promise<string | null>; fetch?: typeof globalThis.fetch }

export function createApiClient(options: ApiClientOptions) {
  const request = async <T>(path: string, init?: RequestInit): Promise<T> => {
    const token = await options.getAccessToken?.();
    const response = await (options.fetch ?? globalThis.fetch)(new URL(path, options.baseUrl), {
      ...init,
      headers: { Accept: "application/json", ...(init?.body ? { "Content-Type": "application/json" } : {}), ...(token ? { Authorization: `Bearer ${token}` } : {}), ...init?.headers }
    });
    if (!response.ok) {
      const body = await response.json().catch(() => null) as ApiFailure | null;
      throw new ApiError(response.status, body?.error.code ?? "HTTP_ERROR", body?.error.message ?? "Request failed", body?.error.details);
    }
    return response.status === 204 ? undefined as T : response.json() as Promise<T>;
  };
  return {
    products: (query = "") => request<ApiSuccess<ProductSummary[]>>(`/api/v1/products${query ? `?${query}` : ""}`),
    product: (slug: string) => request<ApiSuccess<ProductSummary>>(`/api/v1/products/${encodeURIComponent(slug)}`),
    submitInquiry: (input: unknown) => request<ApiSuccess<{ id: string }>>("/api/v1/inquiries", { method: "POST", body: JSON.stringify(input) })
  };
}
