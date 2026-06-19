// data/areaInfo.ts — 궁별 풀이 카피 (정적 데이터)
//   headline : 한 줄 요약 / summary : 무료 간단 풀이 / detail : 회원 전용 상세 풀이 / scope : 자리 설명
//
// ⚠️ 예시본(REDACTED): 직접 작성한 12궁 해석 카피(summary·detail)는 사업 기밀이라 제거했습니다.
// 앱이 빌드·구동되도록 키(命宮 등)와 자료구조는 그대로 두고, 본문만 자리표시자로 채웠습니다.
import type { AreaDetail } from '@/lib/ziwei-types';

const PLACEHOLDER = '[해석 콘텐츠는 사업 기밀로 제거됨]';

function stub(scope: string): AreaDetail {
  return { headline: PLACEHOLDER, scope, summary: PLACEHOLDER, detail: PLACEHOLDER };
}

export const AREA_INFO: Record<string, AreaDetail> = {
  命宮: stub('나라는 사람의 타고난 성격과 인생의 큰 줄기를 보는 자리예요.'),
  財帛宮: stub('돈을 어떻게 벌고 쓰는지, 재물의 흐름을 보는 자리예요.'),
  夫妻宮: stub('연애와 결혼, 배우자와의 인연을 보는 자리예요.'),
  官祿宮: stub('직업과 사회적 성취, 명예를 보는 자리예요.'),
  疾厄宮: stub('타고난 체질과 건강의 약한 고리를 보는 자리예요.'),
  田宅宮: stub('집, 부동산, 가정 환경을 보는 자리예요.'),
  遷移宮: stub('이동, 여행, 해외 등 바깥에서의 운을 보는 자리예요.'),
  奴僕宮: stub('친구, 동료, 아랫사람 등 인간관계를 보는 자리예요.'),
  福德宮: stub('마음의 평안, 취미, 정신적 복을 보는 자리예요.'),
  父母宮: stub('부모, 윗사람, 문서·계약 운을 보는 자리예요.'),
  兄弟宮: stub('형제, 가까운 친구, 동업 관계를 보는 자리예요.'),
  子女宮: stub('자녀, 후배, 새로 시작하는 일을 보는 자리예요.'),
};
