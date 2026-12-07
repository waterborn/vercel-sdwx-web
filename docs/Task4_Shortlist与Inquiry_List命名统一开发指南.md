# GLINTIC Studio 独立站 Task 4：Shortlist / Inquiry List 命名统一开发指南

> **任务编号**：DEV-TASK-004  
> **优先级**：P1  
> **适用功能**：多产品合并询盘清单（Inquiry List）  
> **目标**：统一客户前台对“已选择产品清单”的称呼，避免 `Shortlist`、`Inquiry List` 和其他名称混用造成理解障碍。

---

## 1. 任务背景

网站已经支持客户将多个感兴趣的产品加入清单，再一次性提交询盘。

当前同一功能在不同位置出现了不同名称：

- 顶部导航：`Your Shortlist`
- 清单抽屉：`Your Inquiry List`
- 产品按钮：`Add to Inquiry List`
- 页面部分说明：`Build your shortlist`
- 提交按钮：`Request a Quote`

这些名称虽然都指向同一个功能，但客户可能会误以为 `Shortlist` 和 `Inquiry List` 是两个不同的清单。

本任务只统一**前台文案和可访问性标签**，不改变产品选择、清单保存、跨 Collection 累积、删除、去重和合并询盘逻辑。

---

## 2. 最终命名决策

统一采用：

```text
Inquiry List
```

原因：

1. GLINTIC Studio 是 B2B 询盘型网站，不是在线零售商城；
2. `Inquiry List` 能直接表达“准备一起询价的产品清单”；
3. `Shortlist` 偏向选品收藏，可能被理解为收藏夹或愿望清单；
4. `Inquiry List` 与最终的 `Request a Quote` 行动更直接相关。

### 2.1 统一后的核心词汇

| 使用位置 | 统一文案 |
|---|---|
| 顶部导航入口 | `Your Inquiry List (0)` |
| 产品卡片默认按钮 | `Add to Inquiry List` |
| 产品卡片已选按钮 | `Added to Inquiry List` |
| 产品卡片移除按钮 | `Remove from Inquiry List` |
| 清单抽屉标题 | `Your Inquiry List` |
| 已选数量 | `{n} selected items` |
| 清单区块标题 | `Selected products` |
| 提交按钮 | `Request a Quote for Selected Items` |
| 空状态标题 | `Your Inquiry List is empty.` |
| 空状态说明 | `Browse the collections and add the products you would like to discuss.` |
| 继续浏览按钮 | `Continue Browsing` |
| 清空按钮 | `Clear All` |
| 添加成功提示 | `Added to your inquiry list.` |
| 移除成功提示 | `Removed from your inquiry list.` |

---

## 3. 全站替换规则

### 3.1 必须替换

将所有客户可见的以下表达统一修改：

```text
Your Shortlist
Shortlist
Open your shortlist
Build your shortlist
```

替换为：

```text
Your Inquiry List
Inquiry List
Open Your Inquiry List
Build Your Inquiry List
```

如果句子中需要更自然的英文表达，按以下推荐文案使用：

```text
Select the products you would like to discuss.
Your selections stay together while you browse.
```

### 3.2 不建议继续使用

以下名称不要再作为该功能的正式名称：

```text
Shortlist
Wishlist
Saved Items
Shopping Bag
Cart
Product Cart
```

其中 `Cart`、`Shopping Bag` 和 `Wishlist` 尤其不要使用，因为网站当前不包含在线购买、库存锁定、价格结算或支付功能。

### 3.3 不改变的名称

以下名称不需要修改：

```text
Request a Quote
Request a Sample Box
Add to Inquiry List
Selected products
Catalog reference
```

---

## 4. 页面级文案要求

### 4.1 Header 顶部导航

当前入口如使用：

```text
Your Shortlist (n)
```

统一改为：

```text
Your Inquiry List (n)
```

数量表示已选择的不同产品数量，不表示产品件数，也不表示订单数量。

建议在首次使用或辅助文本中说明：

```text
The count shows how many different products you selected, not the number of pieces.
```

Header 不显示：

- G-01 等内部编号；
- 内部 SKU；
- 产品价格；
- 库存数量；
- 购物车或结算提示。

### 4.2 产品卡片

默认状态：

```text
Add to Inquiry List
```

已选状态：

```text
Added to Inquiry List
```

移除状态的可访问性标签：

```text
Remove from Inquiry List
```

按钮在已选状态下可以显示勾选符号，但文字必须完整保留，不能只显示图标。

### 4.3 首页轻量询盘区域

将：

```text
Build your shortlist
```

改为：

```text
Build Your Inquiry List
```

推荐说明：

```text
Select the products you would like to discuss. Your selections stay together while you browse.
```

空状态：

```text
Your Inquiry List is empty — browse the collections to add products, or describe your needs below.
```

按钮：

```text
Open Your Inquiry List
```

如果该区域同时允许直接填写产品名称，则说明中可以保留：

```text
You can also describe the products you need in the notes field.
```

### 4.4 Inquiry List 抽屉

标题：

```text
Your Inquiry List
```

数量：

```text
3 selected items
```

空状态：

```text
Your Inquiry List is empty.

Browse the collections and add the products you would like to discuss. Send them together in one quote request when you are ready.
```

操作按钮：

```text
Explore Collections
Clear All
Continue Browsing
Request a Quote for Selected Items
```

### 4.5 集合页与产品页

将集合页中的：

```text
Build your shortlist
```

统一改为：

```text
Build Your Inquiry List
```

将：

```text
Use “Inquire this item” on any product above. Your choices stay together in the quote drawer while you browse this collection.
```

改为：

```text
Use “Add to Inquiry List” on any product above. Your selections stay together while you browse this collection.
```

注意：旧的 `Inquire This Item` 已不再作为产品卡片按钮名称使用。产品卡片统一使用 `Add to Inquiry List`。

### 4.6 统一询盘表单

已选产品区块统一使用：

```text
Selected Products
```

辅助说明：

```text
These products were added from your Inquiry List.
```

提交按钮：

```text
Request a Quote for Selected Items
```

当清单为空时，可以使用：

```text
Request a General Quote
```

不要使用：

```text
Submit Shortlist
Submit Saved Items
Checkout Selected Items
```

---

## 5. 推荐完整文案表

### 5.1 状态文案

```ts
export const inquiryListCopy = {
  nav: "Your Inquiry List",
  add: "Add to Inquiry List",
  added: "Added to Inquiry List",
  remove: "Remove from Inquiry List",
  drawerTitle: "Your Inquiry List",
  selectedCount: (count: number) =>
    `${count} selected item${count === 1 ? "" : "s"}`,
  emptyTitle: "Your Inquiry List is empty.",
  emptyDescription:
    "Browse the collections and add the products you would like to discuss. Send them together in one quote request when you are ready.",
  explore: "Explore Collections",
  clearAll: "Clear All",
  continueBrowsing: "Continue Browsing",
  requestQuote: "Request a Quote for Selected Items",
  generalQuote: "Request a General Quote",
  addedNotice: "Added to your inquiry list.",
  removedNotice: "Removed from your inquiry list.",
};
```

### 5.2 可访问性标签

```ts
export const inquiryListAria = {
  open: (count: number) =>
    `Open Your Inquiry List, ${count} selected item${count === 1 ? "" : "s"}`,
  add: (productName: string) =>
    `Add ${productName} to Inquiry List`,
  remove: (productName: string) =>
    `Remove ${productName} from Inquiry List`,
  deleteItem: (productName: string) =>
    `Remove ${productName} from your inquiry list`,
};
```

要求：

- aria-label 也必须使用 `Inquiry List`；
- 不保留 `Shortlist` 的旧标签；
- 产品名称可以出现在辅助标签中；
- G 编号和内部 SKU 不得出现在客户可见的 aria-label 中。

---

## 6. 技术实现要求

### 6.1 统一文案来源

不要在多个组件中分别硬编码不同名称。

建议建立统一文案配置：

```text
inquiry-list-copy.ts
```

或放入现有的站点文案配置文件中。

所有以下组件都从同一份配置读取：

- Header；
- ProductCard；
- InquiryListDrawer；
- CollectionPage；
- HomepageQuickInquiry；
- QuoteForm；
- 移动端菜单；
- Toast / 状态提示；
- aria-label。

### 6.2 不改变状态和数据结构

本任务只改命名，不改 Task 3 的功能逻辑：

- 不改变 `localStorage` 的 key；
- 不改变产品去重逻辑；
- 不改变跨页面和跨 Collection 累积逻辑；
- 不改变 `selectedItems` 数据结构；
- 不改变提交接口；
- 不改变后台 G 编号和 internal SKU 字段；
- 不改变 Sample Box 的 Inquiry Type。

如果为了名称统一需要更新 localStorage 数据版本，不得清空客户已有清单，应提供兼容处理。

### 6.3 兼容旧状态

如旧版本代码中存在状态名、事件名或数据字段名：

```text
shortlist
```

可以在内部代码中暂时保留兼容别名，但新增代码统一使用：

```text
inquiryList
```

对客户显示的文案必须全部使用 `Inquiry List`。

---

## 7. 视觉与交互要求

本任务不改变 GLINTIC 现有视觉系统：

```text
Warm Cream  #FAF8F5
Surface     #FFFFFF
Warm Linen  #F4F1EA
Charcoal    #1A1A1A
Sage        #7A8B7B
Border      #EAE7E1
```

### 7.1 不新增复杂视觉元素

本任务只做：

- 文案替换；
- 统一按钮名称；
- 统一状态提示；
- 统一可访问性标签；
- 必要的按钮宽度和换行适配。

不需要新增：

- 新图片；
- 新图标体系；
- 新颜色；
- 新页面布局；
- 新动画；
- 新的购物车图标。

### 7.2 移动端文字适配

`Your Inquiry List` 比 `Your Shortlist` 更长，需要检查：

- Header 是否出现文字被截断；
- 数量是否仍然可读；
- 产品按钮是否超出卡片宽度；
- 抽屉标题是否换行自然；
- `Request a Quote for Selected Items` 是否适合移动端按钮宽度。

移动端按钮可以使用两行布局，但不建议缩小到难以阅读的字号。

---

## 8. 搜索与清理旧文案

开发完成后，请在客户可见页面和组件文案中搜索以下旧词：

```text
Your Shortlist
Shortlist
Open your shortlist
Build your shortlist
Wishlist
Saved Items
Shopping Bag
Add to Cart
```

预期：

- 客户可见页面不再出现这些旧名称；
- 代码内部如保留兼容变量，应确认不会被渲染到前台；
- aria-label、title、tooltip 和移动端菜单也必须清理；
- SEO 页面正文如果提及该功能，也要统一为 `Inquiry List`。

不需要删除历史提交记录或后台旧数据。

---

## 9. 验收清单

### 前台名称

- [ ] Header 显示 `Your Inquiry List (n)`；
- [ ] 产品按钮显示 `Add to Inquiry List`；
- [ ] 已选状态显示 `Added to Inquiry List`；
- [ ] 移除操作显示 `Remove from Inquiry List`；
- [ ] 抽屉标题显示 `Your Inquiry List`；
- [ ] 首页不再显示 `Build your shortlist`；
- [ ] 集合页不再显示 `Build your shortlist`；
- [ ] 客户可见区域不再混用 `Shortlist` 与 `Inquiry List`。

### 功能不回归

- [ ] 点击产品后仍然可以加入清单；
- [ ] 跨 Collection 累积功能不受影响；
- [ ] 重复添加仍然去重；
- [ ] 刷新页面后清单仍然保留；
- [ ] 可以删除单个产品；
- [ ] 可以清空全部产品；
- [ ] 已选产品仍然可以带入统一询盘表单；
- [ ] 提交成功和失败处理不受影响。

### 可访问性

- [ ] Header 按钮 aria-label 使用 `Inquiry List`；
- [ ] 产品加入和移除 aria-label 使用 `Inquiry List`；
- [ ] 键盘操作不受影响；
- [ ] 移动端按钮文字不被裁切；
- [ ] 已选数量对屏幕阅读器清晰可读。

### 业务边界

- [ ] 不出现购物车、结算或支付暗示；
- [ ] 不新增价格和库存信息；
- [ ] G 编号和内部 SKU 仍只在后台；
- [ ] Sample Box 仍按 Inquiry Type 处理；
- [ ] 询盘仍然是一份包含多个产品的 B2B 请求。

---

## 10. 测试步骤

### 测试 A：名称一致性

1. 打开首页；
2. 打开 Products 页面；
3. 打开一个 Collection 页面；
4. 打开 Inquiry List 抽屉；
5. 打开询盘表单；
6. 检查 Header、按钮、标题、空状态和提示文案。

预期：所有客户可见位置都使用 `Inquiry List`，不再出现 `Shortlist`。

### 测试 B：功能回归

1. 添加两个产品；
2. 刷新页面；
3. 打开 `Your Inquiry List (2)`；
4. 删除一个产品；
5. 再添加一个产品；
6. 点击 `Request a Quote for Selected Items`。

预期：产品数量和已选产品列表正常，名称统一不影响原有功能。

### 测试 C：移动端

1. 使用手机尺寸打开网站；
2. 打开移动端导航；
3. 添加一个产品；
4. 打开 Inquiry List；
5. 检查所有标题和按钮换行。

预期：无横向溢出、无文字裁切、无不可点击按钮。

---

## 11. 给开发人员的执行摘要

```text
Task 4：统一 Shortlist / Inquiry List 命名。

1. 全站客户可见名称统一使用 “Inquiry List”。
2. Header：Your Inquiry List (0)。
3. 产品按钮：Add to Inquiry List。
4. 已选按钮：Added to Inquiry List。
5. 抽屉标题：Your Inquiry List。
6. 首页和 Collection 页的 “Build your shortlist” 改为 “Build Your Inquiry List”。
7. 抽屉、首页和表单中不得继续混用 Shortlist。
8. Request a Quote for Selected Items 继续作为已选产品的提交按钮。
9. 只改前台文案和 aria-label，不改变 Task 3 的状态、localStorage、selectedItems 和提交逻辑。
10. 内部代码可以保留 shortlist 兼容别名，但不得渲染到客户前台。
11. 检查桌面端、移动端、空状态、已选状态、删除状态和询盘表单。
12. 不使用 Cart、Checkout、Wishlist 或 Saved Items 等零售购物语义。
```

---

## 12. 完成标准

客户在整个网站中看到的功能名称应统一为：

```text
Your Inquiry List
Add to Inquiry List
Added to Inquiry List
Request a Quote for Selected Items
```

客户应能清楚理解：

```text
这不是购物车。
这是一个用于收集多个感兴趣产品，并一次性提交 B2B 询盘的产品清单。
```
