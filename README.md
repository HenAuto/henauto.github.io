# hentalk // 像素科技风博客与资源空间

线上主页：**https://zjin73.github.io/**

聚焦 **AI 工具、控制工程、技术博客与授课心得** 的浅色像素科技风个人内容空间。采用「纯静态零构建前端 + GitHub Actions 自动索引」混合架构，兼顾最高标准的模块化目录结构与 GitHub 网页端随时发文体验。

## 工程目录结构

```text
zjin73.github.io/
├── .github/workflows/auto-index.yml   # 新增或修改文章时自动重建 posts.json
├── assets/
│   ├── css/style.css                  # 浅色像素网格 + 多彩新粗野主义样式
│   ├── js/cursor-fx.js                # 鼠标像素粒子拖尾 + 点击像素烟花 + 浮动背景
│   ├── js/app.js                      # Markdown 渲染、TOC 目录、灯箱与资源搜索引擎
│   └── images/                        # 文章配图目录（支持 SVG / PNG / JPG / WebP）
├── content/
│   ├── posts/                         # 所有 Markdown 博客文章
│   ├── posts.json                     # 文章索引（由 GitHub Actions 自动维护）
│   └── resources.json                 # AI 工具 / 控制工程 / 授课资源导航库
├── index.html                         # 主入口页面
└── README.md                          # 维护手册
```

## 快速上线到 GitHub Pages（二选一）

### 方式一：本地 Git 推送（推荐，完整保留 `.github/workflows`）

```bash
git clone https://github.com/zjin73/zjin73.github.io.git
cd zjin73.github.io
# 将解压后的全部文件覆盖复制到当前目录
git add -A
git commit -m "feat: deploy hentalk pixel blog and resource hub"
git push origin main
```

### 方式二：GitHub 网页端拖拽上传

打开 `https://github.com/zjin73/zjin73.github.io`，点击 **Add file -> Upload files**，将解压后的 `index.html`、`assets/`、`content/`、`README.md` 拖入并提交即可（`.github/workflows/auto-index.yml` 可在网页端点击 **Add file -> Create new file** 手动贴入）。

## 日常发文与插图规范

1. **上传配图**：将图片放入 `assets/images/`（例如 `assets/images/my-chart.png`）。
2. **新建文章**：在 `content/posts/` 下新建 `YYYY-MM-DD-your-slug.md`，顶部写好 YAML Frontmatter，正文里直接用 `![说明](assets/images/my-chart.png)` 插图。
3. **自动发布**：提交到 `main` 分支后，GitHub Actions 会自动刷新 `content/posts.json`，GitHub Pages 约 1 分钟内自动更新上线。
