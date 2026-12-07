# 나의 웹콘텐츠 포트폴리오 (`26-w13-portfolio`)

> 이 README는 포트폴리오를 완성한 뒤, 3교시에 직접 채워 넣습니다.
> 실습 안내와 완성 기준은 [`guide.md`](./guide.md)를 참고하세요.

## 소개

4주차 기초 웹 페이지부터 12주차 클라이언트 사이드 보안 도구까지 한 학기 동안 만든 11개 결과물을 한눈에 볼 수 있는 **카드형 반응형 포트폴리오**입니다. 시스템 테마에 자동으로 반응하는 라이트·다크 모드와 키보드 접근성, 상세 회고 모달(`<dialog>`)을 일반 CSS만으로 구현했습니다.

## 배포 링크

- GitHub Pages 배포 URL: https://jjkjsjjkjsjjkjs-boop.github.io/26-w13-portfolio/

## Modern Web Guidance 활용

1. **참고한 가이드 이름(id)**:
   - `ui-components/card`
   - `css/css-layout` & `css/fluid-scaling`
   - `ui-components/dialog` & `ui-behaviors/prevent-page-scroll-under-modal-dialog`
   - `performance/optimize-image-priority` & `performance/defer-rendering-heavy-content`
   - `visual-design/dark-mode` & `visual-design/color`
   - `accessibility/accessibility`
2. **가이드 적용으로 달라진 점**:
   - **네이티브 `<dialog>`와 배경 스크롤 차단**: 스킬 없이 만들었다면 `div` 오버레이와 `useEffect` 키보드 이벤트·`body { overflow: hidden }`으로 모달을 직접 구현해 스크롤바 사라짐(레이아웃 흔들림)이나 포커스 이탈 문제가 생겼을 것입니다. 가이드에 따라 `<dialog>` + `showModal()`, `closedby="any"`(미지원 브라우저용 pointerdown/up 폴백 포함), `dialog:modal` / `dialog::backdrop`의 `overscroll-behavior: contain`을 적용해 깔끔하게 해결했습니다.
   - **CSS 레이아웃과 유동 타이포그래피**: 미디어 쿼리 분기점을 여러 개 적는 대신 `repeat(auto-fit, minmax(min(100%, 310px), 1fr))`, 카드 단위 `container: project-card / inline-size`, `clamp()` 기반 타이포그래피(`@supports (font-size: 1cqi)` 폴백 포함)를 적용해 화면 폭에 맞게 자연스럽게 적응하도록 구성했습니다.
   - **이미지 로딩 우선순위 & 렌더링 최적화**: 상단 첫 화면(LCP) 카드 2개에는 `fetchPriority="high"`를 적용하고 나머지 카드에는 `loading="lazy"`를 적용했으며, 첫 화면 아래 카드에는 `content-visibility: auto`와 `contain-intrinsic-size`를 함께 지정해 초기 렌더링 부담을 줄였습니다.
   - **시스템 다크 모드 & 강제 색상 대응**: `<meta name="color-scheme" content="light dark">`와 `light-dark()` 함수(`prefers-color-scheme` 폴백 포함), `@media (forced-colors: active)`를 적용해 별도 라이브러리나 FOUC 없이 OS 테마와 고대비 모드를 지원합니다.

## 결과물 점검 결과

11개 결과물 저장소와 배포 URL을 직접 점검한 결과 **10개는 정상 접속(HTTP 200)** 되어 스크린샷과 함께 연결했고, **1개는 미배포(404) 상태**여서 `projects.js`의 `url`을 비워 두고 화면에서 "준비 중"으로 표시했습니다.

- **정상 접속 (10개)**: `26-w04-calculator`, `26-w04-profilecard`, `26-w05-web-inline`, `26-w05-web-plan`, `26-w06-apple`, `26-w06-minesweeper`, `26-w09-diary`, `26-w10-weather`, `26-w11-mobile-otp`, `26-w12-password`
  - `26-w04-profilecard`는 초기 점검 시 `gh-pages` 브랜치가 푸시되지 않아 404였으나, 브랜치 푸시 및 Pages 설정을 완료해 정상 연결했습니다.
  - `26-w09-diary`는 Netlify 주소(`26-w09-diary1.netlify.app`)가 401 오류를 반환해 GitHub Pages 주소로 연결했으며, 화면 접속은 되지만 일기 조회 시 `TypeError: Failed to fetch`가 발생해 Supabase 프로젝트 일시정지(Paused) 여부 복구(Restore)가 필요합니다.
- **미배포 / 보완 필요 (1개 — "준비 중" 표시)**:
  - `26-w08-todo`: GitHub 원격 저장소의 `tailwind` 브랜치에는 `index.html`, `script.js`, `style.css`가 있으나 `dev` 브랜치에 병합되지 않았고 `gh-pages` 브랜치 및 Settings → Pages 설정이 없어 404가 발생합니다.

## 한 학기 회고

1. **가장 기억에 남는 결과물과 이유**:
   - 11주차 **모바일 OTP(`26-w11-mobile-otp`)** 가 가장 기억에 남습니다. RFC 6238 TOTP 표준에 따라 카운터를 8바이트 Big-Endian으로 변환하고 동적 절단(Dynamic Truncation) 연산을 구현했는데, 1비트만 어긋나도 스마트폰 Google Authenticator 앱과 6자리 번호가 달라지는 경험을 하며 보안 표준 규격을 정확히 준수하는 중요성을 깊이 체감했습니다.
2. **AI와 일하는 방식의 변화**:
   - 4주차에는 Gemini가 만들어 준 코드를 그대로 복사·붙여넣기 하며 구조를 파악하는 수준이었지만, 5~7주차에는 Copilot 인라인과 Plan 모드, PRD 문서를 통해 **계획을 먼저 세우고 구현을 검증하는 방식**을 익혔습니다. 10주차 이후 Antigravity IDE를 사용하면서는 구현 계획(Implementation Plan)을 검토하고 `crypto.getRandomValues()`나 k-익명성 같은 보안 체크포인트까지 함께 검증하는 협업 파트너로 활용 방식이 발전했습니다.
3. **4주차의 나와 지금의 나를 비교하면**:
   - 처음에는 `git commit`과 HTML·CSS·JS 파일 분리조차 낯설었지만, 지금은 React + Vite 프로젝트를 직접 구성하고, `.env`로 비밀 키를 보호하며, Web Crypto API로 브라우저 내부에서 안전하게 암호 연산을 수행하고, GitHub Pages와 Netlify로 직접 빌드·배포까지 할 수 있게 되었습니다.
4. **앞으로 포트폴리오에 추가하고 싶은 결과물**:
   - 현재 "준비 중"인 8주차 투두리스트 배포를 마무리해 채워 넣고, 앞으로는 BFF(Backend For Frontend) 프록시 서버를 직접 구축해 비밀 API 키를 안전하게 다루는 풀스택 보안 모니터링 프로젝트도 추가하고 싶습니다.
