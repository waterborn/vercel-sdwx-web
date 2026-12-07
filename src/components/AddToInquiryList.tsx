"use client";

import { useInquiryList } from "@/lib/inquiry-list-store";
import { inquiryListAria, inquiryListCopy } from "@/data/inquiry-list-copy";

// 产品卡按钮：点击只更新清单，不跳转页面；再次点击可移出，保持卡片高度不变。
export default function AddToInquiryList({ id, name, className = "btn btn-secondary mt-auto w-full" }: { id: string; name: string; className?: string }) {
  const { has, toggle, hydrated } = useInquiryList();
  const selected = hydrated && has(id);
  return <button
    type="button"
    aria-pressed={selected}
    aria-label={selected ? inquiryListAria.remove(name) : inquiryListAria.add(name)}
    onClick={() => toggle(id)}
    className={`${className} inquiry-toggle${selected ? " is-selected" : ""}`}
  >
    {selected ? inquiryListCopy.added : inquiryListCopy.add}
    <span aria-hidden="true" className="inquiry-toggle-mark">{selected ? "✓" : "+"}</span>
  </button>;
}
