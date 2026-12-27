import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const githubPages = process.env.DEPLOY_TARGET === 'github-pages';
const prefix = githubPages ? '/resume-site' : '';

export default defineConfig({
  site: githubPages ? 'https://crossagent.github.io' : 'https://xstudiolab.top',
  base: prefix || '/',
  output: 'static',
  redirects: {
    '/nano-studio': `${prefix}/#nano-studio`,
    '/en/nano-studio': `${prefix}/en/#nano-studio`,
  },
  compressHTML: true,
  build: {
    inlineStylesheets: 'always',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
