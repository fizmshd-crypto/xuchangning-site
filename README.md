<div align="center">

<img src=".github/readme-assets/hero-banner.svg" alt="许长宁个人数字名片头图" width="100%" />

<p>
  <img src="https://img.shields.io/badge/React-18-141414?style=flat-square" alt="React 18" />
  <img src="https://img.shields.io/badge/TypeScript-5-2C2C2C?style=flat-square" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-7-555555?style=flat-square" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-666666?style=flat-square" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Deploy-Cloudflare_Pages-444444?style=flat-square" alt="Cloudflare Pages" />
</p>

</div>

**许长宁（Xu Changning）个人网站** —— 兼顾内容运营作品展示与长期个人品牌沉淀的极简数字名片。默认纯中文体验，支持右上角 `中 / EN` 实时双语切换。

---

## 模块结构

<img src=".github/readme-assets/architecture-cards.svg" alt="站点五大模块与文章库卡片墙" width="100%" />

- **首屏（Hero）**：暖奶油白 `#FAF9F6` 底色，人物居中融底，5 张磨砂玻璃能力卡片在前后景深中分层环绕，右上角配纯 SVG 逆时针慢速自转圆章「学道学做人 · 修道修本心」。
- **工作经历**：4 段内容与新媒体操盘经历以 3:4 苹果风竖卡呈现，支持自动缓慢推进、鼠标拖拽与两侧箭头切换；点击任意卡片打开**双栏案例复盘弹窗**（核心成绩前置 + 作品截图画廊 + 全屏灯箱）。
- **个人自媒体**：微信公众号、小红书与抖音（筹备中）三大互动文件夹，支持悬停冒头、点击弹射展开与单卡聚焦放大；底部可进入 `/articles` 独立精选文章库筛选阅读。
- **关于与联系**：双栏杂志排版梳理成长脉络，底部提供社媒主页直达、微信号一键复制与本地脱敏二维码。

---

## 本地运行与构建

```bash
# 安装依赖
npm install

# 启动本地开发预览
npm run dev

# 类型检查与生产构建
npm run build
```

> Windows PowerShell 如遇 `.ps1` 执行策略拦截，使用 `npm.cmd install` / `npm.cmd run build` 即可。

---

## 目录说明

```text
├── .github/readme-assets/   # GitHub 首页展示用纯 SVG 资产（不影响前端构建）
├── docs/                    # 产品需求、视觉规范与脱敏素材清单
├── public/
│   ├── _redirects           # Cloudflare Pages SPA 路由重写规则
│   └── images/              # 经脱敏重命名与压缩的 WebP 线上图片
└── src/
    ├── data/                # 中英文结构化内容数据源（site / experiences / articles）
    └── *.tsx / *.css        # 首屏、经历轮播、画廊灯箱、自媒体文件夹与联系区
```

---

## 规范文档

- [产品需求文档（PRD.md）](docs/PRD.md)
- [视觉与交互规范（DESIGN_SPEC.md）](docs/DESIGN_SPEC.md)
- [静态素材清单（ASSETS_MANIFEST.md）](docs/ASSETS_MANIFEST.md)
