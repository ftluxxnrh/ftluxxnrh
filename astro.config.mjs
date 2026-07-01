import { defineConfig, fontProviders } from 'astro/config'; // 1. fontProviders 추가 임포트
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// https://astro.buicd C:\Users\seung\astro\ftluxxnrhld/config
export default defineConfig({
  site: 'https://example.com',
  integrations: [mdx(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    })
  },
  // 2. 블로그 템플릿이 사용하는 Atkinson 폰트 등록
  fonts: [
    {
      name: 'Atkinson Hyperlegible',
      cssVariable: '--font-atkinson',
      provider: fontProviders.google(),
    },
  ],
});