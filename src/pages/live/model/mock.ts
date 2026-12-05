// API 연동 전 퍼블리싱용 목데이터 (Figma 5-1 화면 내용)
export type OnAirLive = {
  id: string;
  title: string;
  shelterName: string;
  shelterImageUrl: string;
  imageUrl: string;
  viewerCount: number;
  // 방송 시작 후 지난 시간(분)
  minutes: number;
};

export const MOCK_FEATURED_LIVE: OnAirLive = {
  id: 'cheese-nap',
  title: '치즈의 낮잠 라이브',
  shelterName: '햇살 동물보호소',
  shelterImageUrl: '/images/sunny-shelter.jpg',
  imageUrl: '/images/cheese.jpg',
  viewerCount: 1024,
  minutes: 32,
};

export const MOCK_ON_AIR_LIVES: OnAirLive[] = [
  {
    id: 'hobak-cat-tower',
    title: '호박이 캣타워 정복기',
    shelterName: '고양시 동물보호센터',
    shelterImageUrl: '/images/goyang.jpg',
    imageUrl: '/images/goyang.jpg',
    viewerCount: 812,
    minutes: 15,
  },
  {
    id: 'playground-walk',
    title: '운동장 산책 같이 해요',
    shelterName: '온기 보호소',
    shelterImageUrl: '/images/ongi.jpg',
    imageUrl: '/images/dog-grass.jpg',
    viewerCount: 356,
    minutes: 8,
  },
];

export type ScheduledLive = {
  id: string;
  title: string;
  shelterName: string;
  imageUrl: string;
  timeLabel: string;
};

export const MOCK_SCHEDULED_LIVES: ScheduledLive[] = [
  {
    id: 'kongi-bath',
    title: '콩이 첫 목욕 도전',
    shelterName: '햇살 동물보호소',
    imageUrl: '/images/kongi.jpg',
    timeLabel: '오늘 21:00',
  },
  {
    id: 'halmi-birthday',
    title: '할미 생일 파티',
    shelterName: '온기 보호소',
    imageUrl: '/images/halmi.jpg',
    timeLabel: '내일 19:00',
  },
  {
    id: 'kitten-vaccine',
    title: '아기 고양이 첫 접종',
    shelterName: '냥이네 작은집',
    imageUrl: '/images/kitten-vaccine.jpg',
    timeLabel: '12.07 14:00',
  },
  {
    id: 'beach-walk',
    title: '바닷가 산책 라이브',
    shelterName: '바다쉼터',
    imageUrl: '/images/beach-dog.jpg',
    timeLabel: '12.08 11:00',
  },
];
