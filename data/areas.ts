// data/areas.ts — the 12 palaces / life-areas (single source of truth)
// ⚠️ 예시본: 각 궁의 한 줄 해석 카피(line)는 사업 기밀(= areaInfo 헤드라인)이라 제거했습니다.
// 궁 구조·배치·주성/밝기(공개된 정통 자미두수 표기)는 앱 구동을 위해 유지합니다.
import type { Area } from '@/lib/ziwei-types';

const L = '[해석 카피는 사업 기밀로 제거됨]';

export const AREAS: Area[] = [
  { h: '宅', ko: '집·가정', cn: '田宅宮', c: 1, r: 1, stars: ['廉貞', '天相'], br: '廟', line: L },
  { h: '官', ko: '직업·커리어', cn: '官祿宮', c: 2, r: 1, stars: ['天梁'], br: '旺', line: L },
  { h: '友', ko: '대인관계', cn: '奴僕宮', c: 3, r: 1, stars: ['七殺'], br: '平', line: L },
  { h: '遷', ko: '이동·해외', cn: '遷移宮', c: 4, r: 1, stars: ['天同'], br: '陷', line: L },
  { h: '福', ko: '복·취미', cn: '福德宮', c: 1, r: 2, stars: ['巨門'], br: '廟', line: L },
  { h: '疾', ko: '건강·체질', cn: '疾厄宮', c: 4, r: 2, stars: ['武曲'], br: '旺', line: L },
  { h: '父', ko: '부모·윗사람', cn: '父母宮', c: 1, r: 3, stars: ['貪狼'], br: '平', line: L },
  { h: '財', ko: '돈·재물', cn: '財帛宮', c: 4, r: 3, stars: ['太陽'], br: '廟', line: L },
  { h: '命', ko: '나·성격', cn: '命宮', c: 1, r: 4, stars: ['紫微', '天府'], br: '廟', line: L, sel: true },
  { h: '兄', ko: '형제·친구', cn: '兄弟宮', c: 2, r: 4, stars: ['天機'], br: '旺', line: L },
  { h: '妻', ko: '연애·결혼', cn: '夫妻宮', c: 3, r: 4, stars: ['太陰'], br: '平', line: L },
  { h: '子', ko: '자녀·후배', cn: '子女宮', c: 4, r: 4, stars: ['破軍'], br: '陷', line: L },
];
