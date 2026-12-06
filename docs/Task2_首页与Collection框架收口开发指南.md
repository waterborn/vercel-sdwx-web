# GLINTIC Studio 独立站 Task 2：首页与 Collection 框架收口开发指南（v2.2）

> **任务编号**：DEV-TASK-002  
> **文档版本**：v2.2 —— 已合并 `Task2.2_首页与Collection框架收口开发指南.md`。两版正文逐字一致（SHA-256 相同），无冲突或新增条目，合并后仅保留本文件。  
> **优先级**：P0 / P1  
> **适用阶段**：SKU 尚未最终确认，当前目录数据仅作为临时 Catalog Reference  
> **本任务目标**：先稳定前台信息架构、Collection 分类映射和询盘入口，不处理随机 SKU 的图片与内容优化。

---

## 1. 本任务范围

本轮只处理以下框架问题：

1. 前台隐藏内部产品编号和内部 SKU；
2. 固定五大 Collection 的后台分类映射；
3. 首页只保留一个轻量询盘入口；
4. 建立五个 Collection 共用的集合页模板；
5. 让临时 SKU 数据可以安全展示，不被误解为实时库存或正式产品承诺；
6. 保持现有 GLINTIC 视觉系统，不新增颜色和字体。

本轮不处理：

- 随机 SKU 的图片换新；
- 全部产品名称和规格重写；
- 库存、MOQ、交期和认证确认；
- 真实产品详情页内容；
- 新的 Hero 图片；
- 新的视觉系统。

---

## 2. 当前状态的可复核依据

以下判断基于当前公开页面和已确认的分类架构，不应扩展为未经确认的产品事实。

### 2.1 首页当前可见结构

页面：`https://glinticstudio.com/`

当前首页可见：

- Hero 区域含 `Order Studio Sample Box` 与 `Explore 5 Collections`；
- 五个 Collection 卡片；
- `Your brief, beautifully simple` 快速询盘区，字段包括 `Inquiry Type`、`Contact Name`、`Business Email`、`Target Products & Notes`；
- 后续仍存在 `Let’s shape your studio` / `Request a Quote` 完整询盘区，包含国家、邮编、产品选择、数量和定制选项。

因此本任务建议：首页保留轻量询盘，完整 RFQ 移至独立入口。

### 2.2 产品目录当前可见结构

页面：`https://glinticstudio.com/products`

当前页面可见：

- `Catalog references, not live inventory. Materials, specifications, MOQ and availability require confirmation.`
- 产品卡片会显示系列编号，例如 `G-01`；
- 产品卡片会显示内部字段，例如 `SKU: floor-exercise-mat`；
- 页面当前使用临时目录产品和部分待确认规格。

因此本任务建议：保留后台字段和询盘关联，但从客户可见区域隐藏 G 编号与内部 SKU。

### 2.3 分类依据

分类调整依据：用户提供的 `Shopify_Collections_Architecture.md`：

- G-10、G-16 调入 Yoga & Mat Essentials；
- G-04 调入 Pilates & Resistance Sculpt；
- G-03、G-08 聚合为 Fascia Recovery & Mobility；
- G-15 调入 Studio Retail & Operational Supplies。

执行时，以该架构文件的最终确认版本为准；如真实产品资料与该文件不一致，应标记为待人工核对，不要自行补全或推断。

---

## 3. P0-1：前台隐藏 G 编号和内部 SKU

### 3.1 隐藏范围

以下客户可见位置不展示 `G-01`、`G-02` 等内部系列编号，也不展示内部 SKU：

- 顶部导航 Mega Menu；
- 首页五大 Collection 卡片；
- `/products` 产品集合页；
- 产品卡片；
- 产品详情页模板；
- 询盘表单的产品选择项；
- Sample Box 清单；
- 面包屑、筛选器和公开页面文案。

### 3.2 前台显示方式

Collection 卡片示例：

```text
Yoga Essentials
Yoga Mats · Yoga Blocks · Straps · Mat Towels
```

产品卡片示例：

```text
Foldable Exercise Mat
Foldable · Material to be confirmed
```

不要显示：

```text
G-01
SKU: floor-exercise-mat
```

产品名称、材质和规格只能使用当前数据中已有且已标注的内容；未确认内容继续显示为待确认，不得为了隐藏编号而重新编造描述。

### 3.3 后台继续保留字段

G 编号和内部 SKU 继续用于后台管理、询盘关联、报价、样品清单和后续数据替换。

建议数据结构：

```ts
export type CatalogProduct = {
  productCode: string;       // internal only, e.g. G-01
  internalSku: string;       // internal only
  publicName: string;        // customer-facing name
  collection: CollectionId;
  image?: string;
  materialNote?: string;
  specificationNote?: string;
  catalogStatus: "reference" | "made-to-order" | "pending-review";
};
```

询盘提交时，客户看到产品名称，后台仍然可以保存：

```json
{
  "productName": "Foldable Exercise Mat",
  "productCode": "G-01",
  "internalSku": "floor-exercise-mat"
}
```

### 3.4 验收标准

- 页面源数据仍可保留 `productCode` 与 `internalSku`；
- 客户可见页面不出现 `G-01` 形式的编号；
- 客户可见页面不出现 `SKU: ...` 内部字段；
- 产品名称仍可被询盘系统准确关联。

---

## 4. P0-2：固定五大 Collection 后台映射

### 4.1 Collection 列表

前台名称保持简短：

```text
Yoga Essentials
Pilates Sculpt
Restorative
Fascia Recovery
Studio Retail
```

后台可使用更完整的描述，但不要把过长的名称放入主导航。

### 4.2 推荐后台映射

```ts
export const COLLECTIONS = {
  yogaEssentials: {
    title: "Yoga Essentials",
    productCodes: ["G-01", "G-02", "G-10", "G-16"],
  },
  pilatesSculpt: {
    title: "Pilates Sculpt",
    productCodes: ["G-04", "G-05", "G-06", "G-07", "G-09"],
  },
  restorative: {
    title: "Restorative",
    productCodes: ["G-11", "G-12", "G-13", "G-14"],
  },
  fasciaRecovery: {
    title: "Fascia Recovery",
    productCodes: ["G-03", "G-08"],
  },
  studioRetail: {
    title: "Studio Retail",
    productCodes: ["G-15", "G-17", "G-19", "G-20"],
  },
} as const;
```

### 4.3 本轮必须调整

- 将 G-16 从 `Studio Retail` 映射到 `Yoga Essentials`；
- 从 `Studio Retail` 移除 G-16；
- G-18 暂不加入前台 Collection；
- 不要为了追求编号连续而新增或虚构 G-18 产品。

G-18 是否启用，等待真实产品资料确认。

### 4.4 URL 保持不变

为避免已有链接失效，暂时沿用当前公开 URL 参数：

```text
/products?cat=yoga-essentials
/products?cat=pilates-sculpt
/products?cat=restorative
/products?cat=fascia-recovery
/products?cat=studio-retail
```

不要在本任务中改动 slug 或 URL 参数命名。

### 4.5 Collection 前台显示

首页 Collection 卡片和导航 Mega Menu 只显示：

```text
Collection name
Short product-family description
Explore Collection
```

不要显示：

```text
G-01 · G-02 · G-10 · G-16
```

后台分类映射不需要暴露给客户。

---

## 5. P0-3：首页只保留一个轻量询盘入口

### 5.1 首页保留

首页保留现有轻量询盘模块，建议字段固定为：

1. `Inquiry Type`；
2. `Contact Name`；
3. `Business Email`；
4. `Target Products & Notes`。

建议选项：

```text
Bulk Quote
Sample Box ($39)
OEM / Custom Project
```

文本域 Placeholder：

```text
e.g. Foldable Mat, 100 pcs, custom logo, shipping to California.
```

按钮：

```text
Send Inquiry →
```

### 5.2 首页移除或迁移

当前首页后续存在完整 `Request a Quote` 表单。将其从首页移除，迁移至以下任一独立入口：

```text
/contact
```

或：

```text
全局 Request a Quote 抽屉
```

如果当前系统已支持完整表单路由，优先迁移，不要删除后台字段和提交流程。

完整表单可以继续保留：

- Country；
- Zip / Postal Code；
- Target Products；
- Order Quantity；
- Customization Options；
- Project Details & Notes。

### 5.3 首页不再显示

- 数十个 SKU 的大下拉或复选框；
- 完整国家和邮编字段；
- 数量区间；
- 全部定制方式；
- 重复的第二个询盘标题和提交按钮。

### 5.4 验收标准

- 首页只有一个客户可见的询盘入口；
- 首页询盘可以在较短流程内完成；
- 完整 RFQ 仍可在 `/contact` 或询盘抽屉使用；
- 询盘通知和后台字段不因前台精简而丢失。

---

## 6. P1-1：建立五个 Collection 共用页面模板

五个 Collection 使用同一套可复用模板，先稳定结构，再逐步替换真实 SKU。

### 6.1 统一页面结构

```text
Collection Hero
↓
Collection Positioning
↓
Suitable Studios / Use Cases
↓
Product Grid
↓
Catalog Reference Notice
↓
Build Your Shortlist
↓
Request a Quote
```

### 6.2 集合页内容字段

```ts
export type CollectionPage = {
  id: CollectionId;
  title: string;
  description: string;
  useCases: string[];
  productCodes: string[]; // backend only
  publicProductNames: string[];
  statusNote: string;
};
```

### 6.3 Yoga Essentials 示例文案

```text
Yoga Essentials

The foundations of a considered practice.

A focused range of mats, blocks, straps and towels
for everyday studio movement.

For yoga studios, wellness spaces and private-label brands.
```

客户可见产品名称示例：

```text
Foldable Exercise Mat
High-Density Yoga Blocks
Yoga Straps
Microfiber Mat Towels
```

页面不显示 G 编号。

### 6.4 临时 SKU 展示规则

当前产品资料尚未最终确认时，每个产品或集合页继续保留：

```text
Catalog reference.
Specifications, MOQ and availability are confirmed by quote.
```

如产品无图片：

- 使用暖奶油白或中性材质占位区域；
- 保持卡片尺寸和比例一致；
- 不使用新的随机抓取图片填充；
- 不通过占位图暗示具体材料、颜色或性能。

---

## 7. P1-2：移动端检查

完成桌面端结构后，检查移动端：

- 导航 Mega Menu 是否能转换为清晰的折叠抽屉；
- Collection 卡片是否按 1 列或可读的 2 列布局显示；
- 首页是否因重复表单移除而明显缩短；
- 轻量询盘是否能在一至两屏内完成；
- 产品名称换行是否完整；
- 隐藏编号后卡片信息是否仍然清楚；
- CTA 是否保持足够的点击区域。

---

## 8. 视觉系统保持不变

本任务不新增颜色、字体或图像风格，继续使用现有 GLINTIC Design Tokens：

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

当前 Hero 和 Sample Box 图片本轮不需要重新生成。

---

## 9. 明确暂不修改的内容

1. 不重新编号 G 系列；
2. 不把 G 编号从后台数据删除；
3. 不重写所有临时 SKU 的产品名称；
4. 不验证或承诺库存、MOQ、交期和认证；
5. 不新增 G-18 产品；
6. 不制作真实 SKU 的 PDP 详情内容；
7. 不继续随机抓取更多商品图片；
8. 不将目录参考数据包装成实时库存；
9. 不修改现有 Hero 的主视觉方向；
10. 不改变现有颜色和字体系统。

---

## 10. 开发完成验收清单

### 前台展示

- [ ] 客户可见页面不出现 G-01、G-02 等内部编号；
- [ ] 客户可见页面不出现 `SKU: ...` 内部字段；
- [ ] 五个 Collection 只显示简短名称；
- [ ] Collection 卡片不显示不连续的内部编号；
- [ ] 产品名称和已有规格仍然正常显示。

### 后台数据

- [ ] `productCode` 保留；
- [ ] `internalSku` 保留；
- [ ] 询盘提交仍保存后台关联字段；
- [ ] G-16 已映射到 Yoga Essentials；
- [ ] G-16 已从 Studio Retail 移除；
- [ ] G-18 暂未启用。

### 首页

- [ ] 首页只保留一个轻量询盘入口；
- [ ] 完整 RFQ 已迁移至 `/contact` 或询盘抽屉；
- [ ] 首页不再出现重复的长产品选择表单；
- [ ] Sample Box、QA 和 Hero 模块保持原有结构。

### Collection 页面

- [ ] 五个 Collection URL 均可访问；
- [ ] 五个页面使用同一套模板；
- [ ] 产品缺图时版式不破坏；
- [ ] 临时产品显示 Catalog Reference 提示；
- [ ] CTA 可以进入询盘流程。

### 移动端

- [ ] 导航可用；
- [ ] Collection 卡片可读；
- [ ] 轻量询盘可完成；
- [ ] 产品网格和 CTA 不横向溢出。

---

## 11. 给开发人员的执行摘要

```text
本任务先稳定框架，不处理随机 SKU 的内容质量。

1. 前台隐藏所有 G-01 / G-02 等内部编号和内部 SKU；后台字段保留。
2. 按五大 Collection 固定后台映射：
   - Yoga Essentials: G-01, G-02, G-10, G-16
   - Pilates Sculpt: G-04, G-05, G-06, G-07, G-09
   - Restorative: G-11, G-12, G-13, G-14
   - Fascia Recovery: G-03, G-08
   - Studio Retail: G-15, G-17, G-19, G-20
3. G-16 从 Studio Retail 移入 Yoga Essentials；G-18 暂不启用。
4. 保持现有 Collection URL 不变。
5. 首页只保留四字段轻量询盘；完整 RFQ 移到 /contact 或询盘抽屉。
6. 五个 Collection 使用同一个可复用集合页模板。
7. 临时 SKU 继续标注 Catalog reference，不展示为实时库存。
8. 不新增颜色、字体、Hero 图片或随机 SKU 图片。
9. 完成移动端检查后，再进入 PDP 模板开发。
```

---

**本任务完成后，网站应先具备稳定的客户浏览骨架。真实 SKU 后续只需要逐步替换到既有 Collection 和模板中，不再反复修改导航与页面结构。**

---

## 附：文档合并记录

| 版本 | 日期 | 说明 |
| --- | --- | --- |
| v2.2 | 2026-12-06 | 合并 `Task2.2_首页与Collection框架收口开发指南.md`；两版正文 SHA-256 一致（A2C5CEE3946289CBCBD0459F24818022FC2ECD87D1F4680E7FF4FCCEDA54E4BE），无正文差异与冲突条目；合并后删除重复文件，本文件为唯一维护版本。 |
