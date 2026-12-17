# AGENTS.md — 许长宁个人网站施工规范（Codex 必读）

本项目是「许长宁（Xu Changning）」的个人数字名片静态网站，采用 **React + Vite + TypeScript + Tailwind CSS** 构建，目标部署于 **Cloudflare Pages**。

动手写代码前，必须先通读以下三份项目内文档：
1. `docs/PRD.md`（产品结构、全部中英文文案依据、交互逻辑与验收标准）
2. `docs/DESIGN_SPEC.md`（暖奶油白色彩 Token、字体、首屏 3D 磨砂玻璃环绕、苹果风经历卡片、React Bits Folder 复刻、响应式与性能红线）
3. `docs/ASSETS_MANIFEST.md`（全部已脱敏压缩图片的准确本地路径与对应说明）

---

## 一、绝对红线（不可违背）

1. **目录边界严格隔离**：
   - 严禁读取、访问或引用当前仓库（`D:\WebProjects\xuchangning-site`）之外的任何目录（尤其是 `D:\Antigravity\Data`）。所有可用素材均已脱敏并置于本仓库 `public/images/` 内。
2. **隐私与署名铁律**：
   - 全站对外唯一署名：**许长宁**（英文：`Xu Changning`）。
   - 全站代码、文案、注释、Meta 标签、文件名与 Git 提交信息中，严禁出现任何未列于 `docs/PRD.md` 的真实姓名、个人手机号或个人 163 邮箱。
   - 邮箱 V1 阶段统一使用占位符 `hello@yourdomain.com`（集中在单一数据常量中，方便后期全库一键替换）。
   - 允许公开微信号 `mjk030403` 与本地二维码 `/images/contact/wechat-qr.webp`。
3. **资源与外链禁令**：
   - 严禁外链任何微信公众号图片 URL（防盗链会裂图）；公众号列表使用纯文字大序号排版 + 原文外链跳转。
   - 严禁引入大型 3D 引擎（如 Three.js）、全屏视频背景、高饱和霓虹渐变或滚轮锁屏劫持（Scroll-jacking）。
   - 仅使用 `public/images/` 中已存在的 WebP 图片，禁止硬编码不存在的图片路径。

---

## 二、视觉与交互硬要求

1. **语言默认纯中文**：中文模式下禁止残留无意义英文装饰词；顶部提供 `中 / EN` 实时切换并持久化到 `localStorage`，英文文案由结构化双语数据层完整驱动。
2. **首屏（Hero）重点**：
   - 背景 `#FAF9F6`，居中人物使用 `/images/hero/portrait.webp`，通过柔和边缘过渡/遮罩无缝融入 `#FAF9F6` 背景。
   - 取消原设计参考图左右外侧带细线的两张纯白长句卡片；统一渲染 **5 张高质感磨砂玻璃 + 低饱和柔彩图标的 3D 环绕卡片**：`账号操盘`、`内容增长`、`深度写作`、`AI 工作流`、`AI 自媒体`（可辅以克制的低饱和黑白质感玻璃陪衬片），在人物前后形成真实景深并匀速缓慢环绕。
   - 右上角纯 SVG 慢速自转圆章：**`学道学做人 · 修道修本心`**。
   - `<768px` 移动端自动收拢为整齐磨砂玻璃网格，绝不遮挡人物面部与标题；支持 `prefers-reduced-motion: reduce`。
3. **商业工作经历**：
   - 4 段经历 = 4 张苹果风白底卡片（融合款式 A 左上角圆角时间胶囊 + 款式 D 主体结构与深黑胶囊按钮 `展开案例 →`）。
   - 横向无缝循环匀速轮播，**鼠标悬停自动暂停**，支持手动左右切换。
   - 点击卡片打开双栏弹窗（左画廊支持左右切换与点击全屏灯箱放大；右结构化复盘；其中「北京点途」左侧采用单张主页图 + 3 枚战绩小卡专属布局）。
4. **个人自媒体 + 独立子页 `/articles`**：
   - 左侧 1:1 复刻 React Bits `Folder` 互动文件夹组件（低饱和暖米/暖灰配色，对应公众号与小红书）。
   - 右侧大序号极简列表展示 4 篇公众号精选文章（底部按钮进入 `/articles` 双列可筛选文章库子页）+ 小红书定位与爆款封面灯箱。
   - Cloudflare Workers 静态托管兼容：已由平台侧 `"not_found_handling": "single-page-application"` 自动处理 SPA 路由，**不要**再创建 `public/_redirects` 的 `/* /index.html 200` 规则（会触发循环重定向报错）。

---

## 三、工程纪律与分期交付

1. **极简克制（配合 Ponytail）**：组件职责单一清晰，全部可维护文案与列表集中在 `src/data/`，不写无用抽象和死代码。
2. **动效性能**：持续动画严格限定 `transform` 与 `opacity`，避免触发布局回流；非首屏图片加 `loading="lazy" decoding="async"`。
3. **验证与高频存档**：
   - 本机已安装 Node.js 于 `D:\nodejs\`；在 Windows PowerShell 中如遇 `npm.ps1` 执行策略拦截，直接使用 `npm.cmd`（如 `npm.cmd install`、`npm.cmd run build`）即可。
   - 每完成一个阶段（如 V1 骨架版、V2 精修版），必须实测跑通 `npm run build`（或 `npm.cmd run build`）零报错、TypeScript 零类型错误。
   - 通过构建验证后，执行本地 `git add` 与语义化 `git commit` 存档；**严禁未经用户确认擅自执行 `git push`**。
