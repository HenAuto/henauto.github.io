# HenAuto — For Better Process Control (`henauto.github.io`)

Official website for **HenAuto** (`Agent for Automatic Control System`), ready for direct deployment on GitHub Pages.

## 文件结构 / Structure

```text
henauto.github.io/
├── .nojekyll                 # 禁用 Jekyll，确保静态资源直出
├── index.html                # 官方主页（含赛博科技风交互闭环控制仿真、愿景架构与联系方式）
├── projects.html             # 产品与项目展示页（含分类筛选、搜索与详情弹窗）
├── README.md                 # 部署与维护说明
└── assets/
    ├── favicon.svg           # 浏览器标签页 SVG 图标
    ├── css/
    │   └── styles.css        # 赛博科技风响应式样式表
    └── js/
        ├── projects-data.js  # 产品与项目数据配置（以后新增产品只需编辑这里）
        └── main.js           # 交互逻辑（闭环仿真、中英切换、项目筛选、弹窗与复制邮箱）
```

## 快速部署到 GitHub Pages / Quick Deploy

1. 在 `HenAuto` 组织下创建（或打开）同名公开仓库：`henauto.github.io`。
2. 将本压缩包解压后的**所有文件及 `assets/` 文件夹**直接上传到仓库根目录（确保 `index.html` 在根目录）。
3. 进入仓库的 **Settings → Pages**：
   - **Source** 选择 `Deploy from a branch`
   - **Branch** 选择 `main`（或 `master`）及 `/ (root)`，点击 **Save**。
4. 等待 1–2 分钟，即可通过 `https://henauto.github.io` 访问官网。

## 如何添加新产品 / Adding Products

打开 `assets/js/projects-data.js`，在 `window.HENAUTO_PROJECTS` 数组中复制一个对象模板并修改名称、简介、状态标签和 GitHub 仓库地址即可，无需修改 HTML 结构。

## 联系方式 / Contact

- Email: `zhjin73@gmail.com`
- GitHub: `https://github.com/HenAuto`
