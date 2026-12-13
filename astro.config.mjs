import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import remarkImageBase from './src/lib/remark-image-base.mjs';
import rehypeWrapTables from './src/lib/rehype-wrap-tables.mjs';

// 배포 주소. Cloudflare Pages 프로젝트 주소가 정해지면 SITE_URL 환경변수로 덮어씁니다.
const site = process.env.SITE_URL || 'https://moneynote.pages.dev';

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/tags/'),
    }),
  ],
  markdown: {
    remarkPlugins: [remarkImageBase],
    rehypePlugins: [rehypeWrapTables],
    shikiConfig: { theme: 'github-light', wrap: true },
  },
  build: {
    format: 'directory',
  },
  // 빌드 환경에 /etc/hosts가 없는 경우가 있어 localhost DNS 조회를 피합니다.
  server: {
    host: '127.0.0.1',
  },
});
