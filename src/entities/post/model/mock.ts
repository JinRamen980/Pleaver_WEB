import type { Post, PostAuthor } from './types';

// API 연동 전 퍼블리싱용 목데이터 (Figma 7-1·7-2 화면 내용)
const HALMI_PARENT: PostAuthor = {
  nickname: '할미네집사',
  profileImageUrl: '/images/ongi.jpg',
  sponsorDays: 320,
};

const BOGLE_MOM: PostAuthor = {
  nickname: '보글이맘',
  profileImageUrl: '/images/kongi.jpg',
  sponsorDays: 100,
};

export const MOCK_POSTS: Post[] = [
  {
    id: '1',
    category: 'ADOPTION_REVIEW',
    title: '할미가 우리 집에 온 지 한 달이 됐어요',
    summary:
      '온기 보호소 채팅에서 처음 소식을 보고 반해서 입양했어요. 처음엔 구석에만 있더니 이제는 소파 한가운데가 자기 자리래요.',
    paragraphs: [
      '온기 보호소 채팅에서 처음 할미 소식을 봤어요. 11살이라 입양 문의가 한 번도 없었다는 말에 마음이 쓰였는데, 벌써 한 달이 지났네요.',
      '처음 일주일은 구석에서 잘 나오지 않았지만, 지금은 소파 한가운데가 자기 자리예요. 산책도 천천히 20분씩 함께 하고 있어요. 노견 입양 고민하시는 분들, 조금만 기다려 주면 정말 다정한 아이들이에요.',
    ],
    imageUrls: ['/images/halmi.jpg', '/images/dog-grass.jpg'],
    tags: ['노견입양', '입양후기', '온기보호소'],
    author: HALMI_PARENT,
    createdAtLabel: '3시간 전',
    dateLabel: '12월 4일',
    viewCount: 1204,
    likeCount: 128,
    commentCount: 24,
    comments: [
      {
        id: 'c1',
        author: BOGLE_MOM,
        content: '할미 표정이 너무 편안해 보여요. 좋은 가족 만나서 다행이에요!',
        createdAtLabel: '1시간 전',
        likeCount: 12,
        replies: [
          {
            id: 'c1-1',
            author: HALMI_PARENT,
            content: '감사해요! 요즘 간식 달라고 조르는 게 일이에요 ㅎㅎ',
            createdAtLabel: '40분 전',
            likeCount: 5,
          },
        ],
      },
    ],
  },
  {
    id: '2',
    category: 'ADOPTION_REVIEW',
    title: '나비 입양 상담 다녀왔어요 (준비물 공유)',
    summary:
      '고양시 센터 상담은 30분 정도 걸렸어요. 집 사진, 가족 동의서 미리 챙겨가면 훨씬 빨라요!',
    paragraphs: [
      '고양시 센터 상담은 30분 정도 걸렸어요. 집 사진, 가족 동의서 미리 챙겨가면 훨씬 빨라요!',
    ],
    imageUrls: ['/images/nabi.jpg'],
    tags: ['입양준비물'],
    author: { nickname: '치즈집사', profileImageUrl: '/images/goyang.jpg', sponsorDays: 150 },
    createdAtLabel: '어제',
    dateLabel: '12월 3일',
    viewCount: 640,
    likeCount: 86,
    commentCount: 17,
    comments: [],
  },
  {
    id: '3',
    category: 'ADOPTION_REVIEW',
    title: '겁 많던 두부가 처음으로 꼬리를 흔들었어요',
    summary: '입양 3주차, 드디어 산책 줄을 보고 꼬리를 흔들어요. 기다려 주면 꼭 마음을 열어줘요.',
    paragraphs: [
      '입양 3주차, 드디어 산책 줄을 보고 꼬리를 흔들어요. 기다려 주면 꼭 마음을 열어줘요.',
    ],
    imageUrls: ['/images/dubu.jpg'],
    tags: ['첫산책'],
    author: { nickname: '두부맘', profileImageUrl: '/images/dubu.jpg', sponsorDays: 45 },
    createdAtLabel: '2일 전',
    dateLabel: '12월 2일',
    viewCount: 980,
    likeCount: 203,
    commentCount: 31,
    comments: [],
  },
  {
    id: '4',
    category: 'ADOPTION_REVIEW',
    title: '임보 끝나고 입양까지 결정한 이야기',
    summary: '2주만 맡기로 했던 솜이랑 결국 가족이 됐어요. 임보 고민 중이신 분들께 도움이 되길.',
    paragraphs: [
      '2주만 맡기로 했던 솜이랑 결국 가족이 됐어요. 임보 고민 중이신 분들께 도움이 되길.',
    ],
    imageUrls: ['/images/somi.jpg'],
    tags: ['임보일기'],
    author: { nickname: '솜이언니', profileImageUrl: '/images/somi.jpg', sponsorDays: 90 },
    createdAtLabel: '3일 전',
    dateLabel: '12월 1일',
    viewCount: 512,
    likeCount: 64,
    commentCount: 12,
    comments: [],
  },
];

export const MOCK_POPULAR_TAGS = [
  '입양후기',
  '노견입양',
  '첫산책',
  '임보일기',
  '입양준비물',
  '고양이합사',
];

export function getMockPost(postId: string): Post | undefined {
  return MOCK_POSTS.find((post) => post.id === postId);
}
