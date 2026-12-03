import fsd from '@feature-sliced/steiger-plugin';
import { defineConfig } from 'steiger';

export default defineConfig([
  ...fsd.configs.recommended,
  {
    // src/core = FSD app 레이어 (Next.js의 app/ 라우트 폴더와 이름이 겹쳐 변경)
    // 초기 세팅 단계라 아직 쓰이지 않는 shared 모듈이 있어 경고를 끈다
    rules: { 'fsd/insignificant-slice': 'off' },
  },
]);
