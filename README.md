# 周笑宇 · 独立产品与系统架构工作室（v3）

基于 **Astro 5 + Tailwind CSS v4** 构建的双端（移动端 + PC 端）自适应个人作品集网站，已移除旧版首屏 3D/360° 旋转与外部 CDN 依赖，全部字体、样式、图标与优化后图片均在构建期本地打包，支持极速首屏加载。

## 作品集的三页结构

- `/`：职业简介、已验证的商业案例（完整证据可展开）、核心研发理念、技术策划职能及工具链思路、独立研发入口。
- `/nano-studio/`：Nano Studio 理念与核心生产机制。
- `/practice/`：以真实时间线呈现影视 Checkpoint 和 CausalStage 制作、检测、修正、复验及经验沉淀；附原始候选、同帧实机前后对照与当前边界。

三页使用真实静态路由和共享导航，在手机上直接展示三个页面入口。两个部署目标使用同一源码、不同 base。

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

## GitHub Pages 备用站部署

正式站仍由 Cloudflare Pages 从 `main` 自动构建，默认执行 `npm run build`，根路径不变。GitHub Pages 备用站使用 `.github/workflows/deploy-github-pages.yml`，在 Actions 中设置 `DEPLOY_TARGET=github-pages`，由同一份 Astro 源码构建至 `dist/`，并将资源路径适配到 `/resume-site/`。

- GitHub 仓库 Settings → Pages → Build and deployment → Source 选择 **GitHub Actions**。不再使用从 main 分支直接运行旧的 Jekyll 构建。
- 备用地址：https://crossagent.github.io/resume-site/
- 正式地址：https://xstudiolab.top/，此流程不修改 DNS 或 Cloudflare 设置。
- 本地验证备用站构建：`DEPLOY_TARGET=github-pages npm run build`。PowerShell：`$env:DEPLOY_TARGET='github-pages'; npm run build; Remove-Item Env:DEPLOY_TARGET`。
- 两个环境均使用仓库锁定的 Node 版本和 npm lockfile。正式站仍是搜索引擎 canonical。
