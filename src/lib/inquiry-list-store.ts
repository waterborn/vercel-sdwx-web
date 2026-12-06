"use client";

import { useSyncExternalStore } from "react";
import { inquiryItemLimit, inquiryListStorageKey, parseStoredInquiryIds, serializeInquiryIds } from "@/lib/inquiry-list";

// 全站唯一清单状态：无登录、无数据库，浏览器 localStorage 即第一版持久层。
export type InquirySnapshot = {
  ids: string[];
  hydrated: boolean;
  drawerOpen: boolean;
  notice: { message: string; at: number } | null;
};
// 服务端与首次水合都返回这个常量，保证 SSR 与客户端首帧一致。
const emptySnapshot: InquirySnapshot = { ids: [], hydrated: false, drawerOpen: false, notice: null };
let snapshot: InquirySnapshot = emptySnapshot;
let storageBound = false;
const listeners = new Set<() => void>();

function publish(next: InquirySnapshot) {
  snapshot = next;
  for (const listener of listeners) listener();
}

function persist(ids: string[]) {
  try {
    window.localStorage.setItem(inquiryListStorageKey, serializeInquiryIds(ids));
  } catch {
    // 隐私模式或存储被禁用时仍允许本次浏览使用清单，只是不跨页面持久化。
  }
}

function bindStorage() {
  if (storageBound || typeof window === "undefined") return;
  storageBound = true;
  let stored: string | null = null;
  try {
    stored = window.localStorage.getItem(inquiryListStorageKey);
  } catch {
    stored = null;
  }
  snapshot = { ...snapshot, ids: parseStoredInquiryIds(stored), hydrated: true };
  for (const listener of listeners) listener();
  // 同一浏览器多标签页共享清单，避免旧页面覆盖新选择。
  window.addEventListener("storage", (event) => {
    if (event.key !== inquiryListStorageKey) return;
    publish({ ...snapshot, ids: parseStoredInquiryIds(event.newValue), hydrated: true });
  });
}

export function subscribeInquiryList(listener: () => void): () => void {
  listeners.add(listener);
  bindStorage();
  return () => {
    listeners.delete(listener);
  };
}

export function getInquirySnapshot(): InquirySnapshot {
  return snapshot;
}

export function getServerInquirySnapshot(): InquirySnapshot {
  return emptySnapshot;
}

function notify(message: string) {
  return { message, at: Date.now() };
}

function commit(ids: string[], message?: string) {
  persist(ids);
  publish({ ...snapshot, ids, hydrated: true, notice: message ? notify(message) : snapshot.notice });
}

export function addInquiryItem(id: string) {
  if (snapshot.ids.includes(id)) {
    publish({ ...snapshot, notice: notify("This product is already in your inquiry list.") });
    return;
  }
  if (snapshot.ids.length >= inquiryItemLimit) {
    publish({ ...snapshot, notice: notify("Your inquiry list is full. Submit it or remove an item to add more.") });
    return;
  }
  commit([...snapshot.ids, id], "Added to your inquiry list.");
}

export function removeInquiryItem(id: string) {
  if (!snapshot.ids.includes(id)) return;
  commit(snapshot.ids.filter((entry) => entry !== id), "Removed from your inquiry list.");
}

export function toggleInquiryItem(id: string) {
  if (snapshot.ids.includes(id)) removeInquiryItem(id);
  else addInquiryItem(id);
}

export function clearInquiryItems(silent = false) {
  if (!snapshot.ids.length) return;
  commit([], silent ? undefined : "Your inquiry list is clear.");
}

export function openInquiryDrawer() {
  publish({ ...snapshot, drawerOpen: true });
}

export function closeInquiryDrawer() {
  if (!snapshot.drawerOpen) return;
  publish({ ...snapshot, drawerOpen: false });
}

export function useInquiryList() {
  const state = useSyncExternalStore(subscribeInquiryList, getInquirySnapshot, getServerInquirySnapshot);
  const count = state.ids.length;
  return {
    ...state,
    count,
    has: (id: string) => state.hydrated && state.ids.includes(id),
    add: addInquiryItem,
    remove: removeInquiryItem,
    toggle: toggleInquiryItem,
    clear: clearInquiryItems,
    open: openInquiryDrawer,
    close: closeInquiryDrawer,
  };
}
