export type Post = {
  id: string;
  title: string;
  content: string;
  authorName: string;
  // ISO 8601
  createdAt: string;
};

export type CreatePostInput = Pick<Post, 'title' | 'content'>;
