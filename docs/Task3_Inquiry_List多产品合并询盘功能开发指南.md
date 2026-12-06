# GLINTIC Studio 独立站 Task 3：Inquiry List 多产品合并询盘功能开发指南

> **任务编号**：DEV-TASK-003  
> **优先级**：P0  
> **功能名称**：Inquiry List / Product Shortlist  
> **适用阶段**：SKU 尚未最终确认，当前产品数据仅作为 Catalog Reference  
> **核心目标**：客户可以在网站中选择多个感兴趣的产品，统一加入一份 Inquiry List，最后一次性提交整组产品询盘。

---

## 1. 功能目标

当前网站是 B2B 产品展示与询盘网站，不是在线零售结算商城。因此，本功能不采用传统购物车逻辑，而采用：

```text
浏览产品
→ 加入 Inquiry List
→ 继续浏览其他产品
→ 查看已选产品
→ 一次性提交 Quote Request
```

客户不需要一个产品提交一次询盘，也不需要在每个产品页面重复填写联系方式。

### 1.1 功能名称

建议前台使用以下名称：

- 产品按钮：`Add to Inquiry List`
- 导航入口：`Your Shortlist (0)`
- 清单标题：`Your Inquiry List`
- 提交按钮：`Request a Quote`
- 提交区域标题：`Request a Quote for Selected Items`

不要使用：

- `Add to Cart`
- `Checkout`
- `Buy Now`
- `Proceed to Payment`

本网站当前不实现在线购物车、价格结算或在线支付。

---

## 2. 当前网站接入依据

当前公开产品目录页面：

```text
https://glinticstudio.com/products
```

产品卡片当前使用单产品询盘入口：

```text
Inquire This Item ↗
```

该入口指向：

```text
https://glinticstudio.com/#contact
```

本任务需要将产品卡片的单产品跳转逻辑改为“加入 Inquiry List”，但保留统一询盘提交流程。

当前网站已经有 `Build your shortlist` / `Open your shortlist` 相关文字入口。开发时应将这些入口连接到真实的 Inquiry List 状态，而不是只作为静态文案。

> 注：以上为本功能开发时的接入位置。具体组件名称、文件路径和数据接口以当前代码实现为准。

---

## 3. 客户使用流程

### 3.1 标准流程

```text
1. 客户打开 Products 或某个 Collection 页面
2. 点击某个产品的 Add to Inquiry List
3. 产品加入清单，顶部数量更新
4. 客户继续浏览其他产品或 Collection
5. 客户打开 Your Shortlist
6. 查看、删除或清空已选产品
7. 点击 Request a Quote
8. 统一填写联系方式和项目说明
9. 一次性提交全部已选产品
```

### 3.2 示例

客户可以一次选择：

```text
Foldable Exercise Mat
High-Density Yoga Blocks
Yoga Straps
Pilates Grip Socks
Foam Roller
```

然后在一份询盘中填写：

```text
Please quote these selected products for a new Pilates studio.
Estimated quantity: 100 pcs per item.
Custom logo required.
Shipping to California.
```

---

## 4. 产品卡片交互

### 4.1 默认状态

```text
Add to Inquiry List
```

点击后执行：

1. 将当前产品加入 Inquiry List；
2. 不跳转页面；
3. 顶部 `Your Shortlist (0)` 更新为 `Your Shortlist (1)`；
4. 按钮变为已加入状态；
5. 显示轻量反馈提示。

轻量反馈文案：

```text
Added to your inquiry list.
```

### 4.2 已加入状态

```text
Added to Inquiry List
```

建议使用低干扰的已选状态，例如：

- 鼠尾草绿文字或边框；
- 非强烈弹窗；
- 不改变页面布局高度；
- 支持再次点击取消选择，或通过清单抽屉删除。

如果支持点击取消，按钮文案可以使用：

```text
Remove from Inquiry List
```

### 4.3 重复点击规则

同一产品重复点击不得重复加入。

系统应通过稳定的产品唯一标识去重，例如：

```ts
productId
```

或后台内部 SKU。内部 SKU 可以用于系统去重，但不能显示给客户。

---

## 5. 顶部 Shortlist 入口

### 5.1 桌面端

在顶部导航右侧增加：

```text
Your Shortlist (0)
```

建议放置在 `Request a Quote` 附近，但不要与主要品牌 CTA 混淆。

状态示例：

```text
Your Shortlist (0)
Your Shortlist (3)
Your Shortlist (12)
```

### 5.2 移动端

移动端建议将入口放在：

- 菜单顶部；或
- 菜单底部固定区域；或
- 页面底部不遮挡内容的轻量浮动入口。

按钮必须保持足够的点击区域，避免仅显示一个过小数字。

### 5.3 数量显示规则

数量表示已选择的不同产品数量，不表示产品件数。

例如：

```text
选择 3 个不同产品
Your Shortlist (3)
```

不要将数量解释为：

```text
3 pcs
```

因为当前网站不是订单购物车，也没有确认每个产品的购买数量。

---

## 6. Inquiry List 侧边抽屉或独立清单

第一版优先采用右侧抽屉，避免客户离开当前浏览页面。

### 6.1 抽屉结构

```text
Your Inquiry List
3 selected items

[Product item 1]
Foldable Exercise Mat
Catalog reference
Remove

[Product item 2]
High-Density Yoga Blocks
Catalog reference
Remove

[Product item 3]
Yoga Straps
Catalog reference
Remove

Clear all
Continue browsing
Request a Quote
```

### 6.2 每个产品显示内容

客户可见：

- 产品公开名称；
- 已有的公开材质或规格备注；
- 产品图片（有图时显示）；
- 删除操作。

客户不可见：

- G-01 等内部产品编号；
- 内部 SKU；
- 后台数据 ID；
- 内部供应商信息；
- 未确认的成本、库存或采购价。

### 6.3 没有产品图片时

如果当前产品没有可靠图片：

- 使用暖奶油白或中性占位区域；
- 保持缩略图尺寸一致；
- 不继续随机抓取图片；
- 不用占位图暗示具体材质或颜色。

### 6.4 空清单状态

```text
Your Inquiry List is empty.

Browse the collections and add the products you would like to discuss.

[Explore Collections]
```

### 6.5 清单操作

必须支持：

- 查看已选产品；
- 删除单个产品；
- 清空全部；
- 继续浏览；
- 进入统一询盘表单。

建议支持：

- 点击产品名称返回对应产品位置；
- 已选产品在产品卡片上保持已选状态；
- 在 Collection 切换后仍然保持清单。

---

## 7. 询盘表单设计

客户点击 `Request a Quote` 后，进入统一询盘表单，已选产品自动带入。

### 7.1 自动带入的产品清单

示例：

```text
Selected products

- Foldable Exercise Mat
- High-Density Yoga Blocks
- Yoga Straps
- Pilates Grip Socks
```

客户不需要重新搜索或重复选择。

### 7.2 建议表单字段

第一版建议保留：

```text
Inquiry Type *
Contact Name *
Business Email *
Company / Studio Name
Country / Destination
Estimated Quantity
Customization & Project Notes
```

`Inquiry Type` 选项：

```text
Bulk Quote
Sample Box ($39)
OEM / Custom Project
```

### 7.3 数量字段策略

当前 SKU、规格和 MOQ 尚未最终确认，第一版不在每个产品行中设置复杂数量输入。

统一使用一个字段：

```text
Estimated Quantity
```

Placeholder：

```text
e.g. 100 pcs per selected item.
```

或者合并到项目说明：

```text
e.g. 100 pcs per selected item, custom logo, shipping to California.
```

不要让客户误以为填写的数量就是最终 MOQ 或正式订单数量。

### 7.4 提交按钮

```text
Send Quote Request
```

提交成功文案：

```text
Thank you. We received your selected products and project details.
Our team will review the request and reply with specifications, MOQ, lead time and freight.
```

### 7.5 提交后清单处理

提交成功后：

1. 显示成功反馈；
2. 清空本地 Inquiry List；
3. 更新顶部数量为 `Your Shortlist (0)`；
4. 防止用户重复提交同一份询盘；
5. 保留必要的提交确认信息。

如果提交失败：

- 不清空清单；
- 明确提示提交失败；
- 允许客户修正后再次提交；
- 不重复创建后台询盘记录。

---

## 8. 后台数据结构

每次询盘应保存一组产品，而不是为每个产品建立一条独立询盘。

建议 TypeScript 类型：

```ts
export type InquiryItem = {
  productName: string;
  productCode?: string;   // backend only
  internalSku?: string;   // backend only
  quantity?: string;
};

export type InquiryRequest = {
  inquiryType: "bulk-quote" | "sample-box" | "oem-custom";
  contactName: string;
  businessEmail: string;
  companyName?: string;
  destination?: string;
  estimatedQuantity?: string;
  selectedItems: InquiryItem[];
  projectNotes?: string;
};
```

示例后台数据：

```json
{
  "inquiryType": "bulk-quote",
  "contactName": "Buyer Name",
  "businessEmail": "buyer@example.com",
  "companyName": "Studio Name",
  "destination": "California, United States",
  "estimatedQuantity": "100 pcs per selected item",
  "selectedItems": [
    {
      "productName": "Foldable Exercise Mat",
      "productCode": "G-01",
      "internalSku": "floor-exercise-mat"
    },
    {
      "productName": "High-Density Yoga Blocks",
      "productCode": "G-02",
      "internalSku": "eva-yoga-blocks"
    }
  ],
  "projectNotes": "Custom logo required."
}
```

重要规则：

- `productCode` 和 `internalSku` 只保存到后台、邮件或 CRM；
- 前台不显示 G 编号和内部 SKU；
- `selectedItems` 必须是数组；
- 一次 Inquiry Request 可以包含多个产品；
- 后台邮件中应清楚列出全部已选产品。

---

## 9. 数据保存与状态管理

### 9.1 第一版建议

第一版建议使用浏览器端 `localStorage` 保存 Inquiry List。

需要支持：

- 在首页、Products 和 Collection 页面之间切换时不丢失；
- 刷新页面后清单仍保留；
- 关闭页面后再次打开时仍可保留；
- 同一产品不重复添加；
- 删除单项后数量立即更新；
- 清空后数量变为 0；
- 提交成功后清空。

### 9.2 不需要登录

第一版不要求客户注册账号或登录。

Inquiry List 是临时浏览状态，不是客户账户中的订单。

### 9.3 建议状态结构

```ts
export type InquiryListState = {
  items: InquiryItem[];
};
```

建议统一使用一个全局状态管理方式，避免：

- 首页有一份清单；
- Products 页面有另一份清单；
- Collection 页面又有另一份清单。

所有页面必须读取同一份 Inquiry List 状态。

---

## 10. 与现有页面的接入要求

### 10.1 首页

首页已有 `Build your shortlist` / `Open your shortlist` 相关区域。

要求：

- `Open your shortlist` 打开真实 Inquiry List；
- 不要只跳转到静态锚点；
- 首页轻量询盘可以读取已选产品；
- 如果清单为空，应提示客户先浏览 Collection。

### 10.2 Products 页面

页面：

```text
https://glinticstudio.com/products
```

要求：

- 将产品卡片的 `Inquire This Item ↗` 改为 `Add to Inquiry List`；
- 点击后不跳转；
- 保留 `Catalog reference` 提示；
- 不展示 G 编号或内部 SKU；
- `Load 24 more` 加载出的产品也必须支持同一功能；
- Made-to-Order Inquiry 卡片可以使用同样的加入清单功能，但应标注为 Inquiry only。

### 10.3 Collection 页面

五个 Collection 页面中的所有产品卡片都使用相同的加入逻辑：

```text
Add to Inquiry List
```

不要为不同 Collection 建立不同版本的清单逻辑。

### 10.4 Header

Header 显示：

```text
Your Shortlist (0)
```

点击后打开清单抽屉或清单页。

### 10.5 Request a Quote

所有 `Request a Quote` CTA 都应读取当前 Inquiry List。

如果列表有已选产品：

```text
Request a Quote for Selected Items
```

如果列表为空：

```text
Request a General Quote
```

不要让产品 CTA 直接创建独立单品询盘。

---

## 11. Sample Box 特殊处理

`Sample Box` 可以作为独立的 Inquiry Type 保留：

```text
Sample Box ($39)
```

建议规则：

- Sample Box 不是普通产品数量；
- 可以从首页 CTA 直接进入统一询盘；
- 如果客户同时选择了其他产品，应在询盘中同时保留；
- 后台区分 `inquiryType` 和 `selectedItems`；
- 不显示在线支付或结算逻辑；
- 价格、内容、可用性和运输仍按现有谨慎文案处理。

当前网站已有类似说明，应继续保留：

```text
Reference price. Contents, availability and shipping are confirmed before invoicing.
```

---

## 12. 视觉与交互规范

本功能不改变现有 GLINTIC 视觉系统。

继续使用：

```text
Warm Cream  #FAF8F5
Surface     #FFFFFF
Warm Linen  #F4F1EA
Charcoal    #1A1A1A
Sage        #7A8B7B
Border      #EAE7E1
```

### 12.1 产品按钮

默认状态：

- 中性炭黑或细边框；
- 文字清晰；
- 不使用购物车图标或价格暗示。

已选状态：

- 使用 Sage Green 作为状态提示；
- 不使用强烈红色；
- 不产生页面跳动。

### 12.2 清单抽屉

- 背景使用 `#FFFFFF` 或 `#FAF8F5`；
- 边框使用 `#EAE7E1`；
- 阴影轻柔；
- 移动端宽度适配屏幕；
- 不出现横向滚动；
- 清单较长时，抽屉内部可滚动，但页面整体不应被裁切。

### 12.3 空状态和成功反馈

保持简洁、专业、低干扰，不使用夸张动画或弹窗广告式效果。

---

## 13. 验收测试流程

请至少完成以下测试：

### 测试 A：跨 Collection 添加产品

```text
1. 打开 Yoga Essentials
2. 添加 Foldable Exercise Mat
3. 打开 Pilates Sculpt
4. 添加 Resistance Band
5. 打开 Fascia Recovery
6. 添加 Foam Roller
7. 打开 Your Shortlist
```

预期：

```text
3 selected items
```

且三个产品都存在于同一份清单中。

### 测试 B：去重

```text
1. 连续点击同一个产品两次
```

预期：

```text
清单中仍只有一个该产品
```

### 测试 C：刷新保留

```text
1. 加入两个产品
2. 刷新页面
3. 打开 Your Shortlist
```

预期：

```text
两个产品仍然存在
```

### 测试 D：删除

```text
1. 加入三个产品
2. 删除其中一个
```

预期：

```text
顶部数量从 3 变为 2
清单中只保留剩余两个产品
```

### 测试 E：统一提交

```text
1. 加入三个产品
2. 点击 Request a Quote
3. 填写一次联系方式
4. 提交
```

预期：

- 后台只收到一份 Inquiry Request；
- 该请求包含三个 `selectedItems`；
- 后台邮件列出三个产品；
- G 编号和内部 SKU 只出现在后台数据；
- 前台成功提示正常显示；
- 提交成功后 Inquiry List 清空。

### 测试 F：提交失败

```text
1. 模拟接口或邮件服务失败
2. 提交询盘
```

预期：

- 显示失败提示；
- 不清空 Inquiry List；
- 客户可以修正后再次提交；
- 不产生重复后台记录。

### 测试 G：移动端

检查：

- Header 中 Your Shortlist 可见；
- 抽屉不横向溢出；
- 产品按钮可点击；
- 清单中的产品名称可换行；
- Request a Quote 按钮不被遮挡；
- 表单输入框不超出屏幕。

---

## 14. 暂不实现的功能

本任务第一版暂不实现：

- 在线购物车；
- 在线支付；
- 产品价格计算；
- 实时库存；
- 自动 MOQ 判断；
- 每个产品的正式订单数量；
- 客户账号系统；
- 跨设备同步；
- 自动生成正式报价单；
- 自动承诺交期或运费；
- 将 Inquiry List 当作订单提交。

真实 SKU、规格、MOQ 和商务政策确认后，再考虑升级数量行、报价反馈和客户账户功能。

---

## 15. 给开发人员的执行摘要

```text
Task 3：实现 Inquiry List / Product Shortlist 多产品合并询盘。

1. 产品卡片按钮从 “Inquire This Item” 改为 “Add to Inquiry List”。
2. 点击后不跳转，产品加入统一清单。
3. Header 显示 “Your Shortlist (0)” 并实时更新数量。
4. 客户可以从多个 Collection 选择多个产品。
5. 右侧抽屉显示全部已选产品，支持删除、清空和继续浏览。
6. 点击 “Request a Quote” 后，自动带出全部 selectedItems。
7. 客户只填写一份联系方式和项目说明，一次性提交整组产品。
8. 使用 localStorage 保存临时清单，不要求登录。
9. 同一产品不得重复添加；刷新页面后清单保留。
10. 提交成功后清空清单；提交失败时保留清单。
11. G 编号和内部 SKU 只进入后台数据，不显示给客户。
12. 不实现在线购物车、价格、库存、支付或正式订单。
13. Sample Box 作为 Inquiry Type 保留，可与其他产品一起提交。
14. 完成跨 Collection、去重、刷新、删除、提交失败和移动端测试。
```

---

## 16. 完成标准

本任务完成后，网站应从“单产品询盘”升级为：

```text
客户浏览多个产品
→ 建立自己的产品清单
→ 一次性提交完整采购意向
→ 后台收到一份包含多个产品的 B2B 询盘
```

这一步完成后，产品详情页和真实 SKU 可以继续逐步添加，而不需要重新修改询盘架构。
