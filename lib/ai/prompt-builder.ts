import type { AstrolabePayload, StarLite } from "@/lib/iztro/types";
import { starHanja, brightnessLabel } from "@/lib/star-names";

// ⚠️ 예시본(REDACTED): 실제 서비스의 프롬프트 엔지니어링(상담 톤·답변 스타일·세부 지시문)은
// 사업 기밀이라 제거했습니다. export 시그니처와 명반 데이터 직렬화 로직은 빌드가 되도록 유지하고,
// 프롬프트 본문은 자리표시자(placeholder)로 대체했습니다. 실제 값은 비공개입니다.

// 초기 궁 풀이 캐시(PalaceReading)의 promptVersion 키. 프롬프트 의미가 바뀌면 수동으로 올린다.
export const PROMPT_VERSION = "example";

// 모든 AI 풀이에 공통 적용하는 답변 스타일 (원문 비공개).
export const SAJU_KID_STYLE = `## 답변 스타일
[REDACTED — 공통 답변 스타일 지시문은 사업 기밀로 제거됨]`;

// 궁별/종합 풀이 전용 대화형 상담 톤 (원문 비공개).
export const CONSULT_STYLE = `## 답변 방식
[REDACTED — 대화형 상담 톤 지시문은 사업 기밀로 제거됨]`;

// 별 한 개를 프롬프트용 텍스트로: "천동(天同, 밝게)·화록".
function formatStar(s: StarLite): string {
  const hj = starHanja(s.name);
  const lbl = brightnessLabel(s.brightness);
  const paren = [hj !== s.name ? hj : null, lbl || null].filter(Boolean).join(", ");
  return `${s.name}${paren ? `(${paren})` : ""}${s.mutagen ? `·${s.mutagen}` : ""}`;
}

function palaceLines(p: AstrolabePayload): string {
  return p.palaces
    .map((pal) => {
      const stars = pal.majorStars.map(formatStar).join(", ");
      return `- ${pal.name}(${pal.heavenlyStem}${pal.earthlyBranch}): ${stars || "공궁(空宮)"}`;
    })
    .join("\n");
}

export function buildSystemPrompt(opts: {
  payload: AstrolabePayload;
  subjectName?: string | null;
  gender: string;
  plan: "FREE" | "PREMIUM" | "PRO";
  palaceKey?: string;
  age?: number;
}) {
  const { payload: p, subjectName, gender, palaceKey } = opts;
  return `[REDACTED 시스템 프롬프트 — 사업 기밀]

[사용자 명반]
- 본명: ${subjectName ?? "익명"} (${gender === "MALE" ? "남" : "여"})
- 오행국: ${p.fiveElementsClass}${palaceKey ? `\n- 주제 궁: ${palaceKey}` : ""}

[12궁 주성·사화]
${palaceLines(p)}

${CONSULT_STYLE}`;
}

// ── 깊은 풀이(궁을 "가로지르는" 종합) ──
export const DEEP_SECTION = "all";

export const DEEP_READING_INIT_PROMPT = "[REDACTED — 12궁 전체풀이 초기 프롬프트]";

export function buildDeepReadingPrompt(opts: {
  payload: AstrolabePayload;
  subjectName?: string | null;
  gender: string;
  plan: "FREE" | "PREMIUM" | "PRO";
  age?: number;
}) {
  const { payload: p, subjectName, gender } = opts;
  return `[REDACTED 12궁 전체풀이 프롬프트 — 사업 기밀]

[사용자 명반]
- 본명: ${subjectName ?? "익명"} (${gender === "MALE" ? "남" : "여"})
- 오행국: ${p.fiveElementsClass}

[12궁 주성·사화]
${palaceLines(p)}

${CONSULT_STYLE}`;
}

// ── 대운 타임라인 "연령대별 흐름 분석" ──
export const TIMELINE_SECTION = "timeline";

export const TIMELINE_INIT_PROMPT = "[REDACTED — 연령대별 흐름 분석 초기 프롬프트]";

export function buildTimelinePrompt(opts: {
  payload: AstrolabePayload;
  subjectName?: string | null;
  gender: string;
}) {
  const { payload: p, subjectName, gender } = opts;
  return `[REDACTED 연령대별 흐름 프롬프트 — 사업 기밀]

[사용자 명반]
- 본명: ${subjectName ?? "익명"} (${gender === "MALE" ? "남" : "여"})
- 오행국: ${p.fiveElementsClass}

[12궁 주성·사화]
${palaceLines(p)}

${SAJU_KID_STYLE}`;
}

// ── 월간 운세 (이번 달 흐름) ──
export const MONTHLY_INIT_PROMPT = "[REDACTED — 월간 운세 초기 프롬프트]";

export function buildMonthlyPrompt(opts: {
  payload: AstrolabePayload;
  subjectName?: string | null;
  gender: string;
  monthLabel: string;
  age?: number;
}) {
  const { payload: p, subjectName, gender, monthLabel } = opts;
  return `[REDACTED 월간 운세 프롬프트 — 사업 기밀]

[사용자 명반]
- 본명: ${subjectName ?? "익명"} (${gender === "MALE" ? "남" : "여"})
- 오행국: ${p.fiveElementsClass}
- 대상 월: ${monthLabel}

[12궁 주성·사화]
${palaceLines(p)}

${CONSULT_STYLE}`;
}

// ── 궁합(두 사람 관계) AI 해석 ──
export const COMPAT_INIT_PROMPT = "[REDACTED — 궁합 초기 프롬프트]";

export function buildCompatPrompt(opts: {
  payloadA: AstrolabePayload;
  payloadB: AstrolabePayload;
  nameA: string;
  nameB: string;
}) {
  const { payloadA: A, payloadB: B, nameA, nameB } = opts;
  return `[REDACTED 궁합 프롬프트 — 사업 기밀]

[${nameA} 명반]
- 오행국: ${A.fiveElementsClass}
${palaceLines(A)}

[${nameB} 명반]
- 오행국: ${B.fiveElementsClass}
${palaceLines(B)}

${SAJU_KID_STYLE}`;
}
