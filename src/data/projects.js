// 📁 포트폴리오 데이터 — 1교시에 직접 채웁니다.
// 화면(App.jsx)은 이 데이터를 읽어서 그립니다. 내용은 여기서, 모양은 화면 코드에서!
//
// - url:     내 배포 사이트 주소 (GitHub Pages 또는 Netlify) — 직접 접속해서 열리는지 확인한 주소만!
// - code:    내 Fork 저장소 주소 (https://github.com/<내아이디>/<저장소이름>)
// - summary: 이 결과물이 무엇인지 한 줄
// - learned: 이 결과물로 배운 점 한 줄 (그 주차 README 회고를 참고하세요)
// - image:   public/screenshots/ 에 넣은 스크린샷 파일 이름 (예: 'w04-calculator.png')

export const profile = {
  name: '김준수',
  intro: '사이버보안과 웹 개발을 공부하며 보안 기술과 AI 활용 역량을 키우고 있습니다.',
  github: 'https://github.com/jjkjsjjkjsjjkjs-boop',
}

export const projects = [
  {
    week: 4, title: '계산기', repo: '26-w04-calculator',
    tools: ['Gemini', 'GitHub Pages'],
    url: 'https://jjkjsjjkjsjjkjs-boop.github.io/26-w04-calculator/',
    code: 'https://github.com/jjkjsjjkjsjjkjs-boop/26-w04-calculator',
    summary: 'HTML, CSS, JavaScript를 분리해 구성한 기본 사칙연산 웹 계산기',
    learned: 'Gemini로 코드를 생성하고 GitHub Pages로 처음 배포하는 전체 흐름을 익혔습니다.',
    image: 'w04-calculator.png',
  },
  {
    week: 4, title: '반응형 프로필 카드', repo: '26-w04-profilecard',
    tools: ['Gemini', 'GitHub Pages'],
    url: 'https://jjkjsjjkjsjjkjs-boop.github.io/26-w04-profilecard/',
    code: 'https://github.com/jjkjsjjkjsjjkjs-boop/26-w04-profilecard',
    summary: '프로필 이미지, 한 줄 소개, SNS 링크, 응원하기 버튼을 담은 반응형 프로필 카드',
    learned: 'AI가 만든 HTML·CSS·JS 코드를 직접 읽어 보고 수정하며 GitHub Pages 배포까지 완료했습니다.',
    image: 'w04-profilecard.png',
  },
  {
    week: 5, title: '보안회사 웹사이트 (인라인 생성)', repo: '26-w05-web-inline',
    tools: ['Copilot 인라인', 'GitHub Pages'],
    url: 'https://jjkjsjjkjsjjkjs-boop.github.io/26-w05-web-inline/',
    code: 'https://github.com/jjkjsjjkjsjjkjs-boop/26-w05-web-inline',
    summary: 'Copilot 인라인 생성으로 섹션별 HTML·CSS를 순차 작성한 보안회사 소개 페이지',
    learned: '섹션마다 인라인 제안으로 빠르게 코드를 만들고 바로 스타일을 입히는 흐름을 경험했습니다.',
    image: 'w05-web-inline.png',
  },
  {
    week: 5, title: '보안회사 웹사이트 (Plan 모드)', repo: '26-w05-web-plan',
    tools: ['Copilot Plan 모드', 'GitHub Pages'],
    url: 'https://jjkjsjjkjsjjkjs-boop.github.io/26-w05-web-plan/',
    code: 'https://github.com/jjkjsjjkjsjjkjs-boop/26-w05-web-plan',
    summary: 'Plan 모드로 전체 설계를 먼저 세운 뒤 Agent로 구현한 보안회사 원페이지 사이트',
    learned: '코드를 바로 짜기보다 계획을 먼저 세우고 실행하면 전체 디자인 완성도와 일관성이 크게 높아짐을 배웠습니다.',
    image: 'w05-web-plan.png',
  },
  {
    week: 6, title: '사과게임', repo: '26-w06-apple',
    tools: ['Copilot Agent', 'PRD', 'GitHub Pages'],
    url: 'https://jjkjsjjkjsjjkjs-boop.github.io/26-w06-apple/',
    code: 'https://github.com/jjkjsjjkjsjjkjs-boop/26-w06-apple',
    summary: '8×8 격자에서 이웃한 숫자 사과를 드래그해 합이 10의 배수면 수확하는 1분 퍼즐 게임',
    learned: 'PRD 요구사항을 바탕으로 드래그 선택, 중력 보충, localStorage 최고 점수 기록까지 구현했습니다.',
    image: 'w06-apple.png',
  },
  {
    week: 7, title: '지뢰찾기', repo: '26-w06-minesweeper',
    tools: ['PRD', 'GitHub Pages'],
    url: 'https://jjkjsjjkjsjjkjs-boop.github.io/26-w06-minesweeper/',
    code: 'https://github.com/jjkjsjjkjsjjkjs-boop/26-w06-minesweeper',
    summary: '난이도 선택·커스텀 보드·첫 클릭 안전·로컬 기록 저장을 지원하는 클래식 지뢰찾기',
    learned: 'freeform과 PRD 브랜치를 비교하며 요구사항 문서가 복잡한 게임 로직의 완성도를 좌우함을 느꼈습니다.',
    image: 'w06-minesweeper.png',
  },
  {
    week: 8, title: '투두리스트', repo: '26-w08-todo',
    tools: ['Codespaces', 'Tailwind', 'GitHub Pages'],
    url: '',
    code: 'https://github.com/jjkjsjjkjsjjkjs-boop/26-w08-todo',
    summary: 'PRD를 기반으로 Bootstrap과 Tailwind 버전을 비교해 완성한 할 일 관리 웹앱',
    learned: 'Codespaces 환경에서 두 UI 프레임워크 브랜치를 비교한 뒤 dev 브랜치로 통합하는 협업을 익혔습니다.',
    image: '',
  },
  {
    week: 9, title: '감정 일기', repo: '26-w09-diary',
    tools: ['React', 'Supabase', 'Netlify'],
    url: 'https://jjkjsjjkjsjjkjs-boop.github.io/26-w09-diary/',
    code: 'https://github.com/jjkjsjjkjsjjkjs-boop/26-w09-diary',
    summary: '5가지 감정 선택과 필터링, Supabase DB 연동 기록을 지원하는 반응형 감정 일기 앱',
    learned: '환경변수(.env.local)로 Supabase 키를 안전하게 분리하고 서버 DB에 데이터를 영속화하는 방법을 배웠습니다.',
    image: 'w09-diary.png',
  },
  {
    week: 10, title: '날씨·미세먼지 대시보드', repo: '26-w10-weather',
    tools: ['Antigravity', 'Open-Meteo API', 'React'],
    url: 'https://jjkjsjjkjsjjkjs-boop.github.io/26-w10-weather/',
    code: 'https://github.com/jjkjsjjkjsjjkjs-boop/26-w10-weather',
    summary: 'Open-Meteo API를 연동해 국내·해외 도시의 날씨, 24시간 차트, 미세먼지를 보여 주는 대시보드',
    learned: 'API 계층 분리, 400ms 디바운스, 공개 API와 비밀 키(BFF 필요성)의 보안 차이를 깊이 이해했습니다.',
    image: 'w10-weather.png',
  },
  {
    week: 11, title: '모바일 OTP', repo: '26-w11-mobile-otp',
    tools: ['Web Crypto API', 'React'],
    url: 'https://jjkjsjjkjsjjkjs-boop.github.io/26-w11-mobile-otp/',
    code: 'https://github.com/jjkjsjjkjsjjkjs-boop/26-w11-mobile-otp',
    summary: 'RFC 6238 기반 2FA 인증 서버와 스마트폰 인증기 UI를 나란히 체험하는 TOTP 스튜디오',
    learned: 'crypto.getRandomValues()와 Web Crypto API로 비밀키 외부 전송 0건(Zero-Transmission)과 표준 준수를 구현했습니다.',
    image: 'w11-mobile-otp.png',
  },
  {
    week: 12, title: '비밀번호 보안 도구', repo: '26-w12-password',
    tools: ['Vite 직접 구성', 'Web Crypto API', 'HIBP API'],
    url: 'https://jjkjsjjkjsjjkjs-boop.github.io/26-w12-password/',
    code: 'https://github.com/jjkjsjjkjsjjkjs-boop/26-w12-password',
    summary: '실시간 비밀번호 강도 검사, CSPRNG 생성기, 보안 진단 기능을 담은 KeyCheck 보안 도구',
    learned: '템플릿 없이 Vite 프로젝트를 직접 세팅하고 k-익명성(최소 전송 원칙)과 안전한 난수 생성을 실습했습니다.',
    image: 'w12-password.png',
  },
]
