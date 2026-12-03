# pages (비어 있어야 함)

Next.js는 `app/`과 `pages/`를 같은 폴더에서 찾는다. 이 폴더가 없으면 FSD의 `src/pages`를 Pages Router로 인식해
"`pages` and `app` directories should be under the same folder" 오류가 난다.
라우트는 `app/`에만 만들고, 이 폴더에는 아무 페이지도 추가하지 말 것.
