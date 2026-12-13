import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL('sitemap-index.xml', site ?? 'https://moneynote.pages.dev').href;
  const body = [
    'User-agent: *',
    'Allow: /',
    '',
    '# 광고 크롤러',
    'User-agent: Mediapartners-Google',
    'Allow: /',
    '',
    `Sitemap: ${sitemap}`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
