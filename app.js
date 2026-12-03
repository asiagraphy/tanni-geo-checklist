const TARGET_EMAIL = 'asiagraphy.kr@gmail.com';
const STORAGE_KEY = 'tanni-geo-checklist-state-v2';

// Official TANNI vector logotype extracted from Figma `TANNI for Jenny` (0:1, node 4:4)
function tanniLogoSvg(className = 'tanni-logo') {
  return `<svg class="${className}" viewBox="0 0 479 139" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="TANNI">
    <path d="M67.0903 34.8009V124.126L67.283 138.24H25.7142L25.909 124.126V34.8009H0V0H92.9993V34.8009H67.0903Z" fill="currentColor"/>
    <path d="M132.478 93.3847H149.301L141.375 48.5294H140.407L132.478 93.3847ZM199.376 138.24H157.227L154.521 123.353H127.453L124.94 138.24H84.7241L117.399 0H166.508L199.376 138.24Z" fill="currentColor"/>
    <path d="M208.268 124.126V14.1139L208.075 0H242.491L266.852 56.2629H267.819V18.1734L267.625 0H305.134L304.941 14.1139V124.126L305.134 138.24H270.333L245.97 82.1698H245.004V120.067L245.197 138.24H208.075L208.268 124.126Z" fill="currentColor"/>
    <path d="M322.723 124.126V14.1139L322.53 0H356.946L381.307 56.2629H382.272V18.1734L382.077 0H419.589L419.394 14.1139V124.126L419.589 138.24H384.786L360.425 82.1698H359.459V120.067L359.652 138.24H322.53L322.723 124.126Z" fill="currentColor"/>
    <path d="M478.361 0L478.168 14.1139V124.126L478.361 138.24H436.985L437.178 124.126V14.1139L436.985 0H478.361Z" fill="currentColor"/>
  </svg>`;
}

const HELP_TIPS = {
  q1Public: {
    title: '어디까지 열어 두는 게 좋을까요?',
    body: '상품 정보뿐만 아니라 배송·반품·보증 정책까지 함께 열어 두면, 구매 직전 고객이 AI에게 “홍콩 외 해외 배송이나 반품이 되나요?”라고 물었을 때 공식 기준으로 정확히 답해 줍니다.',
    bullets: ['내부 비공개 연락처나 오픈 전 테스트 화면은 기본으로 보호됩니다.'],
  },
  q1Training: {
    title: '검색 추천과 ‘원문 학습’은 다릅니다',
    body: '‘원문 학습 제외’를 고르셔도 ChatGPT 검색 추천과 고객의 링크 질문 응답은 그대로 작동합니다. 이 항목은 브랜드 글과 저널 원문을 차세대 AI 모델의 학습 재료로 쓰는 데 동의할지만 정합니다.',
    bullets: [
      '나중에 기준을 바꿀 수 있지만(반영까지 수일~수주 소요), 이미 과거에 학습된 내용만 소급 삭제하기는 어렵습니다.',
      '인지도 확산이 우선이면 ‘모두 허용’, 원문 보호가 우선이면 처음부터 ‘학습 제외’가 안전합니다.',
    ],
    term: 'AI 원문 학습이란?',
    termDesc: '브랜드 스토리·저널 문장을 AI 회사가 차세대 AI 모델을 훈련시키는 기초 자료로 쓰는 것을 뜻합니다. (실시간 검색·추천과는 별개입니다.)',
  },
  q2Exclude: {
    title: '어떤 페이지를 제외하면 좋을까요?',
    body: '일반 고객에게 추천되길 원치 않는 도매·B2B 전용 안내, 종료된 임시 이벤트, 품절 아카이브 페이지 등이 있을 때만 적어 주세요. 따로 없으시면 비워 두셔도 괜찮습니다.',
  },
  q3Keywords: {
    title: '적어 주신 키워드는 어디에 쓰이나요?',
    body: 'AI가 TANNI 사이트에 처음 도착했을 때 가장 먼저 읽는 공식 브랜드 안내서(llms.txt)의 소개 문구 기준이 됩니다. 완성된 문장이 아니어도 괜찮고, 원하시는 분위기나 피하고 싶은 오해만 편하게 적어 주세요.',
    term: 'llms.txt란?',
    termDesc: 'AI가 웹사이트에 방문했을 때 가장 먼저 읽도록 준비해 두는 ‘AI 전용 브랜드 공식 안내서’ 파일입니다.',
  },
  q4Order: {
    title: 'AI가 TANNI를 어떤 첫인상으로 읽을까요?',
    body: 'AI에게 건네는 공식 브랜드 안내서(llms.txt)의 ‘목차 순서’를 정하는 항목입니다. 어떤 옵션을 고르셔도 상품과 저널은 모두 읽을 수 있으며, 브랜드 철학과 무드를 먼저 강조할지 대표 조명 컬렉션을 먼저 보여 줄지의 비중 차이입니다.',
    term: 'llms.txt란?',
    termDesc: 'AI가 웹사이트에 방문했을 때 가장 먼저 읽도록 준비해 두는 ‘AI 전용 브랜드 공식 안내서’ 파일입니다.',
  },
  q5Preorder: {
    title: '프리오더·미출시 컬러를 구분하는 이유',
    body: '아직 재고가 없는 출시 예정 컬러나 예약 판매(프리오더) 상품을 일반 품절과 구분해 두지 않으면, AI가 고객에게 “현재 품절이라 구매할 수 없다”고 잘못 안내할 수 있습니다. ‘공개 예정’과 ‘할인·출고 일정’을 분명히 나누어 전달합니다.',
  },
  q6Reader: {
    title: '사람 화면은 그대로, AI에게만 깔끔한 문서로',
    body: '사람 고객이 보는 디자인·영상 화면은 전혀 바뀌지 않습니다. AI가 특정 상품·저널 페이지를 열었을 때만 메뉴나 애니메이션 코드를 걷어내고 제품 스펙과 글을 정돈된 문서로 전달하는 기능입니다.',
    bullets: [
      '1번을 고르시면 무료 단계에서도 표준 규격으로 직접 구현해 드리며, 나중에 유료(Cloudflare Pro)로 바꾸셔도 충돌 없이 이어집니다.',
      'Q.07이 사이트 전체 ‘찾아보기’라면, Q.06은 페이지 하나를 오해 없이 읽게 하는 ‘깔끔한 본문’입니다.',
    ],
    term: 'Cloudflare Pro란?',
    termDesc: '웹사이트 속도와 보안을 관리하는 외부 서비스의 유료 플랜입니다. 1번은 무료 플랜에서도 동일하게 구현해 드립니다.',
  },
  q7Search: {
    title: 'Q.06과 다른 점 & 가격 정확도 보호',
    body: 'Q.06이 페이지 하나를 깔끔하게 읽는 문서라면, Q.07은 AI가 사이트 전체에서 “포터블 램프 소재와 반품 규정이 뭐야?”처럼 자연어로 바로 답을 찾는 ‘전용 안내 데스크’입니다.',
    bullets: [
      '하루 주기로 정리되므로 브랜드 스토리·저널·FAQ·정책에만 사용하고, 수시로 바뀌는 가격·재고는 실시간 스토어 정보로 분리해 오답을 막습니다.',
    ],
    term: '베타 기능이란?',
    termDesc: '정식 출시 전 시범 제공되는 기능으로, 실제 적용 전 무료 사용량 한도와 안정성을 먼저 확인해 안내해 드립니다.',
  },
  q8Locale: {
    title: '영어 노출은 기본, 번체·광둥어까지 함께',
    body: '웹사이트 안에 언어 전환 버튼이 있어도 주소(URL)가 하나뿐이면 Google과 AI는 기본 언어인 영어 화면 위주로만 수집합니다.',
    bullets: [
      '‘영어 + 번체·광둥어 모두 노출’을 고르시면 영어 노출은 그대로 유지되면서, /zh-hk/ 주소를 통해 현지어로 질문하는 홍콩 고객에게도 TANNI가 함께 추천됩니다.',
      '‘영어 중심’을 고르셔도 사이트 내 언어 전환 기능은 쓸 수 있지만, 검색·AI 노출은 영어 위주로 시작합니다.',
    ],
    term: '언어별 주소(/zh-hk/)란?',
    termDesc: '영어 페이지와 별도로 홍콩 번체 전용 웹 주소를 하나 더 두어, 검색엔진과 AI가 현지어 화면도 독립적으로 읽게 만드는 방식입니다.',
  },
  q9Global: {
    title: '당장 해외 결제를 여는 작업은 아닙니다',
    body: 'ChatGPT·Gemini 대화창 안에서 상품을 찾고 바로 장바구니·결제로 이어지는 AI 쇼핑 기능은 현재 미국·캐나다·호주 스토어부터 순차 지원되고 있습니다.',
    bullets: [
      '‘기본 뼈대만 미리 준비’는 홍콩 1차 오픈 일정에 부담을 주지 않는 선에서 표준 상품 주소와 안내 구조만 먼저 맞춰 두어, 추후 글로벌 확장 시 재작업 없이 바로 이어 붙이는 선택입니다.',
    ],
    term: 'AI 쇼핑 에이전트란?',
    termDesc: '고객이 웹사이트에 직접 들어오지 않고 AI 대화창 안에서 상품을 추천받아 바로 장바구니·결제로 이어지는 기능입니다.',
  },
  q10Prompts: {
    title: '이 질문은 어떻게 활용되나요?',
    body: '오픈 후 매달 ChatGPT·Perplexity에 이 질문들을 실제로 물어보며 TANNI가 의도한 방향대로 추천되고 있는지 점검하는 기준표로 활용합니다. 고객이 실제로 물을 법한 자연스러운 질문 2~3가지를 적어 주세요.',
  },
};

const PUBLIC_AREA_OPTIONS = [
  { id: 'products', label: '상품 페이지 & 컬렉션 — 제품명 · 가격 · 소재 · 치수 · 컬러 옵션' },
  { id: 'about', label: '브랜드 소개 (About) — 브랜드 스토리와 철학' },
  { id: 'faq', label: '자주 묻는 질문 (FAQ) — 사용법 · 관리 · 주문 안내' },
  { id: 'policies', label: '배송 · 반품 · 보증 정책 — 구매 전 고객 질문 응답용' },
  { id: 'journal', label: '저널 (Journal / Explore) — 에디토리얼 · 협업 · 인테리어 콘텐츠' },
];

const TRAINING_OPTIONS = [
  {
    id: 'allow-all',
    label: '검색 추천 · 질문 응답 · AI 모델 학습 모두 허용',
    sub: '초기 브랜드 인지도를 넓히기 위해 AI 답변에 자연스럽게 인용되는 방향',
    rec: true,
  },
  {
    id: 'search-only',
    label: '검색 추천과 질문 응답만 허용 (원문 학습 제외)',
    sub: '실시간 추천은 받되 브랜드 글과 저널 원문은 보호하는 방향',
  },
  {
    id: 'discuss',
    label: '미팅에서 함께 이야기 나누고 결정',
  },
];

const ORDER_OPTIONS = [
  { id: 'story-first', label: '브랜드 스토리·저널을 먼저 보여 주고 대표 상품 컬렉션으로 연결', rec: true },
  { id: 'products-first', label: '대표 조명·오브제 컬렉션을 먼저 소개하고 저널은 참고 자료로 제공' },
  { id: 'summary-only', label: '저널은 짧은 요약·링크만 두고 상품과 구매 안내 중심으로 간결하게 소개' },
];

const PRODUCT_FOCUS_OPTIONS = [
  { id: 'specs', label: '실측 치수 · 무게 · 소재 · 광원 규격 등 객관적 제원', rec: true },
  { id: 'mood', label: '어울리는 공간 · 분위기 · 사용 장면과 감성', rec: true },
  { id: 'care', label: '관리 방법 · 보증 · 배송 · 반품 안내' },
  { id: 'other', label: '기타 강조 포인트', hasInput: true, inputKey: 'q5FocusOther', placeholder: '강조하고 싶은 포인트를 적어 주세요' },
];

const PREORDER_OPTIONS = [
  { id: 'clear-split', label: '출시 예정은 ‘공개 예정’, 프리오더는 ‘할인율·출고일’로 품절과 구분해 안내', rec: true },
  { id: 'custom-copy', label: '별도 강조할 안내 문구', hasInput: true, inputKey: 'q5PreorderCustom', placeholder: '강조하고 싶은 안내 문구를 적어 주세요' },
];

const READER_OPTIONS = [
  { id: 'apply-core', label: '1차 오픈부터 바로 적용 — 핵심 페이지(상품·저널·FAQ·정책)에 AI 전용 문서 제공', rec: true },
  { id: 'seo-first', label: '1차 오픈은 기본 SEO로 시작하고, 운영 중 필요할 때 나중에 추가' },
  { id: 'cf-pro', label: '추후 유료 요금제(Cloudflare Pro) 전환 시 자동 변환 기능과 함께 도입' },
];

const SEARCH_OPTIONS = [
  { id: 'open-together', label: '1차 오픈부터 함께 적용 — 스토리·저널·FAQ·정책을 AI가 바로 검색하도록 오픈', rec: true },
  { id: 'open-later', label: '오픈 후 저널·FAQ 글이 충분히 쌓인 시점에 적용' },
  { id: 'not-needed', label: '지금은 적용하지 않음 (기본 페이지 탐색만 사용)' },
];

const LOCALE_OPTIONS = [
  { id: 'split-url', label: '영어 + 번체·광둥어 모두 노출 — 언어별 주소(/zh-hk/)를 나누어 현지어 AI 질문에도 추천', rec: true },
  { id: 'single-en', label: '1차 오픈은 영어 중심으로 먼저 노출 — 단일 주소로 시작하고 현지어 검색은 추후 확장' },
];

const GLOBAL_OPTIONS = [
  { id: 'prep-skeleton', label: '1차 오픈에 기본 뼈대만 미리 준비 — 표준 상품 주소·안내 형식만 가볍게 반영', rec: true },
  { id: 'prep-later', label: '글로벌 확장 시점이 정해졌을 때 한 번에 준비 — 1차 오픈은 홍콩 스토어 운영에 집중' },
];

const SAFETY_DEFAULTS = [
  ['01', '오픈 전 비공개 유지', '사이트가 완성되기 전까지 임시 화면과 테스트 이미지가 검색·AI에 노출되지 않습니다.'],
  ['02', '상품 · 정책 정보 구조화', '상품명, 가격, 옵션, 소재, 치수, 배송·반품 기준을 검색과 AI가 정확히 읽도록 정리합니다.'],
  ['03', '내부 연락처 보호', '외부에 공개되는 AI 안내 문서에는 비공개 이메일이나 전화번호가 들어가지 않습니다.'],
  ['04', '정상 AI 봇 접근 허용', '악성 봇은 차단하되, 정상적인 검색과 AI 추천 봇은 문제없이 읽을 수 있게 관리합니다.'],
  ['05', 'AI 유입 확인 환경', '오픈 후 ChatGPT·Perplexity 등 AI 검색을 통해 들어온 방문과 구매 흐름을 확인할 수 있습니다.'],
];

const CHANGE_STEPS = [
  ['01', '바꾸고 싶은 방향 한 줄', '예: “다음 달부터 저널 글은 AI 학습을 막고 싶어요”, “새 캠페인 페이지는 검색에서 빼 주세요”, “브랜드 소개 문구를 이렇게 고쳐 주세요”'],
  ['02', '적용 대상과 원하시는 시점', '예: 사이트 전체 / 특정 저널이나 상품 / 다음 신상품 출시 전까지'],
  ['03', '바뀐 뒤 기대하시는 모습', '예: “ChatGPT에서 우리 브랜드 설명이 새 문구대로 나오면 좋겠어요”'],
];

const STEP_WELCOME = -1;
const STEP_GUIDE = 0;
const TOTAL_FORM_STEPS = 7; // 1..7 = Survey steps
const STEP_DONE = 8;

function todayIso() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function defaultAnswers() {
  return {
    date: todayIso(),
    responder: '',
    q1Public: [],
    q1Training: '',
    q2Exclude: '',
    q3Keywords: '',
    q3Avoid: '',
    q4Order: '',
    q5Focus: [],
    q5FocusOther: '',
    q5Preorder: '',
    q5PreorderCustom: '',
    q6Reader: '',
    q7Search: '',
    q8Locale: '',
    q9Global: '',
    q10Prompt1: '',
    q10Prompt2: '',
    q10Prompt3: '',
    memo: '',
  };
}

function loadAnswers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultAnswers();
    const parsed = JSON.parse(raw);
    return { ...defaultAnswers(), ...parsed };
  } catch {
    return defaultAnswers();
  }
}

function hasSavedProgress(a) {
  return Boolean(
    a.responder.trim() ||
    a.q1Public.length ||
    a.q1Training ||
    a.q4Order ||
    a.q5Focus.length ||
    a.q5Preorder ||
    a.q6Reader ||
    a.q7Search ||
    a.q8Locale ||
    a.q9Global
  );
}

const state = {
  mode: 'step',       // 'step' | 'all'
  step: STEP_WELCOME, // -1 = Welcome, 0 = Guide, 1..7 = Survey, 8 = Done
  answers: loadAnswers(),
  submitting: false,
  submitResult: null, // { ok: boolean, kind: 'sent' | 'activate' | 'error' }
};

function saveAnswers() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.answers));
  } catch {}
}

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function checkIconSvg() {
  return `<svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 6.2L5 8.7L9.5 3.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

function largeCheckSvg() {
  return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5.5 12.4L10 16.9L18.5 7.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

function arrowRightSvg() {
  return `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

function renderHelpTip(key) {
  const tip = HELP_TIPS[key];
  if (!tip) return '';
  const bulletsHtml = tip.bullets?.length
    ? `<ul class="help-tip-bullets">${tip.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>`
    : '';
  const noteHtml = tip.term
    ? `<div class="help-tip-note"><span class="help-tip-note-term">${esc(tip.term)}</span><span class="help-tip-note-desc">${esc(tip.termDesc)}</span></div>`
    : '';
  return `<span class="help-tip" data-help-tip="${key}"><button type="button" class="help-tip-btn" aria-label="${esc(tip.title)} 상세 설명 보기" aria-expanded="false">?</button><div class="help-tip-pop" role="tooltip"><div class="help-tip-inner"><div class="help-tip-title">${esc(tip.title)}</div><p class="help-tip-p">${esc(tip.body)}</p>${bulletsHtml}</div>${noteHtml}</div></span>`;
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('is-open');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove('is-open'), 2400);
}

// =========================================================================
// Required-Field Validation (Per Step & Full Survey)
// =========================================================================
function getStepMissingKeys(step) {
  const a = state.answers;
  const missing = [];
  if (step === 1) {
    if (!a.responder.trim()) missing.push({ key: 'responder', msg: '담당자 성함 또는 닉네임을 입력해 주세요.' });
    if (a.q1Public.length === 0) missing.push({ key: 'q1Public', msg: '필수 항목입니다. 공개할 영역을 하나 이상 선택해 주세요.' });
  } else if (step === 2) {
    if (!a.q1Training) missing.push({ key: 'q1Training', msg: '필수 항목입니다. AI 학습 범위를 선택해 주세요.' });
  } else if (step === 3) {
    if (!a.q4Order) missing.push({ key: 'q4Order', msg: '필수 항목입니다. AI 탐색 순서를 선택해 주세요.' });
  } else if (step === 4) {
    if (a.q5Focus.length === 0) {
      missing.push({ key: 'q5Focus', msg: '필수 항목입니다. 강조할 상품 정보를 하나 이상 선택해 주세요.' });
    } else if (a.q5Focus.includes('other') && !a.q5FocusOther.trim()) {
      missing.push({ key: 'q5Focus', msg: '‘기타 강조 포인트’의 내용을 입력해 주세요.' });
    }
    if (!a.q5Preorder) {
      missing.push({ key: 'q5Preorder', msg: '필수 항목입니다. 출시 예정·프리오더 안내 방식을 선택해 주세요.' });
    } else if (a.q5Preorder === 'custom-copy' && !a.q5PreorderCustom.trim()) {
      missing.push({ key: 'q5Preorder', msg: '‘별도 강조할 안내 문구’의 내용을 입력해 주세요.' });
    }
  } else if (step === 5) {
    if (!a.q6Reader) missing.push({ key: 'q6Reader', msg: '필수 항목입니다. AI 전용 읽기 화면 옵션을 선택해 주세요.' });
    if (!a.q7Search) missing.push({ key: 'q7Search', msg: '필수 항목입니다. AI 전용 사이트 내 검색 옵션을 선택해 주세요.' });
  } else if (step === 6) {
    if (!a.q8Locale) missing.push({ key: 'q8Locale', msg: '필수 항목입니다. 홍콩 현지 언어 AI 노출 방식을 선택해 주세요.' });
    if (!a.q9Global) missing.push({ key: 'q9Global', msg: '필수 항목입니다. 글로벌 AI 쇼핑 대비 방식을 선택해 주세요.' });
  }
  return missing;
}

function applyInvalidFeedback(missingList) {
  const main = document.getElementById('app-main');
  let firstEl = null;

  for (const { key, msg } of missingList) {
    const target = main.querySelector(`[data-validate="${key}"]`);
    if (!target) continue;
    if (!firstEl) firstEl = target;

    const isField = target.classList.contains('field-group');
    const errEl = target.querySelector('.field-error-msg');
    if (errEl) errEl.textContent = msg;

    if (isField) {
      target.classList.add('is-field-invalid');
    } else {
      target.classList.add('is-invalid');
    }

    // Re-trigger shake animation cleanly on every failed attempt
    target.classList.remove('is-shaking');
    void target.offsetWidth;
    target.classList.add('is-shaking');
  }

  if (firstEl) {
    firstEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const textInput = firstEl.querySelector('input[type="text"]');
    if (textInput && firstEl.getAttribute('data-validate') === 'responder') {
      setTimeout(() => textInput.focus({ preventScroll: true }), 260);
    }
  }

  showToast('필수 항목을 확인해 주세요.');
}

function clearInvalid(key) {
  const main = document.getElementById('app-main');
  const target = main?.querySelector(`[data-validate="${key}"]`);
  if (!target) return;
  target.classList.remove('is-invalid', 'is-field-invalid', 'is-shaking');
}

function validateBeforeAdvance(currentStep) {
  const missing = getStepMissingKeys(currentStep);
  if (missing.length > 0) {
    applyInvalidFeedback(missing);
    return false;
  }
  return true;
}

function validateAllBeforeSubmit() {
  if (state.mode === 'all') {
    const allMissing = [];
    for (let s = 1; s <= TOTAL_FORM_STEPS; s++) {
      allMissing.push(...getStepMissingKeys(s));
    }
    if (allMissing.length > 0) {
      applyInvalidFeedback(allMissing);
      return false;
    }
    return true;
  }

  for (let s = 1; s <= TOTAL_FORM_STEPS; s++) {
    const missing = getStepMissingKeys(s);
    if (missing.length > 0) {
      if (state.step !== s) {
        state.step = s;
        render(false);
      }
      applyInvalidFeedback(missing);
      return false;
    }
  }
  return true;
}

// =========================================================================
// Structured Background Payload Generator (sent silently to TARGET_EMAIL)
// =========================================================================
function generateMarkdown() {
  const a = state.answers;
  const markMulti = (opts, selectedIds) =>
    opts
      .map((o) => {
        const on = selectedIds.includes(o.id);
        let extra = '';
        if (o.hasInput && a[o.inputKey]?.trim()) {
          extra = `: ${a[o.inputKey].trim()}`;
        }
        return `- [${on ? 'x' : ' '}] ${o.label}${extra}`;
      })
      .join('\n');

  const markSingle = (opts, selectedId) =>
    opts
      .map((o) => {
        const on = selectedId === o.id;
        let extra = '';
        if (o.hasInput && a[o.inputKey]?.trim()) {
          extra = `: ${a[o.inputKey].trim()}`;
        }
        return `- [${on ? 'x' : ' '}] ${o.label}${extra}`;
      })
      .join('\n');

  const valOrDash = (v) => (v && v.trim() ? v.trim() : '(미기재)');

  return `---
title: TANNI AI 검색·추천(GEO) 설정 체크리스트 응답
form: FORM-02-GEO
date: ${a.date || todayIso()}
responder: ${a.responder?.trim() || '(미기재)'}
---

# TANNI AI 검색·추천(GEO) 설정 체크리스트 응답

- **작성일:** ${a.date || todayIso()}
- **담당자:** ${valOrDash(a.responder)}

## 1. AI 공개 · 학습 범위

### Q.01-A. AI에 기본 공개할 영역
${markMulti(PUBLIC_AREA_OPTIONS, a.q1Public)}

### Q.01-B. 브랜드 글 · 저널 원문의 AI 학습 범위
${markSingle(TRAINING_OPTIONS, a.q1Training)}

### Q.02. AI 안내에서 제외할 페이지
- ${valOrDash(a.q2Exclude)}

## 2. AI가 TANNI를 소개하는 방식

### Q.03. 브랜드 핵심 키워드 & 피하고 싶은 표현
- **꼭 들어가면 좋은 키워드 · 특징:** ${valOrDash(a.q3Keywords)}
- **피하고 싶은 표현이나 이미지:** ${valOrDash(a.q3Avoid)}

### Q.04. AI 탐색 순서 및 저널(Explore) 비중
${markSingle(ORDER_OPTIONS, a.q4Order)}

### Q.05. 상품 설명 강조 포인트 & 프리오더 안내
**강조할 상품 정보:**
${markMulti(PRODUCT_FOCUS_OPTIONS, a.q5Focus)}

**출시 예정 컬러 · 프리오더 안내 방식:**
${markSingle(PREORDER_OPTIONS, a.q5Preorder)}

## 3. AI 읽기 최적화 · 검색 · 다국어 · 글로벌 대비

### Q.06. AI 전용 읽기 화면
${markSingle(READER_OPTIONS, a.q6Reader)}

### Q.07. AI 전용 사이트 내 검색
${markSingle(SEARCH_OPTIONS, a.q7Search)}

### Q.08. 홍콩 현지 언어(광둥어·번체) AI 노출
${markSingle(LOCALE_OPTIONS, a.q8Locale)}

### Q.09. 글로벌 AI 쇼핑 에이전트 사전 대비
${markSingle(GLOBAL_OPTIONS, a.q9Global)}

## 4. AI 추천 대표 질문 & 메모

### Q.10. AI에게 물었을 때 TANNI가 추천되길 원하는 대표 질문
1. ${valOrDash(a.q10Prompt1)}
2. ${valOrDash(a.q10Prompt2)}
3. ${valOrDash(a.q10Prompt3)}

### MEMO. 궁금한 점이나 남기고 싶은 메모
${valOrDash(a.memo)}
`;
}

// =========================================================================
// Structured Items Builder (Shared by @media print AND real A4 PDF Blob)
// =========================================================================
function buildSummaryItems() {
  const a = state.answers;
  const pickMulti = (opts, ids) => {
    const lines = opts
      .filter((o) => ids.includes(o.id))
      .map((o) => {
        const extra = o.hasInput && a[o.inputKey]?.trim() ? ` — ${a[o.inputKey].trim()}` : '';
        return `• ${o.label}${extra}`;
      });
    return lines.length ? lines.join('\n') : '(미선택)';
  };
  const pickSingle = (opts, id) => {
    const o = opts.find((x) => x.id === id);
    if (!o) return '(미선택)';
    const extra = o.hasInput && a[o.inputKey]?.trim() ? ` — ${a[o.inputKey].trim()}` : '';
    return `${o.label}${extra}`;
  };
  const valOr = (v) => (v && v.trim() ? v.trim() : '(미기재)');

  return {
    date: a.date || todayIso(),
    responder: valOr(a.responder),
    items: [
      ['Q.01-A · AI에 기본 공개할 영역', pickMulti(PUBLIC_AREA_OPTIONS, a.q1Public)],
      ['Q.01-B · 브랜드 글 · 저널 원문의 AI 학습 범위', pickSingle(TRAINING_OPTIONS, a.q1Training)],
      ['Q.02 · AI 안내에서 제외할 페이지', valOr(a.q2Exclude)],
      [
        'Q.03 · 브랜드 핵심 키워드 & 피하고 싶은 표현',
        `꼭 들어가면 좋은 키워드: ${valOr(a.q3Keywords)}\n피하고 싶은 표현: ${valOr(a.q3Avoid)}`,
      ],
      ['Q.04 · AI 탐색 순서 및 저널(Explore) 비중', pickSingle(ORDER_OPTIONS, a.q4Order)],
      [
        'Q.05 · 상품 설명 강조 포인트 & 프리오더 안내',
        `강조할 정보:\n${pickMulti(PRODUCT_FOCUS_OPTIONS, a.q5Focus)}\n\n프리오더 안내:\n${pickSingle(PREORDER_OPTIONS, a.q5Preorder)}`,
      ],
      ['Q.06 · AI 전용 읽기 화면', pickSingle(READER_OPTIONS, a.q6Reader)],
      ['Q.07 · AI 전용 사이트 내 검색', pickSingle(SEARCH_OPTIONS, a.q7Search)],
      ['Q.08 · 홍콩 현지 언어(광둥어·번체) AI 노출', pickSingle(LOCALE_OPTIONS, a.q8Locale)],
      ['Q.09 · 글로벌 AI 쇼핑 에이전트 사전 대비', pickSingle(GLOBAL_OPTIONS, a.q9Global)],
      [
        'Q.10 · AI 추천 대표 질문',
        `1. ${valOr(a.q10Prompt1)}\n2. ${valOr(a.q10Prompt2)}\n3. ${valOr(a.q10Prompt3)}`,
      ],
      ['MEMO · 궁금한 점 및 메모', valOr(a.memo)],
    ],
  };
}

// =========================================================================
// Human-Readable A4 Print Summary (visible ONLY in @media print)
// =========================================================================
function renderPrintSummary() {
  const { date, responder, items } = buildSummaryItems();
  return `
    <section class="print-sheet" aria-hidden="true">
      <div class="print-head">
        ${tanniLogoSvg('tanni-logo tanni-logo-print')}
        <div class="print-head-meta">
          <div>작성일: ${esc(date)}</div>
          <div>담당자: ${esc(responder)}</div>
        </div>
      </div>
      <h1 class="print-doc-title">AI 검색 · 추천(GEO) 설정 체크리스트 응답</h1>
      ${items
        .map(
          ([q, ans]) => `
            <div class="print-section">
              <div class="print-q">${esc(q)}</div>
              <div class="print-a">${esc(ans)}</div>
            </div>
          `
        )
        .join('')}
    </section>
  `;
}

// =========================================================================
// Client-Side Real A4 PDF Blob Generator (Clean Multi-Page, No Card Splits)
// =========================================================================
async function generatePdfBlob() {
  const html2canvasFn = window.html2canvas;
  const jsPdfCtor = window.jspdf?.jsPDF;
  if (!html2canvasFn || !jsPdfCtor) return null;

  if (document.fonts?.ready) {
    await document.fonts.ready.catch(() => {});
  }

  const { date, responder, items } = buildSummaryItems();

  // Exact A4 ratio at 96dpi: 794 x 1123 px
  const PAGE_W = 794;
  const PAGE_H = 1123;
  const PAD_X = 52;
  const PAD_Y = 48;
  const CONTENT_MAX_H = PAGE_H - PAD_Y * 2 - 40; // Reserve 40px for page footer

  const host = document.createElement('div');
  host.style.cssText = [
    'position: fixed',
    'left: -12000px',
    'top: 0',
    `width: ${PAGE_W}px`,
    'background: #ffffff',
    'color: #141416',
    "font-family: 'Pretendard Variable', 'Pretendard', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    'word-break: keep-all',
    'overflow-wrap: break-word',
    'z-index: -1',
  ].join(';');
  document.body.appendChild(host);

  try {
    const createHeaderEl = (isFirst) => {
      const wrap = document.createElement('div');
      wrap.style.cssText = 'margin-bottom: 18px;';
      wrap.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:12px;border-bottom:1.5px solid #141416;">
          <div style="display:flex;align-items:center;gap:10px;">
            <svg width="62" height="18" viewBox="0 0 479 139" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M67.0903 34.8009V124.126L67.283 138.24H25.7142L25.909 124.126V34.8009H0V0H92.9993V34.8009H67.0903Z" fill="#141416"/>
              <path d="M132.478 93.3847H149.301L141.375 48.5294H140.407L132.478 93.3847ZM199.376 138.24H157.227L154.521 123.353H127.453L124.94 138.24H84.7241L117.399 0H166.508L199.376 138.24Z" fill="#141416"/>
              <path d="M208.268 124.126V14.1139L208.075 0H242.491L266.852 56.2629H267.819V18.1734L267.625 0H305.134L304.941 14.1139V124.126L305.134 138.24H270.333L245.97 82.1698H245.004V120.067L245.197 138.24H208.075L208.268 124.126Z" fill="#141416"/>
              <path d="M322.723 124.126V14.1139L322.53 0H356.946L381.307 56.2629H382.272V18.1734L382.077 0H419.589L419.394 14.1139V124.126L419.589 138.24H384.786L360.425 82.1698H359.459V120.067L359.652 138.24H322.53L322.723 124.126Z" fill="#141416"/>
              <path d="M478.361 0L478.168 14.1139V124.126L478.361 138.24H436.985L437.178 124.126V14.1139L436.985 0H478.361Z" fill="#141416"/>
            </svg>
            <span style="display:inline-block;padding:4px 8px;border-radius:4px;background:#EFF178;color:#141416;font-size:10px;font-weight:700;letter-spacing:0.02em;">GEO CHECKLIST</span>
          </div>
          <div style="text-align:right;font-size:11px;color:#66666C;line-height:1.5;">
            <div>작성일: ${esc(date)}</div>
            <div>담당자: ${esc(responder)}</div>
          </div>
        </div>
        ${isFirst ? '<div style="font-size:19px;font-weight:700;color:#141416;margin-top:16px;letter-spacing:-0.02em;">AI 검색 · 추천(GEO) 설정 체크리스트 응답</div>' : ''}
      `;
      return wrap;
    };

    const createCardEl = (q, ans) => {
      const card = document.createElement('div');
      card.style.cssText = 'background:#F7F7F8;border:1px solid #E8E8EC;border-radius:10px;padding:14px 16px;margin-bottom:12px;';
      card.innerHTML = `
        <div style="font-size:12.5px;font-weight:700;color:#141416;margin-bottom:6px;line-height:1.45;">${esc(q)}</div>
        <div style="font-size:12px;line-height:1.65;color:#2E2E33;white-space:pre-line;">${esc(ans)}</div>
      `;
      return card;
    };

    const makePageShell = (isFirst) => {
      const pageEl = document.createElement('div');
      pageEl.style.cssText = [
        `width: ${PAGE_W}px`,
        `height: ${PAGE_H}px`,
        `padding: ${PAD_Y}px ${PAD_X}px`,
        'background: #ffffff',
        'box-sizing: border-box',
        'position: relative',
        'display: flex',
        'flex-direction: column',
      ].join(';');
      const bodyEl = document.createElement('div');
      bodyEl.appendChild(createHeaderEl(isFirst));
      pageEl.appendChild(bodyEl);
      host.appendChild(pageEl);
      return { pageEl, bodyEl };
    };

    // Paginate cleanly without splitting any card across pages
    const pages = [];
    let current = makePageShell(true);
    pages.push(current);

    for (const [q, ans] of items) {
      const card = createCardEl(q, ans);
      current.bodyEl.appendChild(card);
      if (current.bodyEl.offsetHeight > CONTENT_MAX_H && current.bodyEl.children.length > 2) {
        current.bodyEl.removeChild(card);
        current = makePageShell(false);
        pages.push(current);
        current.bodyEl.appendChild(card);
      }
    }

    // Add clean page numbers at bottom of each A4 sheet
    const totalPages = pages.length;
    pages.forEach(({ pageEl }, idx) => {
      const footer = document.createElement('div');
      footer.style.cssText = [
        'position: absolute',
        `left: ${PAD_X}px`,
        `right: ${PAD_X}px`,
        'bottom: 28px',
        'display: flex',
        'justify-content: space-between',
        'font-size: 10px',
        'color: #96969A',
        'border-top: 1px solid #ECECEF',
        'padding-top: 10px',
      ].join(';');
      footer.innerHTML = `<span>TANNI · GEO Checklist Response</span><span>${String(idx + 1).padStart(2, '0')} / ${String(totalPages).padStart(2, '0')}</span>`;
      pageEl.appendChild(footer);
    });

    const doc = new jsPdfCtor({ unit: 'mm', format: 'a4', orientation: 'portrait', compress: true });
    for (let i = 0; i < pages.length; i++) {
      const canvas = await html2canvasFn(pages[i].pageEl, {
        scale: 2,
        backgroundColor: '#ffffff',
        useCORS: true,
        logging: false,
      });
      const imgData = canvas.toDataURL('image/jpeg', 0.92);
      if (i > 0) doc.addPage();
      doc.addImage(imgData, 'JPEG', 0, 0, 210, 297, undefined, 'FAST');
    }

    return doc.output('blob');
  } finally {
    host.remove();
  }
}

// =========================================================================
// Render Helpers for Questions
// =========================================================================
function renderCheckboxRows(field, options, selectedArr) {
  return options
    .map((o) => {
      const checked = selectedArr.includes(o.id);
      return `
        <label class="option-row ${checked ? 'is-selected' : ''}" data-multi="${field}" data-val="${o.id}">
          <input class="option-input" type="checkbox" ${checked ? 'checked' : ''} data-multi-input="${field}" value="${o.id}" />
          <span class="option-box">${checkIconSvg()}</span>
          <span class="option-content">
            <span class="option-title-line">
              <span>${esc(o.label)}</span>
              ${o.rec ? '<span class="pill pill-point pill-sm">추천</span>' : ''}
            </span>
            ${o.sub ? `<span class="option-sub">${esc(o.sub)}</span>` : ''}
            ${
              o.hasInput
                ? `<input type="text" class="inline-text-input" data-inline-text="${o.inputKey}" data-auto-multi="${field}" data-auto-val="${o.id}" value="${esc(state.answers[o.inputKey])}" placeholder="${esc(o.placeholder || '')}" />`
                : ''
            }
          </span>
        </label>
      `;
    })
    .join('');
}

function renderRadioRows(field, options, selectedVal) {
  return options
    .map((o) => {
      const checked = selectedVal === o.id;
      return `
        <label class="option-row is-radio ${checked ? 'is-selected' : ''}" data-single="${field}" data-val="${o.id}">
          <input class="option-input" type="radio" name="${field}" ${checked ? 'checked' : ''} data-single-input="${field}" value="${o.id}" />
          <span class="option-box">${checkIconSvg()}</span>
          <span class="option-content">
            <span class="option-title-line">
              <span>${esc(o.label)}</span>
              ${o.rec ? '<span class="pill pill-point pill-sm">추천</span>' : ''}
            </span>
            ${o.sub ? `<span class="option-sub">${esc(o.sub)}</span>` : ''}
            ${
              o.hasInput
                ? `<input type="text" class="inline-text-input" data-inline-text="${o.inputKey}" data-auto-single="${field}" data-auto-val="${o.id}" value="${esc(state.answers[o.inputKey])}" placeholder="${esc(o.placeholder || '')}" />`
                : ''
            }
          </span>
        </label>
      `;
    })
    .join('');
}

// =========================================================================
// Views: Welcome (-1), Guide (0), Survey (1..7 / All), Done (8)
// =========================================================================
function renderWelcomeView() {
  const resumed = hasSavedProgress(state.answers);
  return `
    <div class="step-view cover-stage welcome-screen">
      <div class="cover-card">
        <div class="cover-accent" aria-hidden="true"></div>
        <div class="cover-top">
          ${tanniLogoSvg('tanni-logo tanni-logo-welcome')}
          <span class="cover-kicker">GEO CHECKLIST</span>
        </div>
        <div class="cover-body">
          <p class="cover-greeting">안녕하세요, TANNI 팀.</p>
          <h1 class="cover-title">AI 검색 · 추천 방향 확인서</h1>
          <p class="cover-desc">
            ChatGPT나 Perplexity 같은 AI가 고객에게 TANNI를 추천할 때,
            어떤 정보를 공개하고 어떤 방향으로 소개할지 선택하는 체크리스트입니다.
          </p>
          <div class="cover-footer-row">
            <span class="cover-meta-text">${resumed ? '이전 응답이 저장되어 있습니다 · 총 7단계' : '약 3분 소요 · 총 7단계'}</span>
            <button type="button" id="btn-welcome-start" class="btn btn-primary btn-cover-start">
              <span>${resumed ? '이어서 시작하기' : '시작하기'}</span>
              ${arrowRightSvg()}
            </button>
          </div>
        </div>
      </div>
      <span class="cover-colophon">TANNI · ASIAGRAPHY</span>
    </div>
  `;
}

function renderGuideView() {
  return `
    <div class="step-view">
      <section class="hero-block">
        <div class="hero-top-row">
          <span class="pill pill-point">CONCEPT GUIDE</span>
          <button type="button" id="btn-guide-skip" class="guide-skip-link">바로 체크리스트로 이동 →</button>
        </div>
        <h1 class="hero-title">한눈에 보는 SEO와 GEO</h1>
        <p class="hero-desc">검색엔진(SEO)과 AI 검색(GEO)의 차이를 1분 안에 이해할 수 있도록 정리했습니다.</p>
      </section>

      <div class="stack">
        <div class="two-col">
          <article class="concept-card">
            <div><span class="pill pill-white">SEO</span></div>
            <h3>검색엔진 최적화</h3>
            <p>Google·Bing 검색 결과에서 TANNI 웹사이트가 잘 보이도록 돕는 기본 구조입니다.</p>
            <div class="concept-role">역할 · 웹사이트의 기본 바탕</div>
          </article>
          <article class="concept-card is-focus">
            <div><span class="pill pill-point">GEO · 핵심</span></div>
            <h3>AI 검색 · 에이전트 최적화</h3>
            <p>ChatGPT·Perplexity가 고객 질문에 답할 때 TANNI를 정확히 이해하고 추천하게 돕는 설계입니다.</p>
            <div class="concept-role">역할 · SEO 위에 더하는 AI 응대 구조</div>
          </article>
        </div>

        <section class="card">
          <h2 class="card-title">SEO vs GEO 한눈에 비교하기</h2>
          <table class="compare-table">
            <thead>
              <tr>
                <th>구분</th>
                <th>누가 먼저 읽나요?</th>
                <th>고객이 만나는 모습</th>
                <th>TANNI에서 준비하는 일</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><span class="pill pill-white">SEO</span></td>
                <td>Google, Bing 같은 검색엔진</td>
                <td>검색 결과 목록에서 링크를 보고 직접 클릭해 방문</td>
                <td>깔끔한 주소 구조, 사이트맵, 상품 제목·설명, 빠른 속도</td>
              </tr>
              <tr>
                <td><span class="pill pill-point">GEO</span></td>
                <td>ChatGPT, Perplexity, Claude, Gemini 등 AI</td>
                <td>AI가 브랜드와 상품을 요약·추천하며 링크를 함께 안내</td>
                <td>AI 공개·학습 정책, 맞춤 안내서, 에이전트 전용 읽기 구조</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section class="card card-white">
          <h2 class="card-title">AI에게 보이는 브랜드 안내서의 차이</h2>
          <p class="card-sub">같은 온라인 스토어라도 안내서를 직접 설계하면 AI가 이해하는 브랜드 정보가 달라집니다.</p>
          <div class="two-col">
            <div class="concept-card">
              <div><span class="pill pill-white">일반 쇼핑몰 기본 안내문</span></div>
              <div class="code-sample"><strong># Agent Instructions</strong>Browse products and shop online...
• Discover URLs via /sitemap.xml
• Read /products/{handle}
• Built on Shopify.</div>
              <p>자동 생성된 기본 안내문만으로는 브랜드 철학과 제품의 특징이 충분히 전달되지 않습니다.</p>
            </div>
            <div class="concept-card is-focus">
              <div><span class="pill pill-point">TANNI 맞춤 에이전트 안내서</span></div>
              <div class="code-sample is-tanni"><strong># TANNI (tanni.house)</strong>홍콩 미니멀 조명·오브제 디자인 브랜드
• 대표 컬렉션: 실측 치수·소재·광원·공간 안내
• 출시 안내: 프리오더와 출시 예정 컬러 구분
• 저널·정책: /journal · /policies/*</div>
              <p>브랜드의 결, 제품 제원, 배송·반품 기준까지 정확히 이해한 상태로 고객에게 소개합니다.</p>
            </div>
          </div>
        </section>

        <section class="card">
          <div class="card-title-group">
            <h2 class="card-title">기본 제공 사항</h2>
            <p class="card-sub">별도로 체크하지 않으셔도 기본으로 함께 적용해 드리는 5가지 항목입니다.</p>
          </div>
          <div class="card-divider"></div>
          <div class="safety-list">
            ${SAFETY_DEFAULTS.map(
              ([num, title, desc]) => `
                <div class="safety-row">
                  <span class="safety-num">${num}</span>
                  <div class="safety-body">
                    <strong>${esc(title)}</strong>
                    <span>${esc(desc)}</span>
                  </div>
                </div>
              `
            ).join('')}
          </div>
        </section>

        <section class="card card-white">
          <div class="card-title-group">
            <h2 class="card-title">운영 중 GEO 전략을 바꾸고 싶으실 때는 이렇게 요청해 주세요</h2>
            <p class="card-sub">브랜드 성장 단계에 따라 학습 정책이나 브랜드 소개 문구를 바꾸고 싶으실 수 있습니다. 어려운 기술 용어를 고민하지 마시고 평소 소통 채널(ASIAGRAPHY 경유)로 아래 세 가지만 편하게 알려 주세요.</p>
          </div>
          <div class="card-divider"></div>
          <div class="safety-list">
            ${CHANGE_STEPS.map(
              ([num, title, desc]) => `
                <div class="safety-row">
                  <span class="safety-num is-surface">${num}</span>
                  <div class="safety-body">
                    <strong>${esc(title)}</strong>
                    <span>${esc(desc)}</span>
                  </div>
                </div>
              `
            ).join('')}
          </div>
          <div class="guide-note-box">
            <span class="pill pill-point pill-sm" style="flex-shrink:0; margin-top:2px">참고</span>
            <span>크롤러 정책이나 브랜드 소개 문구 조정 같은 가벼운 설정 변경과 신규 기능 추가 여부는 요청 주실 때 부담 없게 먼저 안내해 드립니다.</span>
          </div>
        </section>
      </div>

      <div class="step-actions">
        <button type="button" id="btn-back-welcome" class="btn btn-secondary">← 처음으로</button>
        <button type="button" id="btn-start" class="btn btn-primary">
          <span>체크리스트 시작하기</span>
          ${arrowRightSvg()}
        </button>
      </div>
    </div>
  `;
}

function renderStep1Cards() {
  const allPublicSelected = state.answers.q1Public.length === PUBLIC_AREA_OPTIONS.length;
  return `
    <section class="card">
      <div class="meta-grid">
        <label class="field-group">
          <span class="field-label">작성일</span>
          <input type="date" class="text-input" data-field="date" value="${esc(state.answers.date)}" />
        </label>
        <label class="field-group" data-validate="responder">
          <span class="field-label">담당자 <span class="req-mark" aria-label="필수">*</span></span>
          <input type="text" class="text-input" data-field="responder" value="${esc(state.answers.responder)}" placeholder="성함 또는 닉네임 (예: Jenny)" required />
          <span class="field-error-msg" role="alert"></span>
        </label>
      </div>
    </section>

    <section class="card" data-validate="q1Public">
      <div class="card-head">
        <div class="card-head-left">
          <span class="pill pill-white">Q.01-A</span>
          <span class="card-hint">공개할 항목 체크 <span class="req-mark" aria-label="필수">*</span></span>
        </div>
        <div class="card-head-left">
          <button type="button" class="select-all-btn" data-toggle-all="q1Public">${allPublicSelected ? '전체 해제' : '모두 선택'}</button>
          <span class="pill pill-point">전체 추천</span>
        </div>
      </div>
      <div class="card-title-group">
        <div class="card-title-row">
          <h2 class="card-title">AI에 기본 공개할 영역</h2>
          ${renderHelpTip('q1Public')}
        </div>
        <p class="card-sub">고객 질문에 정확히 답할 수 있도록 공개를 권장하는 기본 영역입니다.</p>
      </div>
      <div class="card-divider"></div>
      <div class="options-list">
        ${renderCheckboxRows('q1Public', PUBLIC_AREA_OPTIONS, state.answers.q1Public)}
      </div>
      <span class="field-error-msg" role="alert"></span>
    </section>
  `;
}

function renderStep2Cards() {
  return `
    <section class="card" data-validate="q1Training">
      <div class="card-head">
        <div class="card-head-left">
          <span class="pill pill-white">Q.01-B</span>
          <span class="card-hint">택 1 <span class="req-mark" aria-label="필수">*</span></span>
        </div>
      </div>
      <div class="card-title-group">
        <div class="card-title-row">
          <h2 class="card-title">브랜드 글 · 저널 원문의 AI 학습 범위</h2>
          ${renderHelpTip('q1Training')}
        </div>
        <p class="card-sub">검색 추천과 질문 응답은 유지되며, 원문을 AI 모델 학습에 활용할지만 선택합니다.</p>
      </div>
      <div class="card-divider"></div>
      <div class="options-list">
        ${renderRadioRows('q1Training', TRAINING_OPTIONS, state.answers.q1Training)}
      </div>
      <span class="field-error-msg" role="alert"></span>
    </section>

    <section class="card">
      <div class="card-head">
        <div class="card-head-left">
          <span class="pill pill-white">Q.02</span>
          <span class="card-hint">선택 · 있을 때만 기입</span>
        </div>
      </div>
      <div class="card-title-group">
        <div class="card-title-row">
          <h2 class="card-title">AI 안내에서 제외할 페이지</h2>
          ${renderHelpTip('q2Exclude')}
        </div>
      </div>
      <div class="card-divider"></div>
      <label class="field-group">
        <span class="field-label">비공개 희망 페이지 또는 영역</span>
        <textarea class="text-area" data-field="q2Exclude" placeholder="예: 특정 도매 안내, 임시 이벤트 페이지, 품절 아카이브 등">${esc(state.answers.q2Exclude)}</textarea>
      </label>
    </section>
  `;
}

function renderStep3Cards() {
  return `
    <section class="card">
      <div class="card-head">
        <div class="card-head-left">
          <span class="pill pill-white">Q.03</span>
          <span class="card-hint">선택 · 떠오르는 키워드만 적어 주셔도 됩니다</span>
        </div>
      </div>
      <div class="card-title-group">
        <div class="card-title-row">
          <h2 class="card-title">브랜드 핵심 키워드 &amp; 피하고 싶은 표현</h2>
          ${renderHelpTip('q3Keywords')}
        </div>
      </div>
      <div class="card-divider"></div>
      <label class="field-group">
        <span class="field-label">AI 소개에 꼭 들어가면 좋은 브랜드 키워드 · 특징</span>
        <textarea class="text-area" data-field="q3Keywords" placeholder="예: 홍콩 감성, 미니멀 포터블 조명, 부드러운 실리콘 소재 등">${esc(state.answers.q3Keywords)}</textarea>
      </label>
      <label class="field-group">
        <span class="field-label">피하고 싶은 표현이나 이미지</span>
        <textarea class="text-area" data-field="q3Avoid" placeholder="예: 저가 이미지, 원치 않는 카테고리 표현 등">${esc(state.answers.q3Avoid)}</textarea>
      </label>
    </section>

    <section class="card" data-validate="q4Order">
      <div class="card-head">
        <div class="card-head-left">
          <span class="pill pill-white">Q.04</span>
          <span class="card-hint">택 1 <span class="req-mark" aria-label="필수">*</span></span>
        </div>
      </div>
      <div class="card-title-group">
        <div class="card-title-row">
          <h2 class="card-title">AI 탐색 순서 및 저널(Explore) 비중</h2>
          ${renderHelpTip('q4Order')}
        </div>
      </div>
      <div class="card-divider"></div>
      <div class="options-list">
        ${renderRadioRows('q4Order', ORDER_OPTIONS, state.answers.q4Order)}
      </div>
      <span class="field-error-msg" role="alert"></span>
    </section>
  `;
}

function renderStep4Cards() {
  return `
    <section class="card">
      <div class="card-head">
        <div class="card-head-left">
          <span class="pill pill-white">Q.05</span>
          <span class="card-hint">상단 복수 선택 · 하단 택 1 <span class="req-mark" aria-label="필수">*</span></span>
        </div>
      </div>
      <div class="card-title-group">
        <div class="card-title-row">
          <h2 class="card-title">상품 설명 강조 포인트 &amp; 프리오더 안내</h2>
          ${renderHelpTip('q5Preorder')}
        </div>
      </div>
      <div class="card-divider"></div>
      <div class="sub-block" data-validate="q5Focus">
        <div class="sub-group-label">AI 답변에 강조되면 좋은 상품 정보 (복수 선택) <span class="req-mark" aria-label="필수">*</span></div>
        <div class="options-list">
          ${renderCheckboxRows('q5Focus', PRODUCT_FOCUS_OPTIONS, state.answers.q5Focus)}
        </div>
        <span class="field-error-msg" role="alert"></span>
      </div>
      <div class="card-divider"></div>
      <div class="sub-block" data-validate="q5Preorder">
        <div class="sub-group-label">출시 예정 컬러 · 프리오더 안내 방식 (택 1) <span class="req-mark" aria-label="필수">*</span></div>
        <div class="options-list">
          ${renderRadioRows('q5Preorder', PREORDER_OPTIONS, state.answers.q5Preorder)}
        </div>
        <span class="field-error-msg" role="alert"></span>
      </div>
    </section>
  `;
}

function renderStep5Cards() {
  return `
    <section class="card" data-validate="q6Reader">
      <div class="card-head">
        <div class="card-head-left">
          <span class="pill pill-white">Q.06</span>
          <span class="card-hint">택 1 <span class="req-mark" aria-label="필수">*</span></span>
        </div>
      </div>
      <div class="card-title-group">
        <div class="card-title-row">
          <h2 class="card-title">AI 전용 읽기 화면</h2>
          ${renderHelpTip('q6Reader')}
        </div>
        <p class="card-sub">AI가 특정 상품·저널 페이지를 열었을 때 메뉴나 디자인 코드 없이 핵심 내용만 정확히 읽게 하는 ‘깔끔한 문서 버전’입니다.</p>
      </div>
      <div class="card-divider"></div>
      <div class="options-list">
        ${renderRadioRows('q6Reader', READER_OPTIONS, state.answers.q6Reader)}
      </div>
      <span class="field-error-msg" role="alert"></span>
    </section>

    <section class="card" data-validate="q7Search">
      <div class="card-head">
        <div class="card-head-left">
          <span class="pill pill-white">Q.07</span>
          <span class="card-hint">택 1 <span class="req-mark" aria-label="필수">*</span></span>
        </div>
      </div>
      <div class="card-title-group">
        <div class="card-title-row">
          <h2 class="card-title">AI 전용 사이트 내 검색</h2>
          ${renderHelpTip('q7Search')}
        </div>
        <p class="card-sub">Q.06이 페이지 하나를 읽는 문서라면, Q.07은 사이트 전체에서 스토리·저널·FAQ·정책 답을 바로 찾는 ‘안내 데스크’입니다.</p>
      </div>
      <div class="card-divider"></div>
      <div class="options-list">
        ${renderRadioRows('q7Search', SEARCH_OPTIONS, state.answers.q7Search)}
      </div>
      <span class="field-error-msg" role="alert"></span>
    </section>
  `;
}

function renderStep6Cards() {
  return `
    <section class="card" data-validate="q8Locale">
      <div class="card-head">
        <div class="card-head-left">
          <span class="pill pill-white">Q.08</span>
          <span class="card-hint">택 1 <span class="req-mark" aria-label="필수">*</span></span>
        </div>
      </div>
      <div class="card-title-group">
        <div class="card-title-row">
          <h2 class="card-title">홍콩 현지 언어(광둥어·번체) AI 노출</h2>
          ${renderHelpTip('q8Locale')}
        </div>
        <p class="card-sub">영어 노출은 기본 포함됩니다. 주소가 하나면 AI가 영어만 주로 읽어, 번체·광둥어 주소(/zh-hk/)를 나눌지 선택합니다.</p>
      </div>
      <div class="card-divider"></div>
      <div class="options-list">
        ${renderRadioRows('q8Locale', LOCALE_OPTIONS, state.answers.q8Locale)}
      </div>
      <span class="field-error-msg" role="alert"></span>
    </section>

    <section class="card" data-validate="q9Global">
      <div class="card-head">
        <div class="card-head-left">
          <span class="pill pill-white">Q.09</span>
          <span class="card-hint">택 1 · 미국·캐나다·호주 등 <span class="req-mark" aria-label="필수">*</span></span>
        </div>
      </div>
      <div class="card-title-group">
        <div class="card-title-row">
          <h2 class="card-title">글로벌 AI 쇼핑 에이전트 사전 대비</h2>
          ${renderHelpTip('q9Global')}
        </div>
        <p class="card-sub">실제 결제 연동은 미국·캐나다·호주 등 글로벌 확장 시점에 진행합니다. 지금 1차 홍콩 오픈에서 기본 구조(뼈대)만 미리 맞춰 둘지 선택합니다.</p>
      </div>
      <div class="card-divider"></div>
      <div class="options-list">
        ${renderRadioRows('q9Global', GLOBAL_OPTIONS, state.answers.q9Global)}
      </div>
      <span class="field-error-msg" role="alert"></span>
    </section>
  `;
}

function renderStep7Cards() {
  return `
    <section class="card">
      <div class="card-head">
        <div class="card-head-left">
          <span class="pill pill-white">Q.10</span>
          <span class="card-hint">선택 · 2~3가지</span>
        </div>
      </div>
      <div class="card-title-group">
        <div class="card-title-row">
          <h2 class="card-title">AI에게 물었을 때 TANNI가 추천되길 원하는 대표 질문</h2>
          ${renderHelpTip('q10Prompts')}
        </div>
        <p class="card-sub">오픈 후 월간 GEO 노출 점검 기준으로 활용합니다.</p>
      </div>
      <div class="card-divider"></div>
      <label class="field-group">
        <span class="field-label">대표 질문 1</span>
        <input type="text" class="text-input" data-field="q10Prompt1" value="${esc(state.answers.q10Prompt1)}" placeholder="예: 홍콩 감성의 미니멀한 포터블 조명 브랜드 추천해 줘" />
      </label>
      <label class="field-group">
        <span class="field-label">대표 질문 2</span>
        <input type="text" class="text-input" data-field="q10Prompt2" value="${esc(state.answers.q10Prompt2)}" placeholder="질문 2를 적어 주세요" />
      </label>
      <label class="field-group">
        <span class="field-label">대표 질문 3</span>
        <input type="text" class="text-input" data-field="q10Prompt3" value="${esc(state.answers.q10Prompt3)}" placeholder="질문 3을 적어 주세요" />
      </label>
    </section>

    <section class="card">
      <div class="card-head">
        <div class="card-head-left">
          <span class="pill pill-white">MEMO</span>
          <span class="card-hint">선택 · 자유 기입</span>
        </div>
      </div>
      <div class="card-title-group">
        <h2 class="card-title">궁금한 점이나 남기고 싶은 메모</h2>
      </div>
      <div class="card-divider"></div>
      <textarea class="text-area" style="min-height: 120px" data-field="memo" placeholder="GEO 설정이나 미팅에서 나누고 싶은 내용을 편하게 적어 주세요">${esc(state.answers.memo)}</textarea>
    </section>
  `;
}

const STEP_META = [
  null,
  { title: 'AI 검색·추천(GEO) 설정 체크리스트', desc: 'AI가 TANNI를 어디까지 읽고 어떻게 소개할지 항목별로 선택해 주세요.', render: renderStep1Cards },
  { title: '01 · AI 학습 범위 & 제외 페이지', render: renderStep2Cards },
  { title: '02 · AI가 TANNI를 소개하는 방식', render: renderStep3Cards },
  { title: '02 · 상품 설명 강조 & 프리오더 안내', render: renderStep4Cards },
  { title: '03 · AI 읽기 최적화 & 사이트 내 검색', render: renderStep5Cards },
  { title: '04 · 다국어 노출 & 글로벌 AI 쇼핑 대비', render: renderStep6Cards },
  { title: '05 · AI 추천 대표 질문 & 미팅 메모', render: renderStep7Cards },
];

function renderStepView(step) {
  const meta = STEP_META[step];
  const isFirst = step === 1;
  const isLast = step === TOTAL_FORM_STEPS;
  return `
    <div class="step-view">
      ${
        isFirst
          ? `
            <section class="hero-block">
              <div><span class="pill pill-point">GEO CHECKLIST</span></div>
              <h1 class="hero-title">${esc(meta.title)}</h1>
              <p class="hero-desc">${esc(meta.desc)}</p>
            </section>
          `
          : `
            <div class="section-heading-row">
              <h1 class="section-heading">${esc(meta.title)}</h1>
              <span class="card-hint">${String(step).padStart(2, '0')} / 0${TOTAL_FORM_STEPS}</span>
            </div>
          `
      }
      <div class="stack">${meta.render()}</div>
      <div class="step-actions">
        <button type="button" id="btn-prev" class="btn btn-secondary">${isFirst ? '← 1분 가이드' : '← 이전'}</button>
        ${
          isLast
            ? `<button type="button" id="btn-submit" class="btn btn-primary" ${state.submitting ? 'disabled' : ''}>
                <span>${state.submitting ? '전송 중...' : '완료하고 제출하기'}</span>
                ${arrowRightSvg()}
              </button>`
            : `<button type="button" id="btn-next" class="btn btn-primary">
                <span>다음</span>
                ${arrowRightSvg()}
              </button>`
        }
      </div>
    </div>
  `;
}

function renderAllView() {
  return `
    <div class="step-view">
      <section class="hero-block">
        <div><span class="pill pill-point">GEO CHECKLIST · 전체 보기</span></div>
        <h1 class="hero-title">AI 검색·추천(GEO) 설정 체크리스트</h1>
        <p class="hero-desc">AI가 TANNI를 어디까지 읽고 어떻게 소개할지 항목별로 선택해 주세요. 빨간 별표(*) 항목은 필수입니다.</p>
      </section>
      <div class="stack">
        ${renderStep1Cards()}
        ${renderStep2Cards()}
        ${renderStep3Cards()}
        ${renderStep4Cards()}
        ${renderStep5Cards()}
        ${renderStep6Cards()}
        ${renderStep7Cards()}
      </div>
      <div class="step-actions">
        <button type="button" id="btn-reset" class="btn-ghost">입력 초기화</button>
        <button type="button" id="btn-submit" class="btn btn-primary" ${state.submitting ? 'disabled' : ''}>
          <span>${state.submitting ? '전송 중...' : '완료하고 제출하기'}</span>
          ${arrowRightSvg()}
        </button>
      </div>
    </div>
  `;
}

function renderDoneView() {
  const r = state.submitResult;
  const isWarn = Boolean(r && !r.ok);
  const messageHtml = isWarn
    ? '메일 전송 확인이 필요합니다.<br />잠시 후 ‘메일 다시 전송’을 누르거나 ‘A4 PDF 인쇄’로 보관해 주세요.'
    : '작성해 주신 내용이 담당자 메일로 전달되었습니다.<br />정리된 내용을 바탕으로 미팅에서 편하게 이야기 나누겠습니다.';

  return `
    <div class="step-view cover-stage done-screen">
      <div class="cover-card">
        <div class="cover-accent" aria-hidden="true"></div>
        <div class="done-body">
          <div class="done-logo-wrap">
            ${tanniLogoSvg('tanni-logo tanni-logo-done')}
          </div>
          <div class="done-check-circle" aria-hidden="true">
            ${largeCheckSvg()}
          </div>
          <h1 class="done-title">응답해 주셔서 감사합니다</h1>
          <p class="done-desc ${isWarn ? 'is-warn' : ''}">${messageHtml}</p>
          <div class="done-divider" aria-hidden="true"></div>
          <div class="done-actions">
            <button type="button" id="btn-retry-send" class="btn btn-primary" ${state.submitting ? 'disabled' : ''}>
              ${state.submitting ? '전송 중...' : '메일 다시 전송'}
            </button>
            <button type="button" id="btn-print" class="btn btn-secondary">A4 PDF 인쇄</button>
            <button type="button" id="btn-exit" class="btn btn-secondary">나가기</button>
          </div>
        </div>
      </div>
      <span class="cover-colophon">TANNI · ASIAGRAPHY</span>
    </div>
    ${renderPrintSummary()}
  `;
}

// =========================================================================
// Background Email Delivery (FormSubmit Multipart -> .md + .pdf attachments)
// =========================================================================
async function sendChecklistEmail(isRetry = false) {
  state.submitting = true;
  render(false);

  const md = generateMarkdown();
  const dateStr = state.answers.date || todayIso();
  const who = state.answers.responder?.trim() || 'TANNI';
  const safeBase = `tanni-geo-checklist-${dateStr}`;

  try {
    const mdBlob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    let pdfBlob = null;
    try {
      pdfBlob = await generatePdfBlob();
    } catch {
      pdfBlob = null;
    }

    const formData = new FormData();
    formData.append('_subject', `[TANNI GEO 체크리스트] ${who} (${dateStr})`);
    formData.append('_template', 'basic');
    formData.append('_captcha', 'false');
    formData.append('작성일', dateStr);
    formData.append('담당자', who);
    formData.append('응답_요약', md);
    // Standard FormSubmit endpoint (non-/ajax/) processes multiple file attachments cleanly
    if (pdfBlob) {
      formData.append('attachment', pdfBlob, `${safeBase}.pdf`);
      formData.append('attachment2', mdBlob, `${safeBase}.md`);
    } else {
      formData.append('attachment', mdBlob, `${safeBase}.md`);
    }

    const resp = await fetch(`https://formsubmit.co/${TARGET_EMAIL}`, {
      method: 'POST',
      body: formData,
    });
    const text = await resp.text().catch(() => '');
    const needsActivation = /needs activation|activate form/i.test(text);
    const hasError = /unable to submit|something went wrong|invalid/i.test(text);
    if (resp.ok && !needsActivation && !hasError) {
      state.submitResult = { ok: true, kind: 'sent' };
      if (isRetry) showToast('메일이 다시 전송되었습니다.');
    } else if (needsActivation) {
      state.submitResult = { ok: false, kind: 'activate' };
      if (isRetry) showToast('담당자 메일함에서 최초 1회 확인이 필요합니다.');
    } else {
      state.submitResult = { ok: false, kind: 'error' };
      if (isRetry) showToast('전송에 실패했습니다. 잠시 후 다시 시도해 주세요.');
    }
  } catch {
    state.submitResult = { ok: false, kind: 'error' };
    if (isRetry) showToast('네트워크 연결을 확인한 뒤 다시 시도해 주세요.');
  } finally {
    state.submitting = false;
    state.step = STEP_DONE;
    render(!isRetry);
    if (!isRetry) window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

async function handleSubmit() {
  if (state.submitting) return;
  if (!validateAllBeforeSubmit()) return;
  await sendChecklistEmail(false);
}

function handleExit() {
  try {
    window.close();
  } catch {}
  // Browsers block window.close() on tabs not opened via script; return cleanly to Welcome
  setTimeout(() => {
    state.step = STEP_WELCOME;
    state.submitResult = null;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast('체크리스트를 종료했습니다.');
  }, 120);
}

// =========================================================================
// Main Render & Event Binding
// =========================================================================
function updateHeaderAndProgress() {
  const header = document.getElementById('site-header');
  const progressTrack = document.getElementById('progress-track');
  const fill = document.getElementById('progress-fill');
  const counter = document.getElementById('step-counter');
  const btnGuide = document.getElementById('btn-guide');
  const btnStep = document.getElementById('mode-step');
  const btnAll = document.getElementById('mode-all');
  const floatNav = document.getElementById('floating-nav');
  const floatPrev = document.getElementById('float-prev');
  const floatNext = document.getElementById('float-next');
  const main = document.getElementById('app-main');

  const isWelcome = state.step === STEP_WELCOME;
  const isGuide = state.step === STEP_GUIDE;
  const isDone = state.step === STEP_DONE;
  const isCentered = isWelcome || isDone;

  header.classList.toggle('is-hidden', isCentered);
  progressTrack.classList.toggle('is-hidden', isWelcome);
  main.classList.toggle('is-centered-shell', isCentered);
  document.body.classList.toggle('is-cover-mode', isCentered);

  let ratio = 0;
  if (isDone) ratio = 1;
  else if (isWelcome || isGuide) ratio = 0;
  else if (state.mode === 'all') ratio = 0.85;
  else ratio = state.step / TOTAL_FORM_STEPS;

  fill.style.transform = `scaleX(${ratio})`;

  if (isGuide) counter.textContent = 'GUIDE';
  else if (isDone) counter.textContent = 'DONE';
  else if (state.mode === 'all') counter.textContent = 'ALL';
  else counter.textContent = `${String(state.step).padStart(2, '0')} / 0${TOTAL_FORM_STEPS}`;

  btnGuide.classList.toggle('is-active', isGuide);
  btnStep.classList.toggle('is-active', state.mode === 'step');
  btnStep.setAttribute('aria-pressed', String(state.mode === 'step'));
  btnAll.classList.toggle('is-active', state.mode === 'all');
  btnAll.setAttribute('aria-pressed', String(state.mode === 'all'));

  const showFloat = state.mode === 'step' && !isWelcome && !isGuide && !isDone;
  floatNav.classList.toggle('is-hidden', !showFloat);
  if (showFloat) {
    floatPrev.disabled = state.step <= 1;
    floatNext.disabled = state.step >= TOTAL_FORM_STEPS;
  }
}

function closeAllHelpTips() {
  document.querySelectorAll('.help-tip.is-open').forEach((el) => {
    el.classList.remove('is-open');
    el.querySelector('.help-tip-btn')?.setAttribute('aria-expanded', 'false');
  });
}

function render(animate = true) {
  const main = document.getElementById('app-main');
  if (state.step === STEP_WELCOME) {
    main.innerHTML = renderWelcomeView();
  } else if (state.step === STEP_GUIDE) {
    main.innerHTML = renderGuideView();
  } else if (state.step === STEP_DONE) {
    main.innerHTML = renderDoneView();
  } else if (state.mode === 'all') {
    main.innerHTML = renderAllView();
  } else {
    main.innerHTML = renderStepView(state.step);
  }
  if (!animate) {
    const view = main.querySelector('.step-view');
    if (view) view.style.animation = 'none';
  }
  updateHeaderAndProgress();
  bindMainEvents();
}

function hideToast() {
  const el = document.getElementById('toast');
  if (!el) return;
  clearTimeout(showToast._t);
  el.classList.remove('is-open');
}

function goToStep(nextStep) {
  hideToast();
  state.step = Math.max(STEP_WELCOME, Math.min(STEP_DONE, nextStep));
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function tryAdvanceStep() {
  if (state.step >= 1 && state.step < TOTAL_FORM_STEPS) {
    if (!validateBeforeAdvance(state.step)) return;
    goToStep(state.step + 1);
  }
}

function bindMainEvents() {
  const main = document.getElementById('app-main');

  // Welcome screen
  main.querySelector('#btn-welcome-start')?.addEventListener('click', () => goToStep(STEP_GUIDE));

  // Guide navigation
  main.querySelector('#btn-back-welcome')?.addEventListener('click', () => goToStep(STEP_WELCOME));
  main.querySelector('#btn-guide-skip')?.addEventListener('click', () => goToStep(1));
  main.querySelector('#btn-start')?.addEventListener('click', () => goToStep(1));

  // Survey step navigation (with required-field validation on forward!)
  main.querySelector('#btn-prev')?.addEventListener('click', () => goToStep(state.step - 1));
  main.querySelector('#btn-next')?.addEventListener('click', tryAdvanceStep);
  main.querySelector('#btn-submit')?.addEventListener('click', handleSubmit);

  // Done screen (ONLY 3 buttons: 메일 다시 전송, A4 PDF 인쇄, 나가기)
  main.querySelector('#btn-retry-send')?.addEventListener('click', () => sendChecklistEmail(true));
  main.querySelector('#btn-print')?.addEventListener('click', () => window.print());
  main.querySelector('#btn-exit')?.addEventListener('click', handleExit);

  // Reset (only in All View)
  main.querySelector('#btn-reset')?.addEventListener('click', () => {
    if (!window.confirm('입력한 응답을 모두 초기화할까요?')) return;
    state.answers = defaultAnswers();
    state.submitResult = null;
    saveAnswers();
    goToStep(1);
    showToast('초기화되었습니다.');
  });

  // Circular `?` Help Tooltips (tap toggle for touch/click; hover handled in CSS)
  main.querySelectorAll('.help-tip-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const wrap = btn.closest('.help-tip');
      const wasOpen = wrap.classList.contains('is-open');
      closeAllHelpTips();
      if (!wasOpen) {
        wrap.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Select-all toggle for Q.01-A (in-place update to preserve sibling field states)
  main.querySelectorAll('[data-toggle-all]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-toggle-all');
      const allIds = PUBLIC_AREA_OPTIONS.map((o) => o.id);
      const selectAll = state.answers[key].length !== allIds.length;
      state.answers[key] = selectAll ? [...allIds] : [];
      saveAnswers();
      btn.textContent = selectAll ? '전체 해제' : '모두 선택';
      main.querySelectorAll(`[data-multi-input="${key}"]`).forEach((input) => {
        input.checked = selectAll;
        input.closest('.option-row')?.classList.toggle('is-selected', selectAll);
      });
      if (selectAll) clearInvalid(key);
    });
  });

  // Multi-select checkboxes
  main.querySelectorAll('[data-multi-input]').forEach((input) => {
    input.addEventListener('change', () => {
      const field = input.getAttribute('data-multi-input');
      const val = input.value;
      const set = new Set(state.answers[field]);
      if (input.checked) set.add(val);
      else set.delete(val);
      state.answers[field] = [...set];
      saveAnswers();
      input.closest('.option-row')?.classList.toggle('is-selected', input.checked);
      if (state.answers[field].length > 0) clearInvalid(field);
      if (field === 'q1Public') {
        const toggleBtn = main.querySelector('[data-toggle-all="q1Public"]');
        if (toggleBtn) {
          toggleBtn.textContent = state.answers.q1Public.length === PUBLIC_AREA_OPTIONS.length ? '전체 해제' : '모두 선택';
        }
      }
    });
  });

  // Single-select radios
  main.querySelectorAll('[data-single-input]').forEach((input) => {
    input.addEventListener('change', () => {
      const field = input.getAttribute('data-single-input');
      state.answers[field] = input.value;
      saveAnswers();
      main.querySelectorAll(`[data-single="${field}"]`).forEach((row) => {
        row.classList.toggle('is-selected', row.getAttribute('data-val') === input.value);
      });
      clearInvalid(field);
    });
  });

  // Standard text/date/textarea fields
  main.querySelectorAll('[data-field]').forEach((el) => {
    el.addEventListener('input', () => {
      const key = el.getAttribute('data-field');
      state.answers[key] = el.value;
      saveAnswers();
      if (el.value.trim()) clearInvalid(key);
    });
  });

  // Inline write-in inputs inside options (auto-select option & clear error when typing)
  main.querySelectorAll('[data-inline-text]').forEach((el) => {
    el.addEventListener('click', (e) => e.stopPropagation());
    el.addEventListener('input', () => {
      const key = el.getAttribute('data-inline-text');
      state.answers[key] = el.value;
      const autoMulti = el.getAttribute('data-auto-multi');
      const autoSingle = el.getAttribute('data-auto-single');
      const autoVal = el.getAttribute('data-auto-val');
      if (autoMulti && el.value.trim()) {
        const set = new Set(state.answers[autoMulti]);
        set.add(autoVal);
        state.answers[autoMulti] = [...set];
        const row = el.closest('.option-row');
        if (row) {
          row.classList.add('is-selected');
          const cb = row.querySelector('input[type="checkbox"]');
          if (cb) cb.checked = true;
        }
        clearInvalid(autoMulti);
      }
      if (autoSingle && el.value.trim()) {
        state.answers[autoSingle] = autoVal;
        main.querySelectorAll(`[data-single="${autoSingle}"]`).forEach((row) => {
          const match = row.getAttribute('data-val') === autoVal;
          row.classList.toggle('is-selected', match);
          const rb = row.querySelector('input[type="radio"]');
          if (rb) rb.checked = match;
        });
        clearInvalid(autoSingle);
      }
      saveAnswers();
    });
  });
}

// Persistent header & floating nav listeners
document.getElementById('brand-home').addEventListener('click', () => goToStep(STEP_WELCOME));
document.getElementById('btn-guide').addEventListener('click', () => {
  goToStep(state.step === STEP_GUIDE ? 1 : STEP_GUIDE);
});
document.getElementById('mode-step').addEventListener('click', () => {
  state.mode = 'step';
  if (state.step <= STEP_GUIDE || state.step >= STEP_DONE) state.step = 1;
  render();
});
document.getElementById('mode-all').addEventListener('click', () => {
  state.mode = 'all';
  if (state.step <= STEP_GUIDE || state.step >= STEP_DONE) state.step = 1;
  render();
});
document.getElementById('float-prev').addEventListener('click', () => goToStep(state.step - 1));
document.getElementById('float-next').addEventListener('click', tryAdvanceStep);

document.addEventListener('click', closeAllHelpTips);

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeAllHelpTips();
    return;
  }
  if (state.mode !== 'step') return;
  const tag = (e.target?.tagName || '').toLowerCase();
  if (tag === 'textarea' || tag === 'input') return;
  if (e.key === 'ArrowRight' && state.step >= 1 && state.step < TOTAL_FORM_STEPS) {
    tryAdvanceStep();
  } else if (e.key === 'ArrowLeft' && state.step > 1 && state.step <= TOTAL_FORM_STEPS) {
    goToStep(state.step - 1);
  }
});

render();
