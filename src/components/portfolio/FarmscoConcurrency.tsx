import { Arrow, Chip, Icon } from "./agentDiagramParts";

type SegKind = "llm" | "tool" | "wait";
type Seg = { kind: SegKind; start: number; end: number };

// 개념도용 가정: 요청 6건, GPU 슬롯 2개(단순화), 에이전트 한 번 = LLM 호출 3번 사이에 도구 실행 2번
const REQUESTS = 6;
const SLOTS = 2;
const PHASES: SegKind[] = ["llm", "tool", "llm", "tool", "llm"];

function push(segs: Seg[], kind: SegKind, start: number, end: number) {
  const last = segs[segs.length - 1];
  if (last && last.kind === kind && last.end === start) last.end = end;
  else segs.push({ kind, start, end });
}

/** 에이전트 실행을 GPU 슬롯 수만큼만 받는 경우: 한 실행이 도구 시간까지 슬롯을 쥔다. */
function byRun(): Seg[][] {
  return Array.from({ length: REQUESTS }, (_, r) => {
    const segs: Seg[] = [];
    const start = Math.floor(r / SLOTS) * PHASES.length;
    if (start) push(segs, "wait", 0, start);
    PHASES.forEach((kind, i) => push(segs, kind, start + i, start + i + 1));
    return segs;
  });
}

/** 워커는 모두 받고 GPU는 LLM 호출 단위로 순환: 빈 슬롯은 먼저 기다린 호출부터 채운다. */
function byCall(): Seg[][] {
  const segs: Seg[][] = Array.from({ length: REQUESTS }, () => []);
  const phase = Array<number>(REQUESTS).fill(0);
  const readyAt = Array<number>(REQUESTS).fill(0);
  for (let t = 0; phase.some((p) => p < PHASES.length); t++) {
    const queue = phase
      .map((p, r) => r)
      .filter((r) => phase[r] < PHASES.length && readyAt[r] <= t)
      .sort((a, b) => readyAt[a] - readyAt[b] || a - b);
    queue.forEach((r, i) => {
      if (i >= SLOTS) return push(segs[r], "wait", t, t + 1);
      push(segs[r], "llm", t, t + 1);
      phase[r] += 1;
      readyAt[r] = t + 1;
      if (PHASES[phase[r]] === "tool") {
        push(segs[r], "tool", t + 1, t + 2);
        phase[r] += 1;
        readyAt[r] = t + 2;
      }
    });
  }
  return segs;
}

const plans = [
  {
    id: "run",
    title: "에이전트 실행을 GPU 슬롯 수만큼만 받았다면",
    note: "도구 실행 동안 GPU가 놀고, 늦게 온 요청은 앞 실행이 끝날 때까지 진행 표시도 없이 대기",
    rows: byRun(),
  },
  {
    id: "call",
    title: "적용 구조: LLM 호출마다 허가를 받고 반납, GPU는 호출 단위로 순환",
    note: "도구 실행으로 빈 슬롯을 다른 요청의 호출이 바로 채워 GPU가 쉬지 않고, 모든 요청이 초반부터 진행",
    rows: byCall(),
  },
];

const UNIT = 24;
const X0 = 50;
const TOP = 22;
const ROW = 20;
const MAX_T = Math.max(...plans.flatMap((p) => p.rows.flat().map((s) => s.end)));
const GPU_Y = TOP + REQUESTS * ROW + 6;
const AXIS_Y = GPU_Y + ROW + 4;
const WIDTH = X0 + MAX_T * UNIT + 14;
const HEIGHT = AXIS_Y + 18;
const fill: Record<SegKind, string> = { llm: "#6b5bb5", tool: "#fff1e6", wait: "#e7eaee" };

function Timeline({ rows, title }: { rows: Seg[][]; title: string }) {
  const end = Math.max(...rows.flat().map((s) => s.end));
  const busy = Array.from({ length: MAX_T }, (_, t) =>
    rows.filter((segs) => segs.some((s) => s.kind === "llm" && s.start <= t && t < s.end)).length,
  );
  const x = (t: number) => X0 + t * UNIT;
  const firstStart = Math.max(...rows.map((segs) => segs.find((s) => s.kind === "llm")?.start ?? 0));
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      role="img"
      aria-label={`${title}. 요청 6건 모두 완료까지 ${end}단위, 마지막 요청이 처음 추론을 시작하기까지 ${firstStart}단위, GPU 유휴 ${busy.slice(0, end).filter((b) => b === 0).length}단위.`}
    >
      {rows.map((segs, r) => (
        <g key={r}>
          <text className="fcd-label" x={X0 - 8} y={TOP + r * ROW + 10} textAnchor="end">요청 {r + 1}</text>
          {segs.map((s) => (
            <rect
              key={`${s.kind}-${s.start}`}
              x={x(s.start) + 1}
              y={TOP + r * ROW}
              width={(s.end - s.start) * UNIT - 2}
              height={13}
              rx={3}
              fill={fill[s.kind]}
              stroke={s.kind === "tool" ? "#c46a2b" : "none"}
            />
          ))}
        </g>
      ))}
      <text className="fcd-label fcd-gpu" x={X0 - 8} y={GPU_Y + 10} textAnchor="end">GPU</text>
      {busy.slice(0, end).map((b, t) => (
        <rect
          key={t}
          x={x(t) + 1}
          y={GPU_Y}
          width={UNIT - 2}
          height={13}
          rx={3}
          fill={b === 0 ? "#f7dddd" : "#6b5bb5"}
          opacity={b === 0 ? 1 : b / SLOTS}
        />
      ))}
      <line className="fcd-end" x1={x(end)} x2={x(end)} y1={12} y2={GPU_Y + 16} />
      <text className="fcd-end-label" x={x(end) - 4} y={10} textAnchor="end">모두 완료</text>
      <line className="fcd-axis" x1={X0} x2={x(MAX_T)} y1={AXIS_Y} y2={AXIS_Y} />
      {[0, 5, 10, 15].filter((t) => t <= MAX_T).map((t) => (
        <text key={t} className="fcd-tick" x={x(t)} y={AXIS_Y + 13} textAnchor="middle">{t}</text>
      ))}
    </svg>
  );
}

export function FarmscoConcurrency() {
  return (
    <>
      <p className="fad-part">⑤ 동시 요청 처리 · H200 한 장(메모리 75%)에서 동시 요청 약 50건</p>
      <div className="fad-conc">
        <div className="fad-card" data-tone="client" style={{ gridArea: "user" }}>
          <span className="fad-icon fad-icon-lg"><Icon name="user" /></span>
          <strong>영업 직원 50명</strong>
          <small>동시 질문·평가</small>
        </div>

        <Arrow area="c1" label="질문" back="진행 단계" />

        <section className="fad-box" data-tone="spring" style={{ gridArea: "worker" }}>
          <h5>Spring Boot <small>GPU 앞단 허가</small></h5>
          <div className="fad-chips">
            <Chip icon="lock">LLM 호출 허가 8 → 48</Chip>
            <Chip icon="user">직원 질문 우선 · 평가는 GPU가 빌 때</Chip>
            <Chip icon="ban">대기 상한 초과 시 처리 불가 응답</Chip>
            <Chip icon="stream">SSE로 진행 단계 전송</Chip>
          </div>
        </section>

        <Arrow area="c2" label="LLM 호출" back="토큰" />

        <section className="fad-box" data-tone="model" style={{ gridArea: "sched" }}>
          <h5>vLLM <small>연속 배칭</small></h5>
          <div className="fad-chips">
            <Chip icon="cpu">동시 슬롯 2 → 32</Chip>
            <Chip icon="layers">접두사 캐싱 · 공통 프롬프트 KV 공유</Chip>
            <Chip icon="chart">실행·대기·KV 지표 관측</Chip>
          </div>
        </section>

        <Arrow area="c3" label="배치 추론" />

        <div className="fad-card" data-tone="model" style={{ gridArea: "gpu" }}>
          <span className="fad-icon fad-icon-lg"><Icon name="cpu" /></span>
          <strong>온프레미스 GPU</strong>
          <small>H200 한 장</small>
          <ul className="fad-pills">
            <li>메모리 비율 0.75</li>
            <li>모델·KV 캐시 FP8</li>
          </ul>
        </div>
      </div>

      <div className="fad-timelines">
        {plans.map((plan) => (
          <section key={plan.id} className="fad-timeline" data-plan={plan.id}>
            <h6>{plan.title}</h6>
            <Timeline rows={plan.rows} title={plan.title} />
            <p>{plan.note}</p>
          </section>
        ))}
      </div>
      <ul className="fad-timeline-legend">
        <li><i data-kind="llm" />LLM 추론 (GPU)</li>
        <li><i data-kind="tool" />도구 실행 (DB·검색, GPU 미사용)</li>
        <li><i data-kind="wait" />대기</li>
        <li><i data-kind="idle" />GPU 유휴</li>
        <li className="fad-timeline-assume">개념도: 요청 6건·GPU 슬롯 2개(단순화)·에이전트 1회 = LLM 3회 + 도구 2회 가정, 시간은 상대 단위</li>
      </ul>
      <ol className="fad-steps">
        <li><b>측정</b>슬롯 2 · 3명 동시에서 실행 2·대기 1, KV 사용 최대 약 14% → 병목은 슬롯 수</li>
        <li><b>실험</b>슬롯만 4로 → 생성 실패 1건 → 원래 설정 복구</li>
        <li><b>확보</b>모델·KV 캐시 FP8 + 접두사 캐싱 → KV 공간 확보 후 슬롯 2→32 · 허가 8→48</li>
        <li><b>결과 (납품 기준)</b>동시 요청 약 50건 · 고르게 20초 안에 처리</li>
      </ol>
    </>
  );
}
