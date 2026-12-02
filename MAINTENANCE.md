# HenAuto 企业官网维护手册（MAINTENANCE.md）

本手册面向 **HenAuto（`henauto.github.io`）** 的日常运营与产品资料更新。网站采用科技公司官网与工程博客最稳妥的 **Zero-Build 静态前端 + GitHub Pages 托管 + GitHub Actions 自动索引** 架构：日常更新产品文档、PDF 使用指南和效果图表时，**无需修改任何 HTML、CSS 或 JavaScript 代码**。

## 1. 仓库目录结构与职责

```
henauto.github.io/
├── index.html                           # 单页长文官网（含滚动联动导航、闭环仿真 HUD、架构拓扑、对比表、应用场景、完整产品目录与联系我们）
├── projects.html                        # 兼容旧链接的自动跳转页（重定向至 index.html#products）
├── MAINTENANCE.md                       # 本维护手册
├── README.md                            # 仓库说明
├── .github/workflows/
│   └── sync-product-catalog.yml         # 自动扫描 products/ 并提交最新索引的 GitHub Actions
├── scripts/
│   ├── build_catalog.py                 # 零依赖 Python 3 自动索引构建脚本（推荐）
│   └── build-catalog.mjs                # 零依赖 Node.js 自动索引构建脚本（备用）
├── products/                            # 【日常维护核心区】所有产品资料均存放在此
│   ├── manifest.json                    # 自动生成的全站产品索引（勿手动修改）
│   ├── _template/                       # 新增产品标准模板文件夹（复制即用）
│   ├── ha-01-agent-core/                # 产品目录示例
│   │   ├── meta.json                    # 产品卡片基础信息（代号、名称、分类、状态、标签）
│   │   ├── docs/                        # 陈述文档（放 *.md）
│   │   ├── guides/                      # 使用指南（放 *.pdf）
│   │   └── charts/                      # 效果图表（放 *.png / *.jpg / *.jpeg / *.webp）
│   ├── ha-02-looptune-agent/
│   ├── ha-03-plantsim-lab/
│   └── ha-04-edgebridge-io/
└── assets/
    ├── favicon.svg                      # 站点图标
    ├── css/
    │   ├── styles.css                   # 样式入口（仅负责 @import）
    │   └── modules/                     # 按职责拆分的样式模块（tokens/base/layout/components/simulator/modal）
    └── js/
        ├── main.js                      # 前端主入口
        ├── projects-data.js             # 全局 window.HENAUTO_PROJECTS 兼容层
        ├── data/catalog-fallback.js     # 自动生成的离线兜底数据（勿手动修改）
        └── modules/                     # 模块化逻辑（i18n/markdown/catalog-loader/simulator/projects-ui/ui）

```

## 2. 日常产品更新 SOP（3 分钟完成，无需写代码）

### 场景 A：给已有产品上传新的 MD / PDF / PNG / JPG

你可以直接在 **GitHub 网页端** 完成，无需安装本地开发环境：

1. 在 GitHub 打开 `HenAuto/henauto.github.io`，进入 `products/<对应产品目录>/`（例如 `products/ha-01-agent-core/`）。

2. 按文件类型进入对应子目录：

   * **陈述文档（`.md`）** → 进入 `docs/`

   * **使用指南（`.pdf`）** → 进入 `guides/`

   * **效果图表（`.png` / `.jpg` / `.jpeg`）** → 进入 `charts/`

3. 点击右上角 **Add file → Upload files**，拖入新文件并点击 **Commit changes** 提交到 `main` 分支。

4. 提交后约 20–40 秒，**GitHub Actions（`Sync HenAuto Product Catalog`）会自动运行**：

   * 自动扫描全部产品文件夹下的 `.md`、`.pdf`、`.png`/`.jpg`；

   * 自动更新 `products/manifest.json` 和 `assets/js/data/catalog-fallback.js` 并提交；

   * 自动触发 GitHub Pages 重新部署上线。

### 场景 B：新增一个全新产品

1. 复制 `products/_template/` 文件夹，重命名为规范的英文短横线目录名，例如 `products/ha-05-mpc-studio/`。

2. 编辑该目录下的 `meta.json`，按字段填写新产品信息：

   * `id`：唯一标识（与目录名一致，如 `ha-05-mpc-studio`）

   * `code`：产品编号（如 `HA-05`）

   * `order`：排序权重（数字越小越靠前）

   * `featured`：是否在首页「精选项目」区展示（`true` / `false`）

   * `category`：所属分类，必须为 `control`、`simulation`、`edge` 之一

   * `statusType`：徽章颜色类型，`active`（绿）、`roadmap`（蓝）或 `planned`（琥珀黄）

   * `name` / `tagline` / `summary` / `highlights`：支持 `zh` 和 `en` 双语对象

3. 将该产品的 `.md` 放入 `docs/`、`.pdf` 放入 `guides/`、`.png`/`.jpg` 放入 `charts/`。

4. 推送至 `main` 分支（或本地先执行 `python3 scripts/build_catalog.py` 预览确认后再推送）。

## 3. 文件命名与资产规范

| 资产类型 | 存放路径 | 支持格式 | 命名建议 | 体积建议 | 
| ----- | ----- | ----- | ----- | ----- | 
| 产品陈述文件 | `products/<slug>/docs/` | `.md` | `01-overview.md`、`02-architecture.md`（建议用数字前缀控制展示顺序） | < 500 KB | 
| 使用指南 | `products/<slug>/guides/` | `.pdf` | `HA-01-User-Guide-v1.0.pdf`（避免空格与中文特殊符号） | < 15 MB | 
| 效果图表 | `products/<slug>/charts/` | `.png`, `.jpg`, `.jpeg`, `.webp` | `step-response-comparison.png`、`latency-profile.jpg` | < 3 MB | 

> **说明**：前端会自动将文件名中的 `-` 和 `_` 转为可读标题；对于 `.md` 文件，会自动提取第一行 `# 标题` 作为文档标题。

## 4. 首次启用 GitHub Actions 权限检查（一次性设置）

为了让 `.github/workflows/sync-product-catalog.yml` 能自动把新生成的 `products/manifest.json` 写回仓库，请在 GitHub 仓库确认一次权限设置：

1. 进入仓库 **Settings → Actions → General**。

2. 在 **Workflow permissions** 中选择 **Read and write permissions**，点击 **Save**。

3. 之后每次向 `products/` 推送文件，均可在仓库顶部的 **Actions** 标签页查看自动索引执行状态。

## 5. 本地开发、预览与一键同步命令

如果你习惯在本地使用 Git 维护：

```
# 1. 拉取最新仓库（避免与 Actions 自动提交冲突）
git pull origin main

# 2. 放入/修改 products/ 下的 .md / .pdf / .png / .jpg 后，运行自动索引脚本
python3 scripts/build_catalog.py
# （如果本地使用 Node.js，也可运行: node scripts/build-catalog.mjs）

# 3. 本地启动静态服务器验收
python3 -m http.server 8000
# 打开浏览器访问 http://localhost:8000 和 http://localhost:8000/projects.html

# 4. 提交并推送上线
git add .
git commit -m "docs(products): update product specs, guides, and charts"
git push origin main

```

## 6. 进阶维护：视觉主题、文案与联系方式

* **修改配色或工业风设计令牌**：仅需编辑 `assets/css/modules/tokens.css` 中的 `:root` CSS 变量（如 `--accent-blue`、`--bg-canvas`、`--border-default`），全站自动生效。

* **修改中英文页面文案**：统一集中在 `assets/js/modules/i18n.js` 的 `I18N.zh` 与 `I18N.en` 对象中。

* **调整首页闭环仿真器参数**：编辑 `assets/js/modules/simulator.js` 中的 `stepPhysics()`（PID/Agent 增益与扰动幅值）。

* **联系方式与分页结构**：当前采用单页长文结构（`index.html` 全站呈现 + 顶部滚动联动导航，`projects.html` 自动重定向至 `index.html#products` 保持旧链接兼容），邮箱 `zhjin73@gmail.com` 一键复制逻辑位于 `assets/js/modules/ui.js`。

## 7. 常见问题排查（Troubleshooting）

1. **上传了新的 PDF / 图片，网站上还没显示？**

   * 检查 GitHub 仓库的 **Actions** 页面，确认 `Sync HenAuto Product Catalog` 是否已运行成功；

   * 若刚推送完不到 1 分钟，强刷浏览器缓存（`Ctrl+Shift+R` / `Cmd+Shift+R`）。

2. **本地直接双击 `index.html` 打开时，看不到最新内容？**

   * 浏览器安全策略会阻止 `file://` 协议加载 ES Modules；请使用 `python3 -m http.server 8000` 启动本地服务再访问 `http://localhost:8000`。

3. **PDF 文件超过 25 MB 怎么办？**

   * GitHub 单文件建议控制在 25 MB 以内（硬限制 100 MB）；超大 PDF 建议先压缩图片分辨率，或上传至 GitHub Releases 并在 `.md` 中放置下载链接。