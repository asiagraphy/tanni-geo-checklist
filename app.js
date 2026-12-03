const TARGET_EMAIL = 'asiagraphy.kr@gmail.com';
const STORAGE_KEY = 'tanni-geo-checklist-state-v1';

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
  { id: 'apply-core', label: '상품·컬렉션·저널·FAQ·정책 핵심 페이지에 AI 전용 읽기 화면 적용', rec: true },
  { id: 'seo-first', label: '1차 오픈에는 기본 SEO·구조화 데이터만 적용 후 추후 도입' },
  { id: 'cf-pro', label: '추후 Cloudflare Pro 전환 시 자동 변환 기능과 함께 적용' },
];

const SEARCH_OPTIONS = [
  { id: 'open-together', label: '브랜드 스토리·저널·FAQ·정책 중심으로 함께 오픈', rec: true },
  { id: 'open-later', label: '1차 오픈 이후 저널·FAQ 콘텐츠가 쌓이면 오픈' },
  { id: 'not-needed', label: '당장은 불필요' },
];

const LOCALE_OPTIONS = [
  { id: 'split-url', label: '언어별 주소(/zh-hk/ 등)를 나누어 현지어 검색·AI 답변에도 별도 노출', rec: true },
  { id: 'single-en', label: '단일 주소로 유지하고 영어 중심 검색·AI 노출부터 시작' },
];

const GLOBAL_OPTIONS = [
  { id: 'prep-skeleton', label: '1차 홍콩 오픈 일정에 무리 없는 선에서 표준 상품 주소·안내 뼈대만 미리 준비', rec: true },
  { id: 'prep-later', label: '글로벌 확장 시점이 정해졌을 때 별도 준비' },
];

const SAFETY_DEFAULTS = [
  ['01', '오픈 전 비공개 유지', '사이트가 완성되기 전까지 임시 화면과 테스트 이미지가 검색·AI에 노출되지 않습니다.'],
  ['02', '상품 · 정책 정보 구조화', '상품명, 가격, 옵션, 소재, 치수, 배송·반품 기준을 검색과 AI가 정확히 읽도록 정리합니다.'],
  ['03', '내부 연락처 보호', '외부에 공개되는 AI 안내 문서에는 비공개 이메일이나 전화번호가 들어가지 않습니다.'],
  ['04', '정상 AI 봇 접근 허용', '악성 봇은 차단하되, 정상적인 검색과 AI 추천 봇은 문제없이 읽을 수 있게 관리합니다.'],
  ['05', 'AI 유입 확인 환경', '오픈 후 ChatGPT·Perplexity 등 AI 검색을 통해 들어온 방문과 구매 흐름을 확인할 수 있습니다.'],
];

const CHANGE_STEPS = [
  ['01', '바꾸고 싶은 방향 한 줄', '예: “다음 달부터 저널 글은 AI 학습을 막고 싶어요”, “새 캠페인 페이지는 검색에서 빼 주세요”, “브랜드 소개 문구를 고쳐 주세요”'],
  ['02', '적용 대상과 원하시는 시점', '예: 사이트 전체 / 특정 저널이나 상품 / 다음 신상품 출시 전까지'],
  ['03', '바뀐 뒤 기대하시는 모습', '예: “ChatGPT에서 우리 브랜드 설명이 새 문구대로 나오면 좋겠어요”'],
];

const TOTAL_FORM_STEPS = 7; // Steps 1..7 are form steps; 0 = Guide; 8 = Done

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

const state = {
  mode: 'step', // 'step' | 'all'
  step: 0,      // 0 = Guide, 1..7 = Survey steps, 8 = Submitted Done
  answers: loadAnswers(),
  submitting: false,
  submitResult: null, // { ok: boolean, message: string }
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

function arrowRightSvg() {
  return `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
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
// Markdown Generator (exact structured .md ready for project docs & email)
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

function renderGuideView() {
  return `
    <div class="step-view">
      <section class="hero-block">
        <div><span class="pill pill-point">CONCEPT GUIDE</span></div>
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
            <p class="card-sub">별도로 체크하지 않으셔도 기본으로 함께 적용되는 5가지 항목입니다.</p>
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
            <h2 class="card-title">운영 중 GEO 전략을 바꾸고 싶을 때</h2>
            <p class="card-sub">어려운 기술 용어를 고민하지 마시고 평소 소통 채널(ASIAGRAPHY)로 아래 세 가지만 편하게 알려 주세요.</p>
          </div>
          <div class="card-divider"></div>
          <div class="safety-list">
            ${CHANGE_STEPS.map(
              ([num, title, desc]) => `
                <div class="safety-row">
                  <span class="safety-num" style="background: var(--surface)">${num}</span>
                  <div class="safety-body">
                    <strong>${esc(title)}</strong>
                    <span>${esc(desc)}</span>
                  </div>
                </div>
              `
            ).join('')}
          </div>
          <p class="card-hint">가벼운 설정 변경(크롤러 정책·소개 문구 조정)과 신규 기능 추가 여부는 요청 주실 때 부담 없게 먼저 안내해 드립니다.</p>
        </section>
      </div>

      <div class="step-actions">
        <span class="card-hint">소요 시간 약 2~3분 · 중간 저장 자동 지원</span>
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
        <label class="field-group">
          <span class="field-label">담당자</span>
          <input type="text" class="text-input" data-field="responder" value="${esc(state.answers.responder)}" placeholder="성함 또는 닉네임 (예: Jenny)" />
        </label>
      </div>
    </section>

    <section class="card">
      <div class="card-head">
        <div class="card-head-left">
          <span class="pill pill-white">Q.01-A</span>
          <span class="card-hint">공개할 항목 체크</span>
        </div>
        <div class="card-head-left">
          <button type="button" class="select-all-btn" data-toggle-all="q1Public">${allPublicSelected ? '전체 해제' : '모두 선택'}</button>
          <span class="pill pill-point">전체 추천</span>
        </div>
      </div>
      <div class="card-title-group">
        <h2 class="card-title">AI에 기본 공개할 영역</h2>
        <p class="card-sub">고객 질문에 정확히 답할 수 있도록 공개를 권장하는 기본 영역입니다.</p>
      </div>
      <div class="card-divider"></div>
      <div class="options-list">
        ${renderCheckboxRows('q1Public', PUBLIC_AREA_OPTIONS, state.answers.q1Public)}
      </div>
    </section>
  `;
}

function renderStep2Cards() {
  return `
    <section class="card">
      <div class="card-head">
        <div class="card-head-left">
          <span class="pill pill-white">Q.01-B</span>
          <span class="card-hint">택 1</span>
        </div>
        <span class="pill pill-neutral">오픈 후 변경 가능</span>
      </div>
      <div class="card-title-group">
        <h2 class="card-title">브랜드 글 · 저널 원문의 AI 학습 범위</h2>
        <p class="card-sub">검색 추천과 질문 응답은 유지되며, 원문을 AI 모델 학습에 활용할지만 선택합니다.</p>
      </div>
      <div class="card-divider"></div>
      <div class="options-list">
        ${renderRadioRows('q1Training', TRAINING_OPTIONS, state.answers.q1Training)}
      </div>
    </section>

    <section class="card">
      <div class="card-head">
        <div class="card-head-left">
          <span class="pill pill-white">Q.02</span>
          <span class="card-hint">있을 때만 기입</span>
        </div>
      </div>
      <div class="card-title-group">
        <h2 class="card-title">AI 안내에서 제외할 페이지</h2>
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
          <span class="card-hint">떠오르는 키워드만 적어 주셔도 됩니다</span>
        </div>
      </div>
      <div class="card-title-group">
        <h2 class="card-title">브랜드 핵심 키워드 &amp; 피하고 싶은 표현</h2>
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

    <section class="card">
      <div class="card-head">
        <div class="card-head-left">
          <span class="pill pill-white">Q.04</span>
          <span class="card-hint">택 1</span>
        </div>
      </div>
      <div class="card-title-group">
        <h2 class="card-title">AI 탐색 순서 및 저널(Explore) 비중</h2>
      </div>
      <div class="card-divider"></div>
      <div class="options-list">
        ${renderRadioRows('q4Order', ORDER_OPTIONS, state.answers.q4Order)}
      </div>
    </section>
  `;
}

function renderStep4Cards() {
  return `
    <section class="card">
      <div class="card-head">
        <div class="card-head-left">
          <span class="pill pill-white">Q.05</span>
          <span class="card-hint">상단 복수 선택 · 하단 택 1</span>
        </div>
      </div>
      <div class="card-title-group">
        <h2 class="card-title">상품 설명 강조 포인트 &amp; 프리오더 안내</h2>
      </div>
      <div class="card-divider"></div>
      <div class="sub-group-label">AI 답변에 강조되면 좋은 상품 정보 (복수 선택)</div>
      <div class="options-list">
        ${renderCheckboxRows('q5Focus', PRODUCT_FOCUS_OPTIONS, state.answers.q5Focus)}
      </div>
      <div class="card-divider"></div>
      <div class="sub-group-label">출시 예정 컬러 · 프리오더 안내 방식 (택 1)</div>
      <div class="options-list">
        ${renderRadioRows('q5Preorder', PREORDER_OPTIONS, state.answers.q5Preorder)}
      </div>
    </section>
  `;
}

function renderStep5Cards() {
  return `
    <section class="card">
      <div class="card-head">
        <div class="card-head-left">
          <span class="pill pill-white">Q.06</span>
          <span class="card-hint">택 1</span>
        </div>
      </div>
      <div class="card-title-group">
        <h2 class="card-title">AI 전용 읽기 화면</h2>
        <p class="card-sub">디자인 요소 없이 상품 스펙·저널·FAQ를 깔끔한 문서로 전달합니다.</p>
      </div>
      <div class="card-divider"></div>
      <div class="options-list">
        ${renderRadioRows('q6Reader', READER_OPTIONS, state.answers.q6Reader)}
      </div>
    </section>

    <section class="card">
      <div class="card-head">
        <div class="card-head-left">
          <span class="pill pill-white">Q.07</span>
          <span class="card-hint">택 1</span>
        </div>
      </div>
      <div class="card-title-group">
        <h2 class="card-title">AI 전용 사이트 내 검색</h2>
        <p class="card-sub">AI가 스토리·저널·FAQ·정책을 자연어로 바로 찾을 수 있게 합니다.</p>
      </div>
      <div class="card-divider"></div>
      <div class="options-list">
        ${renderRadioRows('q7Search', SEARCH_OPTIONS, state.answers.q7Search)}
      </div>
    </section>
  `;
}

function renderStep6Cards() {
  return `
    <section class="card">
      <div class="card-head">
        <div class="card-head-left">
          <span class="pill pill-white">Q.08</span>
          <span class="card-hint">택 1</span>
        </div>
      </div>
      <div class="card-title-group">
        <h2 class="card-title">홍콩 현지 언어(광둥어·번체) AI 노출</h2>
      </div>
      <div class="card-divider"></div>
      <div class="options-list">
        ${renderRadioRows('q8Locale', LOCALE_OPTIONS, state.answers.q8Locale)}
      </div>
    </section>

    <section class="card">
      <div class="card-head">
        <div class="card-head-left">
          <span class="pill pill-white">Q.09</span>
          <span class="card-hint">택 1 · 미국·캐나다·호주 등</span>
        </div>
      </div>
      <div class="card-title-group">
        <h2 class="card-title">글로벌 AI 쇼핑 에이전트 사전 대비</h2>
      </div>
      <div class="card-divider"></div>
      <div class="options-list">
        ${renderRadioRows('q9Global', GLOBAL_OPTIONS, state.answers.q9Global)}
      </div>
    </section>
  `;
}

function renderStep7Cards() {
  return `
    <section class="card">
      <div class="card-head">
        <div class="card-head-left">
          <span class="pill pill-white">Q.10</span>
          <span class="card-hint">2~3가지</span>
        </div>
      </div>
      <div class="card-title-group">
        <h2 class="card-title">AI에게 물었을 때 TANNI가 추천되길 원하는 대표 질문</h2>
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
          <span class="card-hint">자유 기입</span>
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
  { title: 'AI 검색·추천(GEO) 설정 체크리스트', desc: 'AI가 TANNI를 어디까지 읽고 어떻게 소개할지 편하게 체크해 주세요. 오픈 후에도 언제든 변경할 수 있습니다.', render: renderStep1Cards },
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
        <p class="hero-desc">AI가 TANNI를 어디까지 읽고 어떻게 소개할지 편하게 체크해 주세요. 오픈 후에도 언제든 변경할 수 있습니다.</p>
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
  const md = generateMarkdown();
  const r = state.submitResult;
  const mailtoSubject = encodeURIComponent(`[TANNI GEO 체크리스트] ${state.answers.responder || '응답'} (${state.answers.date || todayIso()})`);
  const mailtoBody = encodeURIComponent(md);
  return `
    <div class="step-view">
      <section class="hero-block">
        <div><span class="pill pill-point">COMPLETED</span></div>
        <h1 class="hero-title">체크리스트가 정리되었습니다</h1>
        <p class="hero-desc">응답 내용이 마크다운(.md) 형식으로 생성되었습니다. 아래에서 바로 내려받거나 복사하실 수 있습니다.</p>
      </section>

      <div class="stack">
        ${
          r
            ? `<div class="status-banner ${r.ok ? 'is-success' : 'is-warn'}">
                <div>
                  <strong>${r.ok ? '이메일 전송 완료' : '이메일 자동 전송을 확인해 주세요'}</strong>
                  <p>${esc(r.message)}</p>
                </div>
              </div>`
            : ''
        }

        <div class="done-actions">
          <button type="button" id="btn-download-md" class="btn btn-primary">.md 파일 다운로드</button>
          <button type="button" id="btn-copy-md" class="btn btn-secondary">.md 내용 복사</button>
          <button type="button" id="btn-print" class="btn btn-secondary">A4 인쇄 / PDF 저장</button>
          ${
            r && !r.ok
              ? `<button type="button" id="btn-retry-send" class="btn btn-accent">메일 다시 전송</button>
                 <a class="btn btn-secondary" style="text-decoration:none" href="mailto:${TARGET_EMAIL}?subject=${mailtoSubject}&body=${mailtoBody}">메일 앱으로 보내기</a>`
              : ''
          }
        </div>

        <section class="card card-white">
          <div class="card-head">
            <span class="card-hint">생성된 마크다운 (.md) 미리보기</span>
            <span class="pill pill-neutral">tanni-geo-checklist-${esc(state.answers.date || todayIso())}.md</span>
          </div>
          <pre class="md-preview" id="md-preview">${esc(md)}</pre>
        </section>
      </div>

      <div class="step-actions">
        <button type="button" id="btn-edit-again" class="btn btn-secondary">← 돌아가서 수정하기</button>
        <button type="button" id="btn-reset" class="btn-ghost">새로 작성하기</button>
      </div>
    </div>
  `;
}

// =========================================================================
// Submission (FormSubmit AJAX -> asiagraphy.kr@gmail.com)
// =========================================================================
async function submitChecklist() {
  state.submitting = true;
  render();

  const md = generateMarkdown();
  const dateStr = state.answers.date || todayIso();
  const who = state.answers.responder?.trim() || 'TANNI';

  try {
    const resp = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: `[TANNI GEO 체크리스트] ${who} (${dateStr})`,
        _template: 'basic',
        _captcha: 'false',
        작성일: dateStr,
        담당자: who,
        응답_마크다운_MD: md,
      }),
    });
    const data = await resp.json().catch(() => ({}));
    if (resp.ok && (data.success === 'true' || data.success === true)) {
      state.submitResult = {
        ok: true,
        message: `${TARGET_EMAIL} 주소로 체크리스트(.md) 전문이 전송되었습니다.`,
      };
    } else if (data.message && /activate/i.test(data.message)) {
      state.submitResult = {
        ok: false,
        message: `${TARGET_EMAIL} 메일함으로 FormSubmit 1회 승인 메일이 발송되었습니다. 승인 링크를 한 번 클릭한 뒤 ‘메일 다시 전송’을 눌러 주세요. (.md 다운로드는 지금 바로 가능합니다)`,
      };
    } else {
      state.submitResult = {
        ok: false,
        message: `자동 전송에 실패했습니다(${resp.status || '네트워크 확인 필요'}). 아래에서 다시 전송하거나 .md 파일을 바로 내려받아 전달해 주세요.`,
      };
    }
  } catch {
    state.submitResult = {
      ok: false,
      message: '네트워크 연결 문제로 메일 전송에 실패했습니다. 연결 확인 후 다시 전송하거나 .md 파일을 바로 내려받아 전달해 주세요.',
    };
  } finally {
    state.submitting = false;
    state.step = TOTAL_FORM_STEPS + 1;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function downloadMarkdown() {
  const md = generateMarkdown();
  const filename = `tanni-geo-checklist-${state.answers.date || todayIso()}.md`;
  const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast(`${filename} 저장됨`);
}

async function copyMarkdown() {
  try {
    await navigator.clipboard.writeText(generateMarkdown());
    showToast('마크다운(.md) 내용이 복사되었습니다.');
  } catch {
    showToast('복사에 실패했습니다. 아래 미리보기에서 직접 선택해 주세요.');
  }
}

// =========================================================================
// Main Render & Event Binding
// =========================================================================
function updateHeaderAndProgress() {
  const fill = document.getElementById('progress-fill');
  const counter = document.getElementById('step-counter');
  const btnGuide = document.getElementById('btn-guide');
  const btnStep = document.getElementById('mode-step');
  const btnAll = document.getElementById('mode-all');
  const floatNav = document.getElementById('floating-nav');
  const floatPrev = document.getElementById('float-prev');
  const floatNext = document.getElementById('float-next');

  const isDone = state.step > TOTAL_FORM_STEPS;
  const isGuide = state.step === 0;

  let ratio = 0;
  if (isDone) ratio = 1;
  else if (state.mode === 'all' && !isGuide) ratio = 0.85;
  else if (!isGuide) ratio = state.step / TOTAL_FORM_STEPS;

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

  const showFloat = state.mode === 'step' && !isGuide && !isDone;
  floatNav.classList.toggle('is-hidden', !showFloat);
  if (showFloat) {
    floatPrev.disabled = state.step <= 1;
    floatNext.disabled = state.step >= TOTAL_FORM_STEPS;
  }
}

function render(animate = true) {
  const main = document.getElementById('app-main');
  if (state.step === 0) {
    main.innerHTML = renderGuideView();
  } else if (state.step > TOTAL_FORM_STEPS) {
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

function goToStep(nextStep) {
  state.step = Math.max(0, Math.min(TOTAL_FORM_STEPS + 1, nextStep));
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function bindMainEvents() {
  const main = document.getElementById('app-main');

  // Start from Guide
  main.querySelector('#btn-start')?.addEventListener('click', () => goToStep(1));
  main.querySelector('#btn-prev')?.addEventListener('click', () => goToStep(state.step - 1));
  main.querySelector('#btn-next')?.addEventListener('click', () => goToStep(state.step + 1));
  main.querySelector('#btn-submit')?.addEventListener('click', () => submitChecklist());
  main.querySelector('#btn-retry-send')?.addEventListener('click', () => submitChecklist());
  main.querySelector('#btn-download-md')?.addEventListener('click', downloadMarkdown);
  main.querySelector('#btn-copy-md')?.addEventListener('click', copyMarkdown);
  main.querySelector('#btn-print')?.addEventListener('click', () => window.print());
  main.querySelector('#btn-edit-again')?.addEventListener('click', () => goToStep(state.mode === 'all' ? 1 : TOTAL_FORM_STEPS));
  main.querySelector('#btn-reset')?.addEventListener('click', () => {
    if (!window.confirm('입력한 응답을 모두 초기화할까요?')) return;
    state.answers = defaultAnswers();
    state.submitResult = null;
    saveAnswers();
    goToStep(1);
    showToast('초기화되었습니다.');
  });

  // Select-all toggle for Q.01-A
  main.querySelectorAll('[data-toggle-all]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-toggle-all');
      const allIds = PUBLIC_AREA_OPTIONS.map((o) => o.id);
      state.answers[key] = state.answers[key].length === allIds.length ? [] : [...allIds];
      saveAnswers();
      render(false);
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
      // Update select-all button label if Q.01-A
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
    });
  });

  // Standard text/date/textarea fields
  main.querySelectorAll('[data-field]').forEach((el) => {
    el.addEventListener('input', () => {
      state.answers[el.getAttribute('data-field')] = el.value;
      saveAnswers();
    });
  });

  // Inline write-in inputs inside options (auto-select option when typing!)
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
      }
      if (autoSingle && el.value.trim()) {
        state.answers[autoSingle] = autoVal;
        main.querySelectorAll(`[data-single="${autoSingle}"]`).forEach((row) => {
          const match = row.getAttribute('data-val') === autoVal;
          row.classList.toggle('is-selected', match);
          const rb = row.querySelector('input[type="radio"]');
          if (rb) rb.checked = match;
        });
      }
      saveAnswers();
    });
  });
}

// Persistent header & floating nav listeners
document.getElementById('brand-home').addEventListener('click', () => goToStep(0));
document.getElementById('btn-guide').addEventListener('click', () => {
  goToStep(state.step === 0 ? 1 : 0);
});
document.getElementById('mode-step').addEventListener('click', () => {
  state.mode = 'step';
  if (state.step === 0) state.step = 1;
  if (state.step > TOTAL_FORM_STEPS) state.step = 1;
  render();
});
document.getElementById('mode-all').addEventListener('click', () => {
  state.mode = 'all';
  if (state.step === 0 || state.step > TOTAL_FORM_STEPS) state.step = 1;
  render();
});
document.getElementById('float-prev').addEventListener('click', () => goToStep(state.step - 1));
document.getElementById('float-next').addEventListener('click', () => goToStep(state.step + 1));

window.addEventListener('keydown', (e) => {
  if (state.mode !== 'step') return;
  const tag = (e.target?.tagName || '').toLowerCase();
  if (tag === 'textarea' || tag === 'input') return;
  if (e.key === 'ArrowRight' && state.step < TOTAL_FORM_STEPS) {
    goToStep(state.step + 1);
  } else if (e.key === 'ArrowLeft' && state.step > 0 && state.step <= TOTAL_FORM_STEPS) {
    goToStep(state.step - 1);
  }
});

render();
