export const POST_CATEGORIES = ['adoption', 'foster', 'free'] as const;

export type PostCategory = (typeof POST_CATEGORIES)[number];

export type PostAuthor = {
  name: string;
  avatarUrl: string;
  // 후원한 지 며칠째인지 (D+N)
  days: number;
};

export type Post = {
  id: string;
  category: PostCategory;
  title: string;
  content: string;
  author: PostAuthor;
  imageUrls: string[];
  tags: string[];
  likeCount: number;
  commentCount: number;
  viewCount: number;
  // ISO 8601
  createdAt: string;
  // 목록에 보여 줄 상대 시간 (API 연동 전 목업 값)
  timeLabel: string;
};

export type CreatePostInput = Pick<Post, 'category' | 'title' | 'content' | 'imageUrls' | 'tags'>;
