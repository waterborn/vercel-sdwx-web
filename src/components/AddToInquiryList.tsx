"use client";

import { useInquiryList } from "@/lib/inquiry-list-store";

// 产品卡按钮：点击只更新清单，不跳转页面；再次点击可移出，保持卡片高度不变。
export default function AddToInquiryList({ id, className = "btn btn-secondary mt-auto w-full" }: { id: string; className?: string }) {
  const { has, toggle, hydrated } = useInquiryList();
  const selected = hydrated && has(id);
  return <button
    type="button"
    aria-pressed={selected}
    aria-label={selected ? "Remove from Inquiry List" : "Add to Inquiry List"}
    onClick={() => toggle(id)}
    className={`${className} inquiry-toggle${selected ? " is-selected" : ""}`}
  >
    {selected ? "Added to Inquiry List" : "Add to Inquiry List"}
    <span aria-hidden="true" className="inquiry-toggle-mark">{selected ? "✓" : "+"}</span>
  </button>;
}
