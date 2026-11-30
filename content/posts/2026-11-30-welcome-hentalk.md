---
title: 欢迎来到 hentalk：像素科技风博客与维护完全指南
date: 2026-11-30
category: 技术博客
tags: [GitHub Pages, Markdown, 自动化, 建站指南]
summary: 介绍 hentalk 个人空间的模块化工程目录结构、Markdown 图文直发规范，以及如何利用 GitHub Actions 自动更新文章索引。
cover: assets/images/pixel-banner.svg
pinned: true
---

![hentalk 像素科技风横幅](assets/images/pixel-banner.svg)

欢迎来到 **hentalk**！这是一个以**内容为核心**的像素科技风综合个人空间，聚焦 **AI 工具、控制工程、技术博客与授课心得** 四大方向。

## 为什么采用「纯静态 + GitHub Actions」混合架构？

这套架构综合了两种建站方案的最高标准优势：

1. **GitHub 网页端零环境直发**：无需在本地安装 Node.js 或配置复杂构建工具，直接在 GitHub 网页端往 `content/posts/` 上传 `.md` 文件、往 `assets/images/` 上传图片即可。
2. **最高标准工程目录**：样式、鼠标像素特效脚本、文章渲染引擎、静态配图与内容数据严格分层解耦。
3. **自动索引流水线**：仓库内置 `.github/workflows/auto-index.yml`，每次推送新文章时自动解析 YAML Frontmatter 并刷新 `content/posts.json`。

## 在 Markdown 中插入图片的标准写法

将图片放到 `assets/images/` 文件夹后，在 `.md` 文章中直接写相对路径即可（点击文章里的图片还能触发高清灯箱放大）：

```markdown
![图片说明文字](assets/images/your-diagram.png)
```

> 提示：如果图片较多，建议在 `assets/images/` 下按文章主题建子目录，例如 `assets/images/control/bode-plot.png`。

## 新文章 Frontmatter 模板

每次新建文章时，复制下面这段头部元数据放到 `.md` 最顶部：

```yaml
---
title: 你的文章标题
date: 2026-11-30
category: 控制工程
tags: [PID, 状态空间, 仿真]
summary: 用一两句话概括本文核心内容，会直接展示在首页卡片上。
cover: assets/images/pid-loop.svg
---
```
