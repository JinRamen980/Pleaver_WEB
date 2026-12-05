// API·소켓 연동 전 퍼블리싱용 목데이터 (Figma 4-1 화면 내용)
export type ChatRoomSummary = {
  id: string;
  shelterName: string;
  imageUrl: string;
  lastMessage: string;
  timeLabel: string;
  unreadCount: number;
};

export type ChatMessage =
  | {
      id: string;
      type: 'SHELTER_TEXT';
      content: string;
      tags: string[];
      quote?: string;
      timeLabel: string;
    }
  | { id: string; type: 'SHELTER_IMAGES'; imageUrls: string[]; timeLabel: string }
  | { id: string; type: 'MY_REPLY'; content: string; replyIndex: number; timeLabel: string };

export type TodayAnimal = {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
};

export const MAX_REPLY_COUNT = 5;
export const MAX_REPLY_LENGTH = 100;

export const MOCK_CHAT_ROOMS: ChatRoomSummary[] = [
  {
    id: 'sunny',
    shelterName: '햇살 동물보호소',
    imageUrl: '/images/sunny-shelter.jpg',
    lastMessage: '#콩이 첫눈 산책 다녀왔어요',
    timeLabel: '방금',
    unreadCount: 2,
  },
  {
    id: 'goyang',
    shelterName: '고양시 동물보호센터',
    imageUrl: '/images/goyang.jpg',
    lastMessage: '#호박 캣타워 시승 완료',
    timeLabel: '1시간 전',
    unreadCount: 1,
  },
  {
    id: 'ongi',
    shelterName: '온기 보호소',
    imageUrl: '/images/ongi.jpg',
    lastMessage: '겨울 담요 도착했어요',
    timeLabel: '어제',
    unreadCount: 0,
  },
];

export const MOCK_ACTIVE_ROOM = {
  ...MOCK_CHAT_ROOMS[0],
  memberCount: 1203,
  mySponsorDays: 100,
  dateLabel: '12월 4일 금요일',
  usedReplyCount: 2,
};

export const MOCK_MESSAGES: ChatMessage[] = [
  {
    id: 'm1',
    type: 'SHELTER_TEXT',
    content: '보글이맘님! 오늘 서울에 첫눈이 왔어요. 콩이가 눈밭에서 한참을 뒹굴었답니다',
    tags: ['콩이', '첫눈산책'],
    timeLabel: '오전 10:12',
  },
  {
    id: 'm2',
    type: 'SHELTER_IMAGES',
    imageUrls: ['/images/kongi.jpg', '/images/dog-grass.jpg'],
    timeLabel: '오전 10:12',
  },
  {
    id: 'm3',
    type: 'MY_REPLY',
    content: '콩아 눈 맞으니까 좋았어? 감기 조심해!',
    replyIndex: 2,
    timeLabel: '오전 10:20',
  },
  {
    id: 'm4',
    type: 'SHELTER_TEXT',
    content: '걱정 마세요! 산책 후엔 따뜻한 수건으로 꼼꼼히 말려줬어요.',
    quote: '익명의 멤버 · 콩아 감기 조심해!',
    tags: ['콩이'],
    timeLabel: '오전 10:31',
  },
];

export const MOCK_TODAY_ANIMALS: TodayAnimal[] = [
  { id: 'kongi', name: '콩이', description: '믹스견 · 2살', imageUrl: '/images/kongi.jpg' },
  { id: 'halmi', name: '할미', description: '믹스견 · 11살', imageUrl: '/images/halmi.jpg' },
];
