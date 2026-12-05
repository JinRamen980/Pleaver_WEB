export type PostCategory = 'ADOPTION_REVIEW' | 'FOSTER_INFO' | 'FREE';

export type PostAuthor = {
  nickname: string;
  profileImageUrl: string;
  // 후원 시작 후 지난 일수 (D+N)
  sponsorDays: number;
};

export type PostComment = {
  id: string;
  author: PostAuthor;
  content: string;
  createdAtLabel: string;
  likeCount: number;
  replies?: PostComment[];
};

export type Post = {
  id: string;
  category: PostCategory;
  title: string;
  summary: string;
  paragraphs: string[];
  imageUrls: string[];
  tags: string[];
  author: PostAuthor;
  createdAtLabel: string;
  dateLabel: string;
  viewCount: number;
  likeCount: number;
  commentCount: number;
  comments: PostComment[];
};
