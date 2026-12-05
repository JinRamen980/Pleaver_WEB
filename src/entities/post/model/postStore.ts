import { useSyncExternalStore } from 'react';
import type { CreatePostInput, Post, PostAuthor } from './types';

// 서버 커뮤니티 API가 나오기 전까지 게시글을 브라우저(localStorage)에 저장한다.
// API 연동 때 이 파일을 TanStack Query 조회·변경 훅으로 교체한다.
const STORAGE_KEY = 'pleaver.community.posts.v2';

// 로그인 연동 전이라 글쓴이는 목업 사용자로 고정
export const CURRENT_USER: PostAuthor = {
  name: '보글이맘',
  avatarUrl: '/images/kongi.jpg',
  days: 100,
};

const SEED_POSTS: Post[] = [
  {
    id: 'seed-1',
    category: 'adoption',
    title: '할미가 우리 집에 온 지 한 달이 됐어요',
    content:
      '온기 보호소 라이브에서 처음 할미를 봤어요. 11살이라 입양 문의가 한 번도 없었다는 말에 마음이 쓰였는데, 벌써 한 달이 지났네요.\n\n처음 일주일은 구석에서 잘 나오지 않았지만, 지금은 소파 한가운데가 자기 자리예요. 산책도 천천히 20분씩 함께 하고 있어요. 노견 입양 고민하시는 분들, 조금만 기다려 주면 정말 다정한 아이들이에요.',
    author: { name: '할미네집사', avatarUrl: '/images/ongi.jpg', days: 320 },
    imageUrls: ['/images/halmi.jpg', '/images/dog-grass.jpg'],
    tags: ['노견입양', '입양후기', '온기보호소'],
    likeCount: 128,
    commentCount: 24,
    viewCount: 1204,
    createdAt: '2026-12-04T09:00:00+09:00',
    timeLabel: '3시간 전',
  },
  {
    id: 'seed-2',
    category: 'adoption',
    title: '나비 입양 상담 다녀왔어요 (준비물 공유)',
    content:
      '고양시 센터 상담은 30분 정도 걸렸어요. 집 사진, 가족 동의서 미리 챙겨가면 훨씬 빨라요!',
    author: { name: '치즈집사', avatarUrl: '/images/goyang.jpg', days: 150 },
    imageUrls: ['/images/nabi.jpg'],
    tags: ['입양준비물'],
    likeCount: 86,
    commentCount: 17,
    viewCount: 642,
    createdAt: '2026-12-03T18:30:00+09:00',
    timeLabel: '어제',
  },
  {
    id: 'seed-3',
    category: 'adoption',
    title: '겁 많던 두부가 처음으로 꼬리를 흔들었어요',
    content: '입양 3주차, 드디어 산책 줄을 보고 꼬리를 흔들어요. 기다려 주면 꼭 마음을 열어줘요.',
    author: { name: '두부맘', avatarUrl: '/images/dubu.jpg', days: 45 },
    imageUrls: ['/images/dubu.jpg'],
    tags: ['첫산책'],
    likeCount: 203,
    commentCount: 31,
    viewCount: 1530,
    createdAt: '2026-12-02T12:10:00+09:00',
    timeLabel: '2일 전',
  },
  {
    id: 'seed-4',
    category: 'adoption',
    title: '임보 끝나고 입양까지 결정한 이야기',
    content: '2주만 맡기로 했던 솜이랑 결국 가족이 됐어요. 임보 고민 중이신 분들께 도움이 되길.',
    author: { name: '솜이언니', avatarUrl: '/images/somi.jpg', days: 90 },
    imageUrls: ['/images/somi.jpg'],
    tags: ['임보일기'],
    likeCount: 64,
    commentCount: 12,
    viewCount: 410,
    createdAt: '2026-12-01T20:00:00+09:00',
    timeLabel: '3일 전',
  },
];

const listeners = new Set<() => void>();
let cachedRaw: string | null | undefined;
let cachedPosts: Post[] = SEED_POSTS;

function isPostList(value: unknown): value is Post[] {
  return (
    Array.isArray(value) &&
    value.every((item) => typeof item?.id === 'string' && typeof item?.author === 'object')
  );
}

// useSyncExternalStore는 같은 값이면 같은 참조를 돌려받아야 해서 원문 문자열 기준으로 캐시한다
function readPosts(): Post[] {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (raw === cachedRaw) return cachedPosts;

  cachedRaw = raw;
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : null;
    cachedPosts = isPostList(parsed) ? parsed : SEED_POSTS;
  } catch {
    cachedPosts = SEED_POSTS;
  }
  return cachedPosts;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // 다른 탭에서 쓴 글도 반영
  window.addEventListener('storage', listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', listener);
  };
}

const getServerSnapshot = () => SEED_POSTS;

export function usePosts(): Post[] {
  return useSyncExternalStore(subscribe, readPosts, getServerSnapshot);
}

export function usePost(postId: string): Post | undefined {
  return usePosts().find((post) => post.id === postId);
}

export function createPost({ category, title, content, imageUrls, tags }: CreatePostInput): Post {
  const post: Post = {
    id: crypto.randomUUID(),
    category,
    title: title.trim(),
    content: content.trim(),
    author: CURRENT_USER,
    imageUrls,
    tags,
    likeCount: 0,
    commentCount: 0,
    viewCount: 0,
    createdAt: new Date().toISOString(),
    timeLabel: '방금',
  };

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify([post, ...readPosts()]));
  listeners.forEach((listener) => listener());
  return post;
}
