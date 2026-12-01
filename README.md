# HenAuto Official Website (`henauto.github.io`)

**For Better Process Control** — 模块化、零构建、面向长期工程维护的 HenAuto 企业技术官网。

## 核心架构特性

- **零构建稳健架构（Zero-Build Static + ES Modules）**：原生 HTML5 + 模块化 CSS + 原生 ES Modules，无需维护庞大的 `node_modules` 或易碎的构建链，直接原生托管于 GitHub Pages。
- **产品资产全自动检索（MD · PDF · PNG/JPG）**：
  - 将产品陈述文档放入 `products/<slug>/docs/*.md`
  - 将使用指南放入 `products/<slug>/guides/*.pdf`
  - 将效果图表放入 `products/<slug>/charts/*.{png,jpg,jpeg,webp}`
  - 推送后，GitHub Actions（`.github/workflows/sync-product-catalog.yml`）自动扫描并更新 `products/manifest.json` 与离线兜底索引，官网前端自动渲染 Markdown、内嵌预览/下载 PDF，并提供图表灯箱放大。
- **Google 硬朗工业风技术视觉系统**：高对比度工程网格、精密 1px 边框、等宽遥测字体、实时 Canvas 闭环控制 HUD 仿真器与中英双语切换。

## 本地预览

```bash
# 1. 如新增或修改了产品文件，先刷新索引（Python 3 或 Node.js 任选其一）
python3 scripts/build_catalog.py
# 或: node scripts/build-catalog.mjs

# 2. 启动本地静态服务器预览
python3 -m http.server 8000
# 浏览器打开 http://localhost:8000
```

## 维护手册

完整的产品发布 SOP、文件命名规范、GitHub 网页端无代码上传流程与常见问题排查，请直接查阅根目录的 **[MAINTENANCE.md](./MAINTENANCE.md)**。
