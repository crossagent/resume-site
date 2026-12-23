import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const githubPages = process.env.DEPLOY_TARGET === 'github-pages';

export default defineConfig({
  site: githubPages ? 'https://crossagent.github.io' : 'https://xstudiolab.top',
  base: githubPages ? '/resume-site' : '/',
  output: 'static',
  compressHTML: true,
  build: {
    inlineStylesheets: 'always',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
