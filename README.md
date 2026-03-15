# Smart Home Singapore

面向新加坡的智能家居品牌官网：产品展示、服务介绍与联系咨询。基于 Next.js（App Router）、Tailwind CSS、Framer Motion 构建，设计风格偏简约。

## 已有功能

- **首页**：Hero 大图、精选产品、服务概览、行动号召
- **产品**：列表页与详情页，详情页支持桌面端图片局部放大；分享（WhatsApp、X、Instagram、WeChat）
- **服务**：咨询、安装、售后支持说明
- **FAQ**：常见问题（新加坡智能家居场景），手风琴展开
- **联系**：表单提交（Resend 发邮件至商家）、NAP 信息、WhatsApp / WeChat、前端 60 秒防重复提交
- **法律页**：Privacy Policy（PDPA 导向）、Terms of Use、Disclaimer
- **错误页**：404、全局错误
- **SEO**：每页 metadata、sitemap.xml、robots.txt
- **安全**：安全响应头（proxy）、Contact API 限流与校验、表单长度限制与错误提示
- **其他**：Cookie 同意条、GA4（可选）、购物车路由预留（当前重定向首页，未在导航展示）

## 本地运行

```bash
npm install
npm run dev
```

浏览器打开 [http://localhost:3000](http://localhost:3000)。

## 构建与生产

```bash
npm run build
npm start
```

## 环境变量

在项目根目录创建 `.env.local`（参考 `.env.example`），按需配置：

- **NEXT_PUBLIC_SITE_URL**：站点正式域名，用于 sitemap、分享链接等，上线前务必改为真实域名；并同步修改 `public/robots.txt` 里的 Sitemap 地址。
- **NEXT_PUBLIC_GA_MEASUREMENT_ID**：Google Analytics 4 测量 ID（如 `G-XXXXXXXXXX`），不设则不加载统计。
- **RESEND_API_KEY**：Resend API 密钥，用于联系表单发信；不设则提交仅打日志。
- **RESEND_FROM**：发件人邮箱（需在 Resend 验证），测试可用 `onboarding@resend.dev`。
- **CONTACT_EMAIL**：接收联系表单的邮箱，不设则使用 `lib/constants.ts` 中的 `CONTACT.email`。

## 图片与素材

- 首页 Hero：替换 `public/hero.jpg`（或修改 `app/page.tsx` 中的引用）。
- 产品图：在 `data/products.json` 中为每个商品配置 `image`；本地图放在 `public/` 下并以 `/文件名` 引用。
- 建议补充：`public/` 下的 favicon、OG 分享图。

## 购物车与电商

当前 `app/cart/page.tsx` 仅做重定向，`lib/cart.ts` 为占位。若后续做电商，再实现购物车、结账与支付（如 Stripe），并可在导航中开放购物车入口。

## 脚本

- `npm run test:resend`：使用 `.env.local` 中的配置向 CONTACT_EMAIL 发送一封测试邮件，用于验证 Resend 是否正常。

---

## 后续开发 TODO（可在此逐项推进）

以下为建议的待办，可按优先级自行排序或拆分。

### 上线前必做
- [ ] 将 `NEXT_PUBLIC_SITE_URL` 和 `public/robots.txt` 中的 Sitemap 改为正式域名。
- [ ] 将 `lib/constants.ts` 中的电话、邮箱、地址、WhatsApp 等改为真实联系信息。
- [ ] 替换所有占位图（Hero、产品图），并配置 favicon、OG 图。
- [ ] 在 `app/layout.tsx` 或 next.config 中配置 `metadataBase`（用于 OG/Twitter 图片等）。

### 转化与信任
- [ ] 产品页或服务页增加「询价表单」或「预约咨询」落地页，对接现有 Contact API 或单独接口。
- [ ] 首页或独立区块：客户评价、案例、证书、合作品牌等信任元素。
- [ ] 在 layout 或联系页输出 **LocalBusiness 结构化数据**（JSON-LD），利于本地搜索与 Rich Results。

### 运营与内容
- [ ] 简单 **博客/资讯**（如 `/blog`）用于 SEO 与复访。
- [ ] Footer 增加 **邮件订阅**（Newsletter），对接 Resend 或其它邮件服务。
- [ ] 产品数量增多时增加 **站内搜索**（按名称/标签）。

### 电商（若需要）
- [ ] 实现购物车页面与状态（可基于 `lib/cart.ts`）。
- [ ] 结账流程与支付（如 Stripe）。
- [ ] 订单记录与库存逻辑（可按需简化）。

### 安全与运维
- [ ] 限流持久化：当前 Contact 限流为内存实现，多实例/重启会重置；可改为 Redis/Upstash 等持久化限流。
- [ ] 根据实际接入的第三方（分析、客服、字体等）微调 **CSP**（`proxy.ts` 中的 Content-Security-Policy）。
- [ ] 生产环境关闭或限制 source map，避免错误堆栈暴露给前端。

### 体验与国际化
- [ ] 若目标用户含非英语用户，可增加 **多语言**（如 next-intl），先做中英即可。
- [ ] 产品详情页或列表页增加「相关产品」推荐。

---

感谢使用与开发，祝项目顺利。
