// 前台仅包含目录信息；价格、来源与采集证据保留在 scripts/products.json。
// 集合同时承载前台文案与后台映射：G 编号、内部 SKU 只在后台与询盘关联中使用。
export const catalogReferenceNote = "Catalog reference. Specifications, MOQ and availability are confirmed by quote.";
export const collections = [
  {
    slug: "yoga-essentials",
    name: "Yoga Essentials",
    shortName: "Yoga",
    image: "/products/floor-exercise-mat.png",
    tagline: "The foundations of a considered practice.",
    families: "Yoga Mats · Yoga Blocks · Straps · Mat Towels",
    description: "A focused range of mats, blocks, straps and towels for everyday studio movement, from the first stretch to the closing sequence.",
    positioningNote: "Built around the pieces that anchor a daily practice — mats, blocks, straps and towels that studios use class after class.",
    useCases: ["Yoga studios", "Wellness spaces", "Private-label brands"],
    statusNote: catalogReferenceNote,
  },
  {
    slug: "pilates-sculpt",
    name: "Pilates Sculpt",
    shortName: "Pilates",
    image: "/products/ankle-wrist-weights.png",
    tagline: "Small movements. A world of possibility.",
    families: "Dumbbells · Resistance Bands · Circles · Stability Balls",
    description: "Small equipment for controlled, low-impact strength work — hand weights, bands, circles and stability tools for studio classes.",
    positioningNote: "A compact equipment layer for controlled sequences, small-group classes and one-to-one sessions.",
    useCases: ["Pilates studios", "Reformer rooms", "Small-group training"],
    statusNote: catalogReferenceNote,
  },
  {
    slug: "restorative",
    name: "Restorative",
    shortName: "Restorative",
    image: "/products/iyengar-yoga-bolster.png",
    tagline: "Make room for a softer kind of strength.",
    families: "Bolsters · Blankets · Eye Pillows · Meditation Cushions",
    description: "Supportive props that make a slower practice feel grounded, from bolsters and blankets to eye pillows and meditation cushions.",
    positioningNote: "For slower sessions and quiet rooms, where a considered prop helps the practice settle.",
    useCases: ["Restorative workshops", "Meditation rooms", "Retreat spaces"],
    statusNote: catalogReferenceNote,
  },
  {
    slug: "fascia-recovery",
    name: "Fascia Recovery",
    shortName: "Fascia",
    image: "/products/cork-massage-roller.png",
    tagline: "A thoughtful pause for recovery and release.",
    families: "Massage Balls · Foam Rollers",
    description: "Cork and EVA recovery tools for release, mobility and the quiet moments between classes.",
    positioningNote: "A compact recovery offering for members who stay after class, easy to introduce alongside existing equipment.",
    useCases: ["Recovery studios", "Therapy rooms", "Mobility coaching"],
    statusNote: catalogReferenceNote,
  },
  {
    slug: "studio-retail",
    name: "Studio Retail",
    shortName: "Retail",
    image: "/products/women-yoga-socks.jpg",
    tagline: "Thoughtful studio details, ready for the everyday.",
    families: "Grip Socks · Towels · Bottles · Studio Totes",
    description: "Grip socks, towels, bottles and studio details designed for the shelf, the changing room and everyday member use.",
    positioningNote: "Everyday pieces for the shelf and the changing room, with private-label options for your own mark.",
    useCases: ["Studio retail shelves", "Boutique partnerships", "Member gifting"],
    statusNote: catalogReferenceNote,
  },
] as const;
export type Collection = (typeof collections)[number];
export type CollectionSlug = (typeof collections)[number]["slug"];
// id 为内部 G 编号，只用于后台与询盘关联；slug 为公开 URL 参数，客户可见链接只用 slug。
export type Series = { id: string; slug: string; name: string; collection: CollectionSlug; skuIds: string[]; note?: string; };
export const series: Series[] = [
  { id: "G-01", slug: "yoga-mat-series", name: "Yoga Mat Series", collection: "yoga-essentials", skuIds: ["floor-exercise-mat"], note: "Foldable exercise mat candidate. Yoga mat specifications and material options require confirmation." },
  { id: "G-02", slug: "yoga-blocks", name: "High-Density Yoga Blocks", collection: "yoga-essentials", skuIds: ["eva-yoga-blocks"], note: "EVA catalog option shown. Cork options require a separate sample and quotation." },
  { id: "G-03", slug: "massage-balls", name: "Fascia & Lacrosse Massage Balls", collection: "fascia-recovery", skuIds: ["portable-massage-ball", "portable-silicone-massage-ball", "cork-fascia-ball", "oak-forest-cork-ball", "silicone-peanut-ball", "electric-peanut-ball"] },
  { id: "G-04", slug: "hand-dumbbells", name: "Soft Neoprene Hand Dumbbells", collection: "pilates-sculpt", skuIds: ["silicone-dumbbell", "mini-dumbbells"], note: "Catalog candidates are silicone dumbbells, not verified neoprene products. Confirm the required material in your inquiry." },
  { id: "G-05", slug: "resistance-bands", name: "Resistance & Booty Bands", collection: "pilates-sculpt", skuIds: ["silicone-resistance-band", "multi-loop-band", "latex-resistance-bands-set", "tpe-resistance-band", "hip-lifting-band", "shoulder-resistance-band", "latex-yoga-ropes"] },
  { id: "G-06", slug: "pilates-magic-circle", name: "Pilates Magic Circle", collection: "pilates-sculpt", skuIds: [] },
  { id: "G-07", slug: "stability-balls", name: "Pilates Mini Stability Balls", collection: "pilates-sculpt", skuIds: ["pvc-yoga-ball"] },
  { id: "G-08", slug: "foam-rollers", name: "High-Density Foam Rollers", collection: "fascia-recovery", skuIds: ["eva-foam-roller-53", "eva-foam-roller-camo", "qiyun-cork-roller", "cork-massage-roller"], note: "EVA foam and cork catalog variants are listed separately; cork is not foam." },
  { id: "G-09", slug: "ankle-wrist-weights", name: "Adjustable Ankle & Wrist Weights", collection: "pilates-sculpt", skuIds: ["ankle-wrist-weights", "magnetic-wristband"], note: "Adjustment mechanisms and weight options are confirmed per SKU." },
  { id: "G-10", slug: "yoga-straps", name: "Yoga Straps & Stretching Belts", collection: "yoga-essentials", skuIds: ["iyengar-yoga-strap", "leg-stretching-strap"], note: "The catalog strap is described with a copper buckle. Other buckle materials require confirmation." },
  { id: "G-11", slug: "yoga-bolsters", name: "Yoga Bolsters", collection: "restorative", skuIds: ["iyengar-yoga-bolster"] },
  { id: "G-12", slug: "meditation-blankets", name: "Studio Meditation Blankets", collection: "restorative", skuIds: [] },
  { id: "G-13", slug: "eye-pillows", name: "Eye Pillows", collection: "restorative", skuIds: [] },
  { id: "G-14", slug: "meditation-cushions", name: "Ergonomic Meditation Cushions", collection: "restorative", skuIds: ["zafu-meditation-cushion", "crescent-meditation-pillow", "round-cotton-cushion"], note: "Zafu and cushion candidates shown. A separate Zabuton mat is not pictured." },
  { id: "G-15", slug: "grip-socks", name: "Studio Non-Slip Grip Socks", collection: "studio-retail", skuIds: ["calf-strap-pilates-socks", "summer-yoga-socks", "pilates-yoga-socks", "five-toe-socks", "ballet-boat-socks", "toe-cross-back-socks", "silicone-grip-socks", "women-yoga-socks", "five-toe-pilates-socks", "mid-calf-five-toe-socks", "short-five-toe-socks"] },
  { id: "G-16", slug: "mat-towels", name: "Microfiber Sweat Towels & Mat Towels", collection: "yoga-essentials", skuIds: ["yoga-towel-ultrafine", "microfiber-mat-towel", "bamboo-yoga-towel", "pilates-mat-cover-polka", "pilates-mat-cover-honeycomb"], note: "Bamboo-fiber, microfiber and mat-cover variants are not the same material." },
  { id: "G-17", slug: "equipment-cleaning-cloths", name: "Anti-Bacterial Equipment Cleaning Cloths", collection: "studio-retail", skuIds: [], note: "Requested antibacterial performance requires product-specific test evidence." },
  { id: "G-19", slug: "water-bottles", name: "Stainless Steel Insulated Water Bottles", collection: "studio-retail", skuIds: [] },
  { id: "G-20", slug: "studio-tote-bags", name: "Canvas Studio Tote Bags & Mat Carry Straps", collection: "studio-retail", skuIds: ["mat-carrier-strap"], note: "A cotton mat carrier strap is pictured. Tote bags and 2-in-1 functionality require confirmation." },
];
// 后台字段：id/internalSku/productCode/seriesId；前台只读 name/publicName/specs/image。
export type Product = {
  id: string;
  internalSku: string;
  productCode?: string;
  name: string;
  publicName: string;
  image?: string;
  specs: string;
  seriesId?: string;
  collection: CollectionSlug | "more";
  category: string;
};
// 品名和规格仅作为现有目录参考，不构成已核验的性能或库存承诺。
const catalog: [string, string, string, string][] = [
  ["eva-foam-roller-53", "EVA Foam Roller", "jpg", "EVA · 53 cm"],
  ["eva-foam-roller-camo", "Camo EVA Foam Roller", "jpg", "EVA · Camo finish"],
  ["qiyun-cork-roller", "Natural Cork Yoga Roller", "jpg", "Cork · 10 × 40 cm"],
  ["cork-massage-roller", "Coarse-Grain Cork Massage Roller", "png", "Cork · Coarse-grain finish"],
  ["portable-massage-ball", "Portable Massage Ball", "png", "Portable fascia-release format"],
  ["portable-silicone-massage-ball", "Silicone Massage Ball", "png", "Silicone · Portable format"],
  ["cork-fascia-ball", "Cork Fascia Ball", "jpg", "Cork · 60 mm"],
  ["oak-forest-cork-ball", "Natural Cork Massage Ball", "jpg", "Cork · Round format"],
  ["silicone-peanut-ball", "Silicone Peanut Massage Ball", "png", "Silicone · 50 / 63 / 80 mm options"],
  ["electric-peanut-ball", "Vibrating Peanut Massage Ball", "jpg", "Electric · Peanut format"],
  ["knee-compression-sleeve", "Knee Compression Sleeve", "png", "Knee support · Size to be confirmed"],
  ["waist-support-corset", "Mesh Waist Support Corset", "jpg", "Mesh · Waist support"],
  ["pull-up-grips", "Pull-Up Grips", "png", "Cowhide · 3.5 mm"],
  ["leg-stretching-strap", "Leg Stretching Strap", "png", "Foot-cradle format"],
  ["fitness-gloves-women", "Half-Finger Fitness Gloves", "jpg", "Half-finger format"],
  ["silicone-fitness-gloves", "Silicone Fitness Gloves", "png", "Silicone · Half-finger format"],
  ["silicone-resistance-band", "Silicone Resistance Band", "png", "Silicone · 2 m"],
  ["iyengar-yoga-strap", "Iyengar Yoga Strap", "png", "Cotton · Copper buckle"],
  ["mat-carrier-strap", "Cotton Mat Carrier Strap", "png", "Cotton · Adjustable carrier"],
  ["yoga-towel-ultrafine", "Ultra-Fine Yoga Towel", "png", "Mat-cover towel · 40 × 80 cm"],
  ["microfiber-mat-towel", "Microfiber Mat Towel", "png", "Microfiber · 360 gsm"],
  ["bamboo-yoga-towel", "Bamboo-Fiber Yoga Towel", "jpg", "Bamboo-fiber catalog option"],
  ["eva-yoga-blocks", "High-Density EVA Yoga Blocks", "jpg", "EVA · 23 × 15 × 7.6 cm"],
  ["floor-exercise-mat", "Foldable Exercise Mat", "png", "Foldable · Material to be confirmed"],
  ["cork-balance-board-set", "Cork Balance Board Set", "jpg", "Cork · Board and column set"],
  ["cork-half-ball", "Cork Half-Ball Balance Trainer", "png", "Cork · 25 / 30 cm options"],
  ["pvc-yoga-ball", "Mini Stability Ball", "png", "PVC · 25 cm"],
  ["zafu-meditation-cushion", "Round Zafu Meditation Cushion", "png", "Round · Embroidered cover"],
  ["crescent-meditation-pillow", "Crescent Meditation Pillow", "png", "Cotton · Crescent format"],
  ["round-cotton-cushion", "Round Yoga Cushion", "png", "Cotton · Round format"],
  ["iyengar-yoga-bolster", "Iyengar Yoga Bolster", "png", "Cylindrical format"],
  ["pilates-mat-cover-polka", "Polka-Dot Pilates Mat Cover", "png", "Microfiber · Polka-dot finish"],
  ["pilates-mat-cover-honeycomb", "Honeycomb Pilates Mat Cover", "png", "Microfiber · Honeycomb finish"],
  ["women-tennis-skort", "Two-in-One Tennis Skort", "png", "Skort · Two-in-one format"],
  ["yoga-2piece-set", "Gym & Yoga Two-Piece Set", "jpg", "Two-piece apparel set"],
  ["ballet-shoes", "Soft Ballet Shoes", "jpg", "Studio footwear"],
  ["calf-strap-pilates-socks", "Calf-Strap Pilates Socks", "jpg", "Cotton · Calf-strap format"],
  ["summer-yoga-socks", "Lightweight Yoga Socks", "jpg", "Lightweight knit format"],
  ["soccer-grip-socks", "Soccer Grip Socks", "jpg", "Sports sock format"],
  ["pilates-yoga-socks", "Pilates Grip Socks", "jpg", "Studio grip-sock format"],
  ["bamboo-sports-socks", "Bamboo-Fiber Sports Socks", "jpg", "Bamboo-fiber catalog option"],
  ["five-toe-socks", "Yoga Five-Toe Socks", "jpg", "Five-toe format"],
  ["thin-performance-socks", "Thin Performance Socks", "jpg", "Thin sports-knit format"],
  ["ballet-boat-socks", "Boat Ballet Yoga Socks", "png", "Cotton · Low-cut format"],
  ["toe-cross-back-socks", "Cross-Back Yoga Socks", "jpg", "Short · Cross-back format"],
  ["silicone-grip-socks", "Silicone-Grip Yoga Socks", "jpg", "Silicone grip · Studio format"],
  ["women-yoga-socks", "Studio Yoga Socks", "jpg", "Studio grip-sock format"],
  ["five-toe-pilates-socks", "Five-Toe Pilates Socks", "png", "Five-toe · Studio format"],
  ["mid-calf-five-toe-socks", "Mid-Calf Five-Toe Socks", "jpg", "Five-toe · Mid-calf format"],
  ["short-five-toe-socks", "Short Five-Toe Socks", "jpg", "Five-toe · Short format"],
  ["silicone-dumbbell", "Silicone Hand Dumbbells", "png", "Silicone-coated iron · 1–2.5 kg options"],
  ["mini-dumbbells", "Adjustable Mini Dumbbells", "png", "Silicone · Three-piece format"],
  ["hand-grip-dumbbell", "Dumbbell-Shaped Hand Grip", "png", "Silicone · Hand-grip format"],
  ["pilates-bar-set", "Portable Pilates Bar Set", "jpg", "TPE · Portable set"],
  ["magnetic-wristband", "Magnetic Weighted Wristband", "png", "Silicone-coated iron · 0.5–2 kg options"],
  ["ankle-wrist-weights", "Ankle & Wrist Weights", "png", "Silicone-coated iron · Adjustable format"],
  ["eva-knee-pad", "Circular Yoga Knee Pad", "jpg", "EVA · Circular format"],
  ["push-up-board-14in1", "Fourteen-in-One Push-Up Board", "jpg", "Foldable board format"],
  ["push-up-board-color", "Color-Coded Push-Up Board", "jpg", "Foldable · Color-coded format"],
  ["balance-board-round", "Round Balance Board", "jpg", "Round · Rotation format"],
  ["shoulder-resistance-band", "Shoulder Resistance Band", "jpg", "Adjustable shoulder-training format"],
  ["multi-loop-band", "Multi-Loop Resistance Band", "jpg", "Silicone · Multi-loop format"],
  ["latex-resistance-bands-set", "Latex Resistance Band Set", "jpg", "Latex · Set format"],
  ["tpe-resistance-band", "TPE Resistance Band", "jpg", "TPE · Five-color catalog options"],
  ["latex-yoga-ropes", "Latex Yoga Ropes", "jpg", "Latex · 150 cm"],
  ["hip-lifting-band", "Knitted Booty Band", "jpg", "Knitted band format"],
];
export const products: Product[] = catalog.map(([id, name, extension, specs]) => {
  const group = series.find((entry) => entry.skuIds.includes(id));
  return { id, internalSku: id, productCode: group?.id, name, publicName: name, image: `/products/${id}.${extension}`, specs, seriesId: group?.id, collection: group?.collection ?? "more", category: collections.find((entry) => entry.slug === group?.collection)?.name ?? "More From GLINTIC" };
});
export const madeToOrder = series.filter((entry) => entry.skuIds.length === 0);
export const productById = Object.fromEntries(products.map((product) => [product.id, product]));
export const seriesById = Object.fromEntries(series.map((entry) => [entry.id, entry]));
export const seriesBySlug = Object.fromEntries(series.map((entry) => [entry.slug, entry]));
