"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { productById, seriesById } from "@/data/products";
import { asset } from "@/data/images";
import { useRfq } from "@/components/RfqProvider";
import { useInquiryList } from "@/lib/inquiry-list-store";
import { lockPageScroll, unlockPageScroll } from "@/lib/scroll-lock";

type Entry = { id: string; name: string; detail: string; image?: string };

// 清单只显示公开品名、公开规格与图片；G 编号和内部 SKU 不出现在抽屉里。
function resolveEntry(id: string): Entry | null {
  const product = Object.hasOwn(productById, id) ? productById[id] : undefined;
  if (product) return { id, name: product.name, detail: product.specs, image: product.image };
  const group = Object.hasOwn(seriesById, id) ? seriesById[id] : undefined;
  if (!group) return null;
  return { id, name: group.name, detail: group.skuIds.length ? "Product family · items confirmed by quote" : "Inquiry only · feasibility to confirm" };
}

export default function InquiryListDrawer() {
  const { ids, count, remove, clear, close, drawerOpen } = useInquiryList();
  const { open: openQuote } = useRfq();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (drawerOpen && !dialog.open) {
      triggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      dialog.showModal();
      lockPageScroll();
      requestAnimationFrame(() => closeRef.current?.focus());
    } else if (!drawerOpen && dialog.open) {
      dialog.close();
    }
  }, [drawerOpen]);

  function afterClose() {
    unlockPageScroll();
    if (triggerRef.current?.getClientRects().length) triggerRef.current.focus();
    triggerRef.current = null;
  }

  function requestQuote() {
    const selected = ids;
    close();
    openQuote({ targets: selected });
  }

  const entries = ids.map(resolveEntry).filter((entry): entry is Entry => entry !== null);

  return <dialog
    id="inquiry-list-drawer"
    ref={dialogRef}
    className="rfq-drawer inquiry-drawer"
    aria-labelledby="inquiry-list-title"
    aria-modal="true"
    onCancel={(event) => { event.preventDefault(); close(); }}
    onClose={afterClose}
    onClick={(event) => {
      if (event.target !== dialogRef.current) return;
      const bounds = dialogRef.current.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right) close();
    }}
  >
    <div className="flex items-center justify-between border-b border-glintic-line p-6 shrink-0 bg-glintic-cream">
      <div>
        <p className="overline text-glintic-muted mb-2">{count === 0 ? "Nothing selected yet" : `${count} selected ${count === 1 ? "item" : "items"}`}</p>
        <h2 id="inquiry-list-title" className="card-title">Your Inquiry List</h2>
      </div>
      <button ref={closeRef} type="button" className="icon-btn hover:bg-glintic-sage-light" aria-label="Close inquiry list" onClick={close}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg></button>
    </div>
    <div className="rfq-scroll">
      {count === 0 ? <div className="py-6">
        <p className="card-title">Your Inquiry List is empty.</p>
        <p className="text-sm text-glintic-muted mt-3">Browse the collections and add the products you would like to discuss. Send them together in one quote request when you are ready.</p>
        <Link href="/products" className="btn btn-secondary mt-6" onClick={close}>Explore Collections</Link>
      </div> : <>
        <p className="text-sm text-glintic-muted">The count shows how many different products you selected, not the number of pieces. Estimated quantity is confirmed once in the quote form.</p>
        <ul className="mt-5 space-y-3">
          {entries.map((entry) => <li key={entry.id} className="inquiry-item" data-inquiry-id={entry.id}>
            <div className="inquiry-thumb">{entry.image ? <img src={asset(entry.image).src} width={64} height={52} alt="" loading="lazy" decoding="async" /> : <span className="overline text-glintic-caption text-center">To be confirmed</span>}</div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium break-words">{entry.name}</p>
              <p className="text-xs text-glintic-muted mt-1">Catalog reference</p>
              <p className="text-xs text-glintic-muted mt-1 break-words">{entry.detail}</p>
            </div>
            <button type="button" className="inquiry-remove" aria-label={`Remove ${entry.name} from your inquiry list`} onClick={() => remove(entry.id)}>Remove</button>
          </li>)}
        </ul>
        <p className="text-xs text-glintic-muted mt-5">Specifications, MOQ, availability and freight are confirmed in a written quotation. This list is not an order.</p>
      </>}
    </div>
    <div className="inquiry-footer">
      <div className="flex items-center justify-between gap-3">
        <button type="button" id="inquiry-clear" className="inquiry-link" onClick={() => clear()} disabled={count === 0}>Clear all</button>
        <button type="button" className="inquiry-link" onClick={close}>Continue browsing</button>
      </div>
      <button type="button" id="inquiry-quote" className="btn btn-primary w-full mt-3" onClick={requestQuote}>{count > 0 ? "Request a Quote for Selected Items" : "Request a Quote"}</button>
    </div>
  </dialog>;
}
