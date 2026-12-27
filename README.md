# 周笑宇 · 个人作品集网站（中英文双版 / v3）

基于 **Astro 5 + Tailwind CSS v4** 构建的双端（移动端 + PC 端）自适应中英文双语个人作品集网站。全部字体、样式、图标与优化后图片均在构建期本地打包，零外部运行时 CDN 依赖，支持极速首屏加载。

## AI 作品集的双主线与中英文双版结构

- **中文版（默认）**：
  - `/`：AI 作品集总览，明确按两条主线展开——**Part 01 已在组织中使用**（配表 Agent、知识库与 Bug 自动归因 + 落地方法论与工具链原则）与 **Part 02 个人独立研究**（**CausalStage — AI 真人秀的 UGC 框架** & **Nano Studio — 操作 Agent 的通用工作流框架** + 实践成果入口）。
  - `/#nano-studio`：首页的 Nano Studio 区块包含三张概念图、两张可放大的脱敏工作台截图和需要密码的工作台入口。旧详情页地址跳转到该区块。
  - `/practice/`：三个真实实践时间线——影视镜头自检修正、数字人「头模空间对齐」136 编号锚点人机协同界面、CausalStage 在 UE 5 中的 5 轮实机迭代与前后对照。
- **English Version**：
  - `/en/`、`/en/#nano-studio`、`/en/practice/`：与中文版逐页镜像，顶部导航栏支持一键在当前页面无损切换 `EN` / `中文`，并自带 `canonical` 与 `hreflang` 标记。

两个部署目标（Cloudflare Pages 正式站 `/` 与 GitHub Pages 备用站 `/resume-site/`）使用同一源码、自动适配 `base`。

## 技术栈

- **框架**：Astro 5（纯静态生成 `output: 'static'`）
- **样式**：Tailwind CSS v4（`@tailwindcss/vite` 编译期打包）
- **字体与图标**：`@fontsource/instrument-serif`、`@lucide/astro`（零外部运行时 CDN）
- **双语内容**：结构化履历、案例、工具链矩阵集中维护在 `src/data/portfolio.ts`

## 本地开发命令

```bash
npm install
npm run dev       # 启动本地开发服务器
npm run build     # 生成生产静态文件至 dist/
npm run preview   # 本地预览生产构建产物
```

## 部署配置

- **Cloudflare Pages 正式站**：`https://xstudiolab.top/`（`npm run build`，输出目录 `dist`，Node `22`）。
- **GitHub Pages 备用站**：`https://crossagent.github.io/resume-site/`（由 `.github/workflows/deploy-github-pages.yml` 设置 `DEPLOY_TARGET=github-pages` 构建）。
