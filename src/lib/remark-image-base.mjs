import { visit } from 'unist-util-visit';

/**
 * 본문 이미지 경로의 `@@IMG@@` 접두사를 실제 이미지 주소로 바꿉니다.
 * 지금은 사이트에 함께 배포하는 /images 를 쓰고, 나중에 Cloudflare R2로 옮기면
 * PUBLIC_IMAGE_BASE=https://img.example.com 처럼 환경변수만 바꾸면 됩니다.
 */
const BASE = (process.env.PUBLIC_IMAGE_BASE || '/images').replace(/\/+$/, '');

export default function remarkImageBase() {
  return (tree) => {
    visit(tree, 'image', (node) => {
      if (typeof node.url === 'string' && node.url.startsWith('@@IMG@@')) {
        node.url = BASE + node.url.slice('@@IMG@@'.length);
        node.data = { ...(node.data || {}), hProperties: { loading: 'lazy', decoding: 'async' } };
      }
    });
  };
}
