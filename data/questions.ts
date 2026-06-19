// data/questions.ts — per-area suggested questions (영역 특화 추천 질문)
//
// ⚠️ 예시본(REDACTED): 직접 작성한 추천 질문·예시 답변 카피는 사업 기밀이라 제거했습니다.
// 앱이 빌드·구동되도록 키(命宮 등)와 자료구조는 그대로 두고, 본문은 자리표시자로 채웠습니다.
import type { SuggestedQuestion } from '@/lib/ziwei-types';

const Q: SuggestedQuestion[] = [
  { q: '[추천 질문은 사업 기밀로 제거됨]', a: '[예시 답변은 사업 기밀로 제거됨]' },
];

export const QUESTIONS: Record<string, SuggestedQuestion[]> = {
  命宮: Q,
  財帛宮: Q,
  夫妻宮: Q,
  官祿宮: Q,
  疾厄宮: Q,
  田宅宮: Q,
  遷移宮: Q,
  奴僕宮: Q,
  福德宮: Q,
  父母宮: Q,
  兄弟宮: Q,
  子女宮: Q,
};
