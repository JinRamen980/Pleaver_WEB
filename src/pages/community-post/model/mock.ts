import type { PostAuthor } from '@/entities/post';

// API 연동 전 퍼블리싱용 댓글 목데이터 (Figma 7-2 화면 내용)
export type PostComment = {
  id: string;
  author: PostAuthor;
  content: string;
  timeLabel: string;
  likeCount: number;
  // 답글이면 들여쓴다
  isReply?: boolean;
};

export const MOCK_COMMENTS: PostComment[] = [
  {
    id: 'comment-1',
    author: { name: '보글이맘', avatarUrl: '/images/kongi.jpg', days: 100 },
    content: '할미 표정이 너무 편안해 보여요. 좋은 가족 만나서 다행이에요!',
    timeLabel: '1시간 전',
    likeCount: 12,
  },
  {
    id: 'comment-2',
    author: { name: '할미네집사', avatarUrl: '/images/ongi.jpg', days: 320 },
    content: '감사해요! 요즘 간식 달라고 조르는 게 일이에요 ㅎㅎ',
    timeLabel: '40분 전',
    likeCount: 5,
    isReply: true,
  },
];
