"use client";

import { useInquiryList } from "@/lib/inquiry-list-store";
import { inquiryListCopy } from "@/data/inquiry-list-copy";

// 文案里的 “Open Your Inquiry List” 必须打开真实清单，而不是跳到静态锚点。
export default function OpenInquiryList({ className = "btn btn-primary", children = inquiryListCopy.open }: { className?: string; children?: string }) {
  const { open, count } = useInquiryList();
  return <button type="button" className={className} onClick={open}>{children}{count > 0 ? ` (${count})` : ""}</button>;
}
