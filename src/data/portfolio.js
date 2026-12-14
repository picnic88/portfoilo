export const projects = [
  {
    name: 'PDDICLE', kind: 'web', featured: true, imgName: 'pddicle',
    date: '2026.06 — 현재 진행중',
    summary: '팀장 • 기획 • 풀스텍 개발',
    tech: ['React', 'TypeScript', 'CSS', 'Vite', 'Spring Boot', 'MySql'],
    detail: '현대인의 수면 부족과 수면의 질 저하 문제를 개선하기 위해 사용자의 수면 데이터를 실시간으로 측정하고 분석하여 개인에게 맞는 수면 정보를 제공하며, 더 나은 수면 습관 형성을 돕는 스마트 수면 관리 서비스',
    features: ['서비스 기획', 'APP & Web 퍼블리싱 및 기능 구현', 'AI를 연동하여 사용자의 수면 정보를 기반으로 한 맞춤형 수면 리포트',
      '기획/디자인, 구현 및 PDF 생성', 'AI 채팅 기능 구현', '수면 만족도와 온/습도 만족도를 반영한 수면 점수 산출 기능 구현',
      '이전 수면 기록 기반 사용자 맞춤형 온/습도 추천 기능 구현', '알람 및 사용자 인증, 회원 관리 구현'
    ],
    art: 'portfolio',
    award: ''
  },
  {
    name: 'MONGLE(몽글)', kind: 'web/app', featured: true, imgName: 'mongle',
    date: '2025.03 — 2026.10',
    summary: '팀장 • 기획 • 디자인 • 웹/앱 프론트엔드 개발',
    tech: ['React', 'TypeScript', 'CSS', 'Vite', 'React Native'],
    detail: '현대인의 수면 부족과 수면의 질 저하 문제를 개선하기 위해 사용자의 수면 데이터를 실시간으로 측정하고 분석하여 개인에게 맞는 수면 정보를 제공하며, 더 나은 수면 습관 형성을 돕는 스마트 수면 관리 서비스',
    features: ['서비스 기획', 'APP & Web 퍼블리싱 및 기능 구현', 'AI를 연동하여 사용자의 수면 정보를 기반으로 한 맞춤형 수면 리포트',
      '기획/디자인, 구현 및 PDF 생성', 'AI 채팅 기능 구현', '수면 만족도와 온/습도 만족도를 반영한 수면 점수 산출 기능 구현',
      '이전 수면 기록 기반 사용자 맞춤형 온/습도 추천 기능 구현', '알람 및 사용자 인증, 회원 관리 구현'
    ],
    art: 'portfolio',
    award: '',
    src: 'https://github.com/luckypants1221/Mongle'
  },
  {
    name: 'LearningLM', kind: 'web', featured: true, imgName: 'learninglm',
    date: '2026.03 — 2026.10',
    summary: '프론트엔드 개발',
    tech: ['React', 'TypeScript'],
    detail: '초급 사용자가 AI 활용 흐름을 이해하고 직접 조합해보는 학습형 서비스이며, AI 초급 사용자가 챗봇 이후의 활용 단계로 넘어갈 수 있도록 돕는 블록형 AI 활용 학습 플랫폼',
    features: ['회원가입, 사용자 정보 조회 및 프로필 수정 API 연동', '자체 로그인 및 Google Oauth 2.0 기반 소셜 로그인 기능 구현',
      'Access Token 재발급, 세션 복원 및 로그아웃 시 Refresh Token 폐기 처리 구현',
      '이메일 인증코드 검증 및 비밀번호 재설정 API 연동', '카테고리별 학습 블록 목록 및 검색 UI 구현', '블록 속성 설정 패널 UI 구현',
      '블록 간 연결 및 연결선 동기화 기능'
    ],
    art: 'team',
    award: '',
    src: 'https://github.com/UMCLearningLM/UMCLearningLM_FE-archive-2026-09-01'
  },
  {
    name: 'AInterview', kind: 'app', featured: false, imgName: 'ainterview',
    date: '2025.03 — 2026.11',
    summary: '프론트엔드 개발',
    tech: ['React Native'],
    detail: '취업준비생의 면접 준비를 돕는 면접 연습 어플리케이션. AI를 통해 사용자의 표정, 손짓, 시선, 음성 등을 감지하여 분석하고 이에 기반한 면접 피드백을 제공함',
    features: ['피드백 목록 페이지 및 모달창 APP UI/UX 화면 구현', '피드백 데이터 리스트 조회, 피드백 제목 및 메모 생성, 수정, 삭제, 즐겨찾기 등 CRUD API 연동'],
    art: 'personal',
    award: '장려상',
    src: 'https://github.com/DongyangOne/AInterview_front'
  },
  {
    name: 'saveAnimal', kind: 'app', featured: false, imgName: 'saveanimal',
    date: '2025.09 — 2025.12',
    summary: '팀장 • 기획 • 디자인 • 프론트엔드 개발',
    tech: ['Kotlin'],
    detail: `'pet-mate’ 라는 강아지의 성향 검사를 통하여 입양자의 라이프 스타일, 성향과 비교해 입양자와 잘 맞을 강아지를 추천해주는 시스템. 단순 입양 뿐만 아니라 임보 및 사용자 맞춤형 매칭 시스템을 통해 입양 성공률을 높이고 파양률을 줄여 유기동물의 안락사를 최소화하고자 함`,
    features: ['서비스 기획 및 디자인', '앱 전반의 UI 구현 및 주요 기능 개발'],
    art: 'study',
    award: '우수상'
  },
];

export const activity = [
  ['연합동아리(UMC 11th)', '2026.09 ~ 현재'],
  ['연합동아리(UMC 10th)', '2026.03 ~ 2026.08'],
  ['중앙 동아리 개미친', '2024.03 ~ 현재'],
  ['교내 전공 동아리 RCY', '2024.03 ~ 현재'],
  ['교내 전공 동아리 ONE', '2024.03 ~ 2026.03'],
];
export const skills = [
  ['HTML5 / CSS3', '⭐⭐⭐⭐⭐'],
  ['JavaScript / TypeScript', '⭐⭐⭐⭐⭐'],
  ['React', '⭐⭐⭐⭐'],
  ['React Native', '⭐⭐⭐'],
  ['Spring Boot', '⭐⭐'],
  ['MySQL', '⭐⭐⭐'],
  ['Tools', 'GitHub, Figma, Notion, Slack, Postman, Android Studio, VSCode, Intellij 으로 작업과 협업 내용을 공유합니다.'],
];


export const projectFilters = [
  ['all', 'All'], ['web', 'WEB'], ['app', 'APP'], ['web/app', 'WEB/APP']
];
