import { products, series } from "../data/products";

// Inquiry List 只是浏览期的临时清单：客户可去重添加，内部 SKU / G 编号仅用于后台关联。
export const inquiryListStorageKey = "glintic-inquiry-list-v1";
export const inquiryItemLimit = 40;
// Sample Box 由 Inquiry Type 表达，不进入产品清单，避免被误解为一件商品。
export const inquiryAllowedIds: ReadonlySet<string> = new Set([...products.map((product) => product.id), ...series.map((group) => group.id)]);

export function sanitizeInquiryIds(input: unknown, allowed: ReadonlySet<string> = inquiryAllowedIds, limit = inquiryItemLimit): string[] {
  if (!Array.isArray(input)) return [];
  const seen = new Set<string>();
  const ids: string[] = [];
  for (const value of input) {
    if (typeof value !== "string" || !allowed.has(value) || seen.has(value)) continue;
    seen.add(value);
    ids.push(value);
    if (ids.length >= limit) break;
  }
  return ids;
}

// 本地数据可能来自旧版本或被手动改写，解析失败一律按空清单处理。
export function parseStoredInquiryIds(raw: string | null): string[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    const ids = parsed && typeof parsed === "object" && !Array.isArray(parsed) ? (parsed as { ids?: unknown }).ids : parsed;
    return sanitizeInquiryIds(ids);
  } catch {
    return [];
  }
}

export function serializeInquiryIds(ids: string[]): string {
  return JSON.stringify({ v: 1, ids: sanitizeInquiryIds(ids) });
}

export function toggleInquiryId(ids: string[], id: string): string[] {
  return ids.includes(id) ? ids.filter((entry) => entry !== id) : sanitizeInquiryIds([...ids, id]);
}
