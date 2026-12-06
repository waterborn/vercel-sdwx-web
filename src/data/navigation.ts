import { collections, seriesById, type CollectionSlug } from "./products";

const orderedSeries: Readonly<Record<CollectionSlug, readonly string[]>> = {
  "yoga-essentials": ["G-01", "G-02", "G-10", "G-16"],
  "pilates-sculpt": ["G-05", "G-06", "G-07", "G-09", "G-04"],
  restorative: ["G-11", "G-12", "G-13", "G-14"],
  "fascia-recovery": ["G-03", "G-08"],
  "studio-retail": ["G-15", "G-17", "G-19", "G-20"],
};

export const megaColumns = collections.map((collection, index) => ({
  ...collection,
  number: `0${index + 1}`,
  href: `/products?cat=${collection.slug}`,
  items: orderedSeries[collection.slug].map((id) => {
    const item = seriesById[id];
    // URL 只使用公开 slug，内部 G 编号不进入客户可见链接。
    return { ...item, href: `/products?cat=${collection.slug}&series=${item.slug}` };
  }),
}));

export const mainNav = [
  { label: "Custom Branding", href: "/about#custom" },
  { label: "Sample Box ($39)", href: "/#sample-box" },
  { label: "About & QA", href: "/about" },
  { label: "Contact", href: "/#contact" },
] as const;
