import { useSyncExternalStore } from 'react';
import type { CreatePostInput, Post } from './types';

// 서버 커뮤니티 API가 나오기 전까지 게시글을 브라우저(localStorage)에 저장한다.
// API 연동 때 이 파일을 TanStack Query 조회·변경 훅으로 교체한다.
const STORAGE_KEY = 'pleaver.community.posts';
const ANONYMOUS_AUTHOR = '익명 후원자';

const SEED_POSTS: Post[] = [
  {
    id: 'seed-1',
    title: '할미가 우리 집에 온 지 한 달이 됐어요',
    content:
      '온기 보호소 채팅에서 처음 할미 소식을 봤어요. 11살이라 입양 문의가 한 번도 없었다는 말에 마음이 쓰였는데, 벌써 한 달이 지났네요.\n\n처음 일주일은 구석에서 잘 나오지 않았지만, 지금은 소파 한가운데가 자기 자리예요. 노견 입양 고민하시는 분들, 조금만 기다려 주면 정말 다정한 아이들이에요.',
    authorName: '할미네집사',
    createdAt: '2026-12-04T09:00:00+09:00',
  },
  {
    id: 'seed-2',
    title: '나비 입양 상담 다녀왔어요 (준비물 공유)',
    content:
      '고양시 센터 상담은 30분 정도 걸렸어요. 집 사진, 가족 동의서 미리 챙겨가면 훨씬 빨라요!',
    authorName: '치즈집사',
    createdAt: '2026-12-03T18:30:00+09:00',
  },
  {
    id: 'seed-3',
    title: '겁 많던 두부가 처음으로 꼬리를 흔들었어요',
    content: '입양 3주차, 드디어 산책 줄을 보고 꼬리를 흔들어요. 기다려 주면 꼭 마음을 열어줘요.',
    authorName: '두부맘',
    createdAt: '2026-12-02T12:10:00+09:00',
  },
];

const listeners = new Set<() => void>();
let cachedRaw: string | null | undefined;
let cachedPosts: Post[] = SEED_POSTS;

function isPostList(value: unknown): value is Post[] {
  return Array.isArray(value) && value.every((item) => typeof item?.id === 'string');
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

export function createPost({ title, content }: CreatePostInput): Post {
  const post: Post = {
    id: crypto.randomUUID(),
    title: title.trim(),
    content: content.trim(),
    authorName: ANONYMOUS_AUTHOR,
    createdAt: new Date().toISOString(),
  };

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify([post, ...readPosts()]));
  listeners.forEach((listener) => listener());
  return post;
}
