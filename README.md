# 머니노트 (MoneyNote)

생활금융·경제·지원제도를 공식 자료의 숫자로 정리하는 블로그입니다. 2027년 제도 변경, 세금, 지원금,
주거·대출, 보험, 자산관리를 다룹니다.

- Astro 5 정적 빌드 (`output: static`) — 서버 런타임 없이 Cloudflare Pages 같은 정적 호스팅에 그대로 올라갑니다.
- 글 23편 + 카드뉴스 이미지 230장이 함께 들어 있습니다.
- 애드센스 승인을 염두에 둔 `/about`, `/privacy`, `/contact`, `sitemap-index.xml`, `robots.txt`, `/rss.xml`, OpenGraph/JSON-LD 포함.

## 로컬에서 실행

Node.js 20 이상이 필요합니다.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ 에 정적 파일 생성
npm run preview  # 빌드 결과 미리보기
```

## 폴더 구조

```
src/
  content/posts/        글 1편 = 마크다운 1개 (01-..., 02-... 처럼 편 번호로 정렬)
  content.config.ts     글 frontmatter 스키마
  consts.ts             사이트 이름·연락처·카테고리 정의
  layouts/BaseLayout.astro   공통 헤더/푸터/메타태그
  components/           PostCard, AdSlot
  lib/                  글 정렬·날짜·관련글 유틸, 이미지 경로/표 감싸기 플러그인
  pages/                홈·전체글·카테고리·태그·소개·개인정보·문의·404·rss·robots
  styles/global.css     디자인 토큰과 전체 스타일
public/
  images/posts/{편번호}/01.png(표지), 02~10.webp(본문 카드)
  favicon.svg
```

## 글 추가하기

1. `src/content/posts/` 에 `20-새-글-슬러그.md` 파일을 만들고 아래 frontmatter를 채웁니다.

```markdown
---
title: "글 제목"
description: "검색 결과와 카드에 노출할 1~2문장 요약"
pubDate: 2026-12-14
episode: 20
category: "support"      # consts.ts 의 카테고리 키
tags: ["태그1", "태그2"]
cover: "/images/posts/20/01.png"
---

본문...
```

2. 카드뉴스 이미지를 `public/images/posts/20/` 에 넣습니다.
   - `01.png` — 표지(목록·OG 이미지에 쓰여 PNG 유지)
   - `02.webp` ~ `10.webp` — 본문 카드(용량을 줄이려고 WebP로 저장)
3. 본문에서 이미지가 들어갈 자리에 아래처럼 씁니다. `@@IMG@@` 는 빌드할 때 실제 이미지 주소로 바뀝니다.

```markdown
![카드 02](@@IMG@@/posts/20/02.webp)
```

## 배포 (Cloudflare Pages)

| 항목 | 값 |
| --- | --- |
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node version | 20 이상 |

환경변수(모두 선택):

| 변수 | 설명 |
| --- | --- |
| `SITE_URL` | 실제 도메인 (예: `https://moneynote.com`). canonical·OG·sitemap·RSS 주소에 쓰입니다. |
| `PUBLIC_IMAGE_BASE` | 이미지 주소 접두사. 기본 `/images`. R2로 옮기면 `https://img.example.com` 처럼 바꾸기만 하면 됩니다. |
| `PUBLIC_ADSENSE_CLIENT` | 애드센스 승인 후 `ca-pub-...` 값을 넣으면 광고 스크립트가 자동으로 삽입됩니다. |
| `PUBLIC_ADSENSE_SLOT` | 본문 하단 광고 단위 슬롯 번호. |

## 이미지 저장소를 R2로 옮길 때

1. `public/images/posts/` 를 R2 버킷에 같은 경로 구조로 업로드합니다.
2. Cloudflare Pages 환경변수에 `PUBLIC_IMAGE_BASE=https://<R2 공개 도메인>` 을 추가하고 다시 배포합니다.
3. 글 본문은 그대로 두어도 됩니다(`@@IMG@@` 접두사만 교체됨).
