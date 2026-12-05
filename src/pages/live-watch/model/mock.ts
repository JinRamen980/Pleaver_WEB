// API 연동 전 퍼블리싱용 목데이터 (Figma 5-2 화면 내용)
export const MOCK_WATCH_LIVE = {
  title: '치즈의 낮잠 라이브',
  shelterName: '햇살 동물보호소',
  shelterImageUrl: '/images/sunny-shelter.jpg',
  imageUrl: '/images/cheese.jpg',
  startTime: '20:00',
  viewerCount: 1024,
  likeLabel: '2.4만',
  tags: ['치즈', '낮잠', '겨울담요'],
};

export type LiveChatMessage = {
  id: string;
  author: string;
  avatarUrl: string;
  content: string;
  // 보호소가 남긴 메시지는 강조한다
  isShelter?: boolean;
};

export const MOCK_LIVE_CHAT: LiveChatMessage[] = [
  { id: '1', author: '두부맘', avatarUrl: '/images/dubu.jpg', content: '치즈 숨소리 들려요 ㅠㅠ' },
  { id: '2', author: '보글이맘', avatarUrl: '/images/kongi.jpg', content: '치즈야 오늘도 푹 자!' },
  {
    id: '3',
    author: '햇살 동물보호소',
    avatarUrl: '/images/sunny-shelter.jpg',
    content: '담요는 멤버님들 후원으로 마련했어요. 고맙습니다!',
    isShelter: true,
  },
  { id: '4', author: 'nabi_love', avatarUrl: '/images/nabi.jpg', content: '담요 색 너무 예뻐요' },
  { id: '5', author: 'Mia', avatarUrl: '/images/ongi.jpg', content: 'So peaceful, love her' },
];

export type LiveReplay = {
  id: string;
  title: string;
  imageUrl: string;
  dateLabel: string;
};

export const MOCK_LIVE_REPLAYS: LiveReplay[] = [
  { id: 'kongi-bath', title: '콩이 첫 목욕', imageUrl: '/images/kongi.jpg', dateLabel: '12.01' },
  {
    id: 'halmi-birthday',
    title: '할미 생일파티',
    imageUrl: '/images/halmi.jpg',
    dateLabel: '11.27',
  },
  {
    id: 'mukmul-nails',
    title: '먹물 발톱 깎기',
    imageUrl: '/images/mukmul.jpg',
    dateLabel: '11.20',
  },
  {
    id: 'group-walk',
    title: '다같이 운동장 산책',
    imageUrl: '/images/dog-grass.jpg',
    dateLabel: '11.15',
  },
];
