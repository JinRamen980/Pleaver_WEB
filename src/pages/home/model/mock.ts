// API 연동 전 퍼블리싱용 목데이터 (Figma 2-1 화면 내용)
export const MOCK_SPONSOR_SUMMARY = {
  nickname: '보글이맘',
  days: 100,
  shelterCount: 3,
  totalAmount: 120000,
  cheerCount: 248,
  newsCount: 3,
};

export type MyShelter = {
  id: string;
  name: string;
  imageUrl: string;
  // 새 소식이 있으면 테두리 강조
  hasNews: boolean;
};

export const MOCK_MY_SHELTERS: MyShelter[] = [
  { id: 'sunny', name: '햇살', imageUrl: '/images/sunny-shelter.jpg', hasNews: true },
  { id: 'goyang', name: '고양시센터', imageUrl: '/images/goyang.jpg', hasNews: true },
  { id: 'ongi', name: '온기', imageUrl: '/images/ongi.jpg', hasNews: false },
];

export type ShelterNews = {
  id: string;
  shelterName: string;
  imageUrl: string;
  content: string;
  timeLabel: string;
};

export const MOCK_TODAY_NEWS: ShelterNews[] = [
  {
    id: 'sunny',
    shelterName: '햇살 동물보호소',
    imageUrl: '/images/sunny-shelter.jpg',
    content: '#콩이 첫눈 맞으며 산책 다녀왔어요',
    timeLabel: '방금',
  },
  {
    id: 'goyang',
    shelterName: '고양시 동물보호센터',
    imageUrl: '/images/goyang.jpg',
    content: '#호박 새 캣타워 첫 시승 완료!',
    timeLabel: '1시간 전',
  },
];

export type AdoptAnimal = {
  id: string;
  name: string;
  gender: '남아' | '여아';
  description: string;
  location: string;
  imageUrl: string;
  sticker?: string;
};

export const MOCK_ADOPT_ANIMALS: AdoptAnimal[] = [
  {
    id: 'kongi',
    name: '콩이',
    gender: '남아',
    description: '믹스견 · 2살',
    location: '햇살 동물보호소 · 서울',
    imageUrl: '/images/kongi.jpg',
    sticker: '안락사 D-3',
  },
  {
    id: 'halmi',
    name: '할미',
    gender: '여아',
    description: '믹스견 · 11살',
    location: '온기 보호소 · 인천',
    imageUrl: '/images/halmi.jpg',
    sticker: '안락사 D-7',
  },
  {
    id: 'mukmul',
    name: '먹물',
    gender: '남아',
    description: '코숏 · 4살',
    location: '바다쉼터 · 부산',
    imageUrl: '/images/mukmul.jpg',
    sticker: '입소 380일',
  },
  {
    id: 'somi',
    name: '솜이',
    gender: '여아',
    description: '코숏 · 3개월',
    location: '고양시 동물보호센터',
    imageUrl: '/images/somi.jpg',
  },
  {
    id: 'dubu',
    name: '두부',
    gender: '남아',
    description: '믹스견 · 1살',
    location: '햇살 동물보호소 · 서울',
    imageUrl: '/images/dubu.jpg',
  },
];
