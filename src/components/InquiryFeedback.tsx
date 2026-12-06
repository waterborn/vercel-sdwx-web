"use client";

import { useEffect, useState } from "react";
import { useInquiryList } from "@/lib/inquiry-list-store";

// 轻量反馈：不弹窗、不改变页面布局，只在小区域播报清单变化。
export default function InquiryFeedback() {
  const { notice } = useInquiryList();
  const [dismissedAt, setDismissedAt] = useState(0);
  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setDismissedAt(notice.at), 2600);
    return () => window.clearTimeout(timer);
  }, [notice]);
  if (!notice || notice.at === dismissedAt) return null;
  return <p role="status" aria-live="polite" className="inquiry-toast">{notice.message}</p>;
}
