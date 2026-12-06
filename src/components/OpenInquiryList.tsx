"use client";

import { useInquiryList } from "@/lib/inquiry-list-store";

// 文案里的 “Open your shortlist” 必须打开真实清单，而不是跳到静态锚点。
export default function OpenInquiryList({ className = "btn btn-primary", children = "Open your shortlist" }: { className?: string; children?: string }) {
  const { open, count } = useInquiryList();
  return <button type="button" className={className} onClick={open}>{children}{count > 0 ? ` (${count})` : ""}</button>;
}
