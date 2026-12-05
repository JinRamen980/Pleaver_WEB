export type AnimalSpecies = 'dog' | 'cat' | 'etc';

export type Animal = {
  id: string;
  name: string;
  gender: '남아' | '여아';
  species: AnimalSpecies;
  breed: string;
  age: string;
  weight: string;
  shelterName: string;
  shelterImageUrl: string;
  // 카드에 보이는 지역 표기 (예: 햇살 동물보호소 · 서울)
  location: string;
  imageUrls: string[];
  // 안락사 D-day, 입소 일수 같은 강조 문구
  sticker?: string;
  urgent: boolean;
  intro: string;
  urgentNotice?: string;
  neutered: string;
  vaccinated: string;
  shelteredDays: number;
  traits: string[];
  shelterComment: string;
  shelterMeta: string;
};
