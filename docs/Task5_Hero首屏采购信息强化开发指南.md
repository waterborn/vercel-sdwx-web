# GLINTIC Studio 独立站 Task 5：Hero 首屏采购信息强化开发指南

> **任务编号**：DEV-TASK-005  
> **优先级**：P1  
> **适用区域**：首页 Hero / 首屏主视觉区域  
> **任务目标**：保留 GLINTIC 的诗意品牌氛围，同时在首屏 3 秒内清晰传达产品、定制能力、MOQ、DDP 报价方式和目标客户。

---

## 1. 调整背景

当前 Hero 首屏的氛围表达是正确的，但采购信息相对弱。现有主标题强调品牌情绪，客户需要继续阅读才能判断：

- GLINTIC 提供什么产品；
- 是否支持 Private Label；
- 是否适合品牌采购；
- MOQ 是否灵活；
- DDP 如何报价；
- 服务哪些类型的客户。

本次调整不改变整体视觉方向，仅重新调整 Hero 文案层级：

```text
保留诗意品牌句作为情绪引导
↓
使用更直接的采购型 H1
↓
用副标题补充 Private Label、MOQ、DDP 和目标客户
↓
保留 Sample Box 与 Collections 两个 CTA
```

---

## 2. Hero 最终文案层级

### 2.1 Overline

```text
B2B STUDIO SUPPLY SOLUTIONS
```

样式要求：

- 使用 Plus Jakarta Sans；
- 字重 500；
- 小字号、大字间距；
- 可以使用鼠尾草绿浅色胶囊或低干扰文字样式；
- 保持现有 GLINTIC 静奢视觉，不使用过强的营销色块。

### 2.2 诗意品牌辅助句

```text
Crafted for Sacred Movement.
```

使用方式：

- 从 H1 中移出；
- 放在 H1 上方，作为品牌情绪引导句；
- 使用 Cormorant Garamond；
- 可以使用轻微斜体；
- 视觉权重低于 H1；
- 不要让它替代采购信息，也不要与 H1 争夺第一阅读焦点。

推荐顺序：

```text
B2B STUDIO SUPPLY SOLUTIONS
Crafted for Sacred Movement.
Studio-grade yoga and Pilates essentials,
made for your brand.
```

### 2.3 主标题 H1

使用以下最终文案：

```text
Studio-grade yoga and Pilates essentials,
made for your brand.
```

桌面端建议保持两行视觉结构：

```text
Studio-grade yoga and Pilates essentials,
made for your brand.
```

移动端允许自然换行，不要为了保持桌面端两行而强行缩小字号。

H1 要求：

- 使用 Plus Jakarta Sans；
- 字重 500；
- 主文字颜色使用 `#1A1A1A`；
- 作为 Hero 区域最大的文字；
- 重点突出 `made for your brand.` 的品牌定制含义；
- 不使用全大写；
- 不将 H1 改写为更抽象的品牌口号。

### 2.4 副标题

使用以下最终文案：

```text
Private label, flexible MOQ and destination-based DDP quotation for studios, retailers and wellness brands.
```

建议桌面端分为两行显示：

```text
Private label, flexible MOQ and destination-based DDP quotation
for studios, retailers and wellness brands.
```

副标题需要清晰传达：

- `Private label`：支持品牌定制；
- `flexible MOQ`：MOQ 根据项目灵活评估；
- `destination-based DDP quotation`：DDP 按目的地报价；
- `studios`：服务工作室；
- `retailers`：服务零售商；
- `wellness brands`：服务康养与生活方式品牌。

副标题要求：

- 使用 Plus Jakarta Sans；
- 字重 400；
- 使用辅助文字颜色；
- 行高充足；
- 移动端自然换行；
- 不把整句设置为大写或粗体。

### 2.5 条件说明

由于 MOQ、采样周期和运费需要按产品与目的地确认，副标题下方保留小号说明：

```text
MOQ, sampling lead time and freight are confirmed per product, customization brief and destination.
```

该说明用于避免客户将 `flexible MOQ` 理解为所有产品都有统一 MOQ，也避免将 DDP 理解为所有目的地自动适用。

样式要求：

- 小字号；
- 使用低对比度辅助色；
- 与 H1 和副标题保持足够间距；
- 不抢夺 CTA 的视觉焦点。

---

## 3. Hero 最终结构示意

```text
[ B2B STUDIO SUPPLY SOLUTIONS ]

Crafted for Sacred Movement.

Studio-grade yoga and Pilates essentials,
made for your brand.

Private label, flexible MOQ and destination-based DDP quotation
for studios, retailers and wellness brands.

MOQ, sampling lead time and freight are confirmed per product,
customization brief and destination.

[ Order Studio Sample Box ]    [ Explore 5 Collections ]
```

推荐视觉阅读顺序：

```text
品牌定位
→ 品牌氛围
→ 具体产品与品牌定制价值
→ 采购与物流条件
→ 转化入口
```

---

## 4. CTA 要求

保留现有两个 CTA，不新增第三个主要按钮。

### 4.1 主 CTA

```text
Order Studio Sample Box
```

作用：

- 承接低门槛样品意向；
- 适合首次接触 GLINTIC 的采购者；
- 跳转至当前 Sample Box / Inquiry List 询盘流程；
- 不直接承诺在线支付、库存或固定交付条款。

### 4.2 次 CTA

```text
Explore 5 Collections
```

作用：

- 引导客户浏览五大产品集合；
- 进入产品目录和 Inquiry List 多产品选择流程；
- 保持当前五大 Collection 架构不变。

### 4.3 CTA 视觉

主按钮：

- 背景：`#1A1A1A`；
- 文字：`#FAF8F5`；
- Hover：可以使用 `#7A8B7B`；
- 保持静奢、克制，不使用渐变或强烈发光效果。

次按钮：

- 透明或暖奶油白背景；
- 边框：`#1A1A1A`；
- Hover：使用 `#F4F1EA`；
- 保持与主按钮的尺寸和高度协调。

---

## 5. Hero 图片和布局要求

### 5.1 图片暂不更换

本次任务只调整文案层级，不重新生成 Hero 图片。

继续使用现有 Hero 场景图和整体氛围：

- 柔和暖光；
- 安静的瑜伽 / Wellness 场景；
- 暖奶油色和木质空间；
- 适合左侧或文字留白区域叠加文案。

### 5.2 文字可读性

如果当前图片背景在文字区域过亮或过杂，可以使用非常轻的文字保护处理：

- 轻微暖奶油色渐变遮罩；
- 非纯色大面积覆盖；
- 不使用明显黑色蒙版；
- 不破坏原有晨光和空间呼吸感。

### 5.3 桌面端

建议结构：

- 左侧或留白区域放置完整 Hero 文案；
- 右侧保留场景人物和空间主体；
- H1、正文和 CTA 不遮挡关键产品或人物；
- 文案最大宽度控制在易读范围内；
- 不让副标题横跨整个页面。

### 5.4 移动端

移动端需要检查：

- H1 是否自然换行；
- 副标题是否超过屏幕宽度；
- CTA 是否堆叠或等宽显示；
- 条件说明是否清晰但不过度占屏；
- 文案是否遮挡人物或产品主体；
- 首屏第一屏内是否仍能看到主要 CTA。

---

## 6. 不应修改的内容

本次 Hero 文案调整不改变以下内容：

- 五大 Collection 名称；
- Inquiry List 多产品合并询盘功能；
- G 编号后台保留、前台隐藏规则；
- Product Catalog 的临时 SKU 状态；
- Sample Box 价格和谨慎说明；
- 现有颜色 Token；
- 现有字体系统；
- Hero 图片的整体视觉方向；
- 产品数据和产品图片。

继续使用现有视觉 Token：

```css
:root {
  --glintic-bg: #FAF8F5;
  --glintic-surface: #FFFFFF;
  --glintic-linen: #F4F1EA;
  --glintic-charcoal: #1A1A1A;
  --glintic-muted: #6F736F;
  --glintic-sage: #7A8B7B;
  --glintic-sage-light: #EAF0EA;
  --glintic-border: #EAE7E1;
}
```

字体继续使用：

```text
Cormorant Garamond
Plus Jakarta Sans
```

---

## 7. 文案使用边界

### 7.1 可以使用

```text
Studio-grade yoga and Pilates essentials
Private label
Flexible MOQ
Destination-based DDP quotation
For studios, retailers and wellness brands
```

### 7.2 暂不新增或强化

除非已有独立证据和商务确认，不要在 Hero 中新增以下承诺：

```text
Guaranteed low MOQ
Worldwide DDP
7-day guaranteed delivery
Certified materials
In-stock products
Guaranteed refund
```

当前网站仍应保持按产品、定制要求和目的地确认规格、MOQ、交期和运费的谨慎表达。

---

## 8. 开发验收清单

### 文案层级

- [ ] Overline 使用 `B2B STUDIO SUPPLY SOLUTIONS`；
- [ ] `Crafted for Sacred Movement.` 作为辅助诗意句保留；
- [ ] H1 使用 `Studio-grade yoga and Pilates essentials, made for your brand.`；
- [ ] 副标题使用 Private Label、flexible MOQ、destination-based DDP quotation 和目标客户表达；
- [ ] 保留 MOQ、sampling lead time 和 freight 的确认说明；
- [ ] H1 的视觉权重高于诗意辅助句；
- [ ] 采购信息在 Hero 首屏内可直接阅读。

### CTA

- [ ] 主 CTA 为 `Order Studio Sample Box`；
- [ ] 次 CTA 为 `Explore 5 Collections`；
- [ ] 两个 CTA 均可正常点击；
- [ ] 不新增在线购买或支付入口。

### 视觉

- [ ] 保留现有 Hero 图片；
- [ ] 不改变现有色彩 Token；
- [ ] 不改变现有字体系统；
- [ ] 文案不遮挡人物和主要视觉主体；
- [ ] 移动端无横向溢出；
- [ ] CTA 在移动端仍清晰可见。

### 商务表达

- [ ] 没有将 flexible MOQ 写成统一固定 MOQ 承诺；
- [ ] 没有将 DDP 写成所有目的地自动适用；
- [ ] 没有新增未经确认的认证、库存、交期或退款承诺。

---

## 9. 给开发人员的执行摘要

```text
Task 5：强化 Hero 首屏采购信息，但保留 GLINTIC 的诗意品牌氛围。

1. 保留 Overline：B2B STUDIO SUPPLY SOLUTIONS。
2. 将 “Crafted for Sacred Movement.” 从 H1 中移出，作为 Cormorant Garamond 诗意辅助句。
3. H1 改为：
   Studio-grade yoga and Pilates essentials,
   made for your brand.
4. 副标题改为：
   Private label, flexible MOQ and destination-based DDP quotation
   for studios, retailers and wellness brands.
5. 副标题下方保留：
   MOQ, sampling lead time and freight are confirmed per product,
   customization brief and destination.
6. 保留两个 CTA：
   - Order Studio Sample Box
   - Explore 5 Collections
7. 不更换 Hero 图片，不改变颜色、字体和整体静奢视觉。
8. 移动端检查自然换行、CTA 可见性和文案不溢出。
9. 不新增未经确认的库存、认证、交期、退款或全球 DDP 承诺。
```

---

## 10. 完成标准

调整完成后，客户在首屏应同时获得两种信息：

### 品牌感

```text
Crafted for Sacred Movement.
```

### 采购信息

```text
Studio-grade yoga and Pilates essentials,
made for your brand.

Private label, flexible MOQ and destination-based DDP quotation
for studios, retailers and wellness brands.
```

最终效果应从“有氛围的瑜伽品牌首页”升级为：

```text
有品牌调性的 B2B 采购首页
```
