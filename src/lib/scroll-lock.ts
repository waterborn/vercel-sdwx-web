// 全站抽屉/对话框共享的滚动锁：多个 <dialog> 叠加时只在最后一个关闭后恢复页面滚动。
let depth = 0;
let previous = "";

export function lockPageScroll() {
  if (typeof document === "undefined") return;
  if (depth === 0) {
    previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  }
  depth += 1;
}

export function unlockPageScroll() {
  if (typeof document === "undefined" || depth === 0) return;
  depth -= 1;
  if (depth === 0) document.body.style.overflow = previous;
}
