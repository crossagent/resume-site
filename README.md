# 周笑宇 · 独立产品与系统架构工作室（v3）

基于 **Astro 5 + Tailwind CSS v4** 构建的双端（移动端 + PC 端）自适应个人作品集网站，已移除旧版首屏 3D/360° 旋转与外部 CDN 依赖，全部字体、样式、图标与优化后图片均在构建期本地打包，支持极速首屏加载。

## 技术栈

- **框架**：Astro 5（纯静态生成 `output: 'static'`）
- **样式**：Tailwind CSS v4（`@tailwindcss/vite` 编译期打包）
- **字体与图标**：`@fontsource/inter`、`@fontsource/instrument-serif`、`@lucide/astro`（零外部运行时 CDN）
- **内容配置**：所有履历、案例、能力矩阵与实验模块集中维护在 `src/data/portfolio.ts`

## 本地开发命令

```bash
npm install
npm run dev       # 启动本地开发服务器
npm run build     # 生成生产静态文件至 dist/
npm run preview   # 本地预览生产构建产物
```

## Cloudflare Pages 部署配置（合并到 `main` 前必看）

将本分支合并至 `main` 前，请在 **Cloudflare Pages → `resume-site` → Settings → Build & deployments** 中将构建配置更新为：

- **Framework preset**：`Astro`
- **Build command**：`npm run build`
- **Build output directory**：`dist`
- **Node.js version**：`22`（仓库根目录已附 `.nvmrc` 自动声明）
