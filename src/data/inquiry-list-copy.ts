// Task 4：全站客户可见的“已选产品清单”只使用 Inquiry List 一种叫法。
// Header、产品卡、抽屉、集合页、首页表单与 aria-label 都从这里取文案，避免同一功能出现多个名称。
export const inquiryListCopy = {
  nav: "Your Inquiry List",
  add: "Add to Inquiry List",
  added: "Added to Inquiry List",
  remove: "Remove from Inquiry List",
  drawerTitle: "Your Inquiry List",
  selectedCount: (count: number) => `${count} selected item${count === 1 ? "" : "s"}`,
  countNote: "The count shows how many different products you selected, not the number of pieces.",
  emptyTitle: "Your Inquiry List is empty.",
  emptyDescription: "Browse the collections and add the products you would like to discuss. Send them together in one quote request when you are ready.",
  emptyQuickLead: "Your Inquiry List is empty —",
  emptyQuickBrowse: "browse the collections",
  emptyQuickTail: "to add products, or describe your needs below.",
  explore: "Explore Collections",
  clearAll: "Clear All",
  continueBrowsing: "Continue Browsing",
  requestQuote: "Request a Quote for Selected Items",
  generalQuote: "Request a General Quote",
  addedNotice: "Added to your inquiry list.",
  removedNotice: "Removed from your inquiry list.",
  clearedNotice: "Your inquiry list is clear.",
  duplicateNotice: "This product is already in your inquiry list.",
  fullNotice: "Your inquiry list is full. Submit it or remove an item to add more.",
  selectedProducts: "Selected Products",
  selectedProductsHint: "These products were added from your Inquiry List.",
  buildTitle: "Build Your Inquiry List",
  buildDescription: "Select the products you would like to discuss. Your selections stay together while you browse.",
  open: "Open Your Inquiry List",
  close: "Close Inquiry List",
};

export const inquiryListAria = {
  open: (count: number) => `Open Your Inquiry List, ${count} selected item${count === 1 ? "" : "s"}`,
  add: (productName: string) => `Add ${productName} to Inquiry List`,
  remove: (productName: string) => `Remove ${productName} from Inquiry List`,
  deleteItem: (productName: string) => `Remove ${productName} from your inquiry list`,
};
