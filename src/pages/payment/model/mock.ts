// API 연동 전 퍼블리싱용 목데이터 (Figma 3-2 화면 내용)
export const MOCK_SHELTER = {
  name: '햇살 동물보호소',
  shortName: '햇살',
  imageUrl: '/images/sunny-shelter.jpg',
  region: '서울 마포구',
  memberCount: 1203,
  animalCount: 42,
};

export const MEMBERSHIP_PLANS = [5000, 10000, 20000, 30000] as const;
export const POPULAR_PLAN = 10000;

// 결제 수수료·운영비를 뺀 뒤 보호소에 전달되는 비율 (목업 값)
export const DELIVERY_RATE = 0.6046;

// 결제 연동 전이라 실제로는 0원이 결제된다
export const CHARGED_AMOUNT = 0;
