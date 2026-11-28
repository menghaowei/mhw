# menghaowei.github.io/mhw

个人学术网站：中英双语，Astro 静态构建，GitHub Actions 部署到 GitHub Pages。

## 结构

```
src/
  data/site.ts            站点信息、导航、路由（改名字/邮箱/链接就在这里）
  data/publications.json  论文数据（从 Crossref 生成，可手工增补）
  data/cv.ts              简历数据（教育/经历/荣誉/服务）
  content/blog/           博客：每篇一个 .md，文件名即 URL
  components/             页头、Hero、论文列表、页脚
  pages/                  路由；en/ 下是英文版
public/                   静态资源
```

## 本地

```bash
pnpm install
pnpm dev        # http://localhost:4321/mhw/
pnpm build
```

## 加一篇博客

在 `src/content/blog/` 新建 `my-post.md`：

```md
---
title: 标题
date: 2026-12-01
updated: 2026-12-05        # 可选，显示"更新于"
summary: 一句话摘要（可选）
tags: [基因编辑]
lang: zh
draft: false
numbered: false           # 正文是"第 1 件事"这类序列时设为 true，章节号和目录编号会出现
---

正文……
```

加 `## 二级标题` 就会自动生成右侧目录、滚动高亮和顶部进度条；没有二级标题的短文自动退化成单栏。

## 部署

push 到 `main` 自动触发 Actions：安装依赖 → 构建 → 上传 → 发布。
首次需要在仓库 Settings → Pages → Source 选择 **GitHub Actions**。
