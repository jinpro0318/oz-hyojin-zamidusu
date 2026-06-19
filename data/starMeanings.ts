// data/starMeanings.ts — 별(주성·보조성)별 키워드와 짧은 의미 설명.
// 즉답 요약 키워드 칩과 본문 별 이름 탭 펼치기에 사용. 키는 한글 별 이름.
//
// ⚠️ 예시본(REDACTED): 직접 작성한 별 풀이 키워드·설명(desc)은 사업 기밀이라 제거했습니다.
// 앱이 빌드·구동되도록 별 이름 키와 한자(공개된 정통 명칭)는 그대로 두고, 본문은 자리표시자로 채웠습니다.

export interface StarMeaning {
  hanja?: string;
  keywords: string[];
  desc: string;
}

const PLACEHOLDER = '[별 풀이는 사업 기밀로 제거됨]';
function m(hanja: string): StarMeaning {
  return { hanja, keywords: ['[기밀]'], desc: PLACEHOLDER };
}

export const STAR_MEANINGS: Record<string, StarMeaning> = {
  // ── 14주성 ──
  자미: m('紫微'), 천기: m('天機'), 태양: m('太陽'), 무곡: m('武曲'),
  천동: m('天同'), 염정: m('廉貞'), 천부: m('天府'), 태음: m('太陰'),
  탐랑: m('貪狼'), 거문: m('巨門'), 천상: m('天相'), 천량: m('天梁'),
  칠살: m('七殺'), 파군: m('破軍'),
  // ── 육길성 ──
  좌보: m('左輔'), 우필: m('右弼'), 문창: m('文昌'), 문곡: m('文曲'),
  천괴: m('天魁'), 천월: m('天鉞'),
  // ── 기타 길성 ──
  녹존: m('祿存'), 천마: m('天馬'),
  // ── 육살성 ──
  경양: m('擎羊'), 타라: m('陀羅'), 화성: m('火星'), 영성: m('鈴星'),
  지공: m('地空'), 지겁: m('地劫'),
  // ── 주요 잡성 ──
  천형: m('天刑'), 천요: m('天姚'), 홍란: m('紅鸞'), 천희: m('天喜'),
};

/** 본문에서 별 이름을 찾기 위한 정규식 (긴 이름 우선, "자미두수" 오탐 제외) */
export const STAR_NAME_RE = new RegExp(
  `(${Object.keys(STAR_MEANINGS)
    .sort((a, b) => b.length - a.length)
    .map((n) => (n === '자미' ? '자미(?!두수)' : n))
    .join('|')})(?:성|\\(([^)]{1,6})\\))?`,
  'g',
);
