import type { CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export function sortByDate(posts: Post[]): Post[] {
  return [...posts].sort((a, b) => {
    const diff = b.data.pubDate.getTime() - a.data.pubDate.getTime();
    if (diff !== 0) return diff;
    return (b.data.episode ?? 0) - (a.data.episode ?? 0);
  });
}

export function formatDate(date: Date): string {
  return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일`;
}

export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** 한국어 본문 기준 분당 약 500자로 계산합니다. */
export function readingMinutes(body: string | undefined): number {
  const chars = (body ?? '').replace(/\s+/g, '').length;
  return Math.max(1, Math.round(chars / 500));
}

export function relatedPosts(posts: Post[], current: Post, limit = 3): Post[] {
  const sameCategory = posts.filter(
    (p) => p.id !== current.id && p.data.category === current.data.category,
  );
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit);
  const others = posts.filter(
    (p) => p.id !== current.id && p.data.category !== current.data.category,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function neighbours(posts: Post[], current: Post) {
  const index = posts.findIndex((p) => p.id === current.id);
  return {
    newer: index > 0 ? posts[index - 1] : undefined,
    older: index >= 0 && index < posts.length - 1 ? posts[index + 1] : undefined,
  };
}
