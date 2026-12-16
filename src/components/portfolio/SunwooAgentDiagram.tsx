import { AgentGraph, Arrow, Chip, Icon, type GraphLayout, type GraphText, type IconName } from "./agentDiagramParts";

const graphText: GraphText = {
  guard: { label: "역할·권한 주입", sub: "영업·관리자·물류", kind: "control" },
  budget: { label: "상한 확인", sub: "LLM 8회 · 30초", kind: "control" },
  agent: { label: "에이전트", sub: "도구 선택·답변", kind: "llm" },
  route: { label: "도구 호출?", sub: "조건부 엣지", kind: "control" },
  tools: { label: "도구 실행", sub: "도구 36개 · 턴당 6개", kind: "agent" },
  focus: { label: "화면 이벤트", sub: "사람·약국 ID만", kind: "control" },
  check: { label: "답변 검사", sub: "이름 오타 보정", kind: "control" },
  answer: { label: "답변 스트리밍", sub: "SSE · 음성", kind: "llm" },
};

const graphLabel =
  "LangGraph 단일 에이전트 그래프: 질문에 사용자 역할과 권한을 넣고, 호출 횟수와 시간 상한을 확인한 뒤 에이전트가 도구를 고른다. 도구를 호출하면 실행 결과를 보고 다시 판단하며, 도구가 사람이나 약국을 특정하면 ID만 담은 화면 이벤트를 보낸다. 더 부를 도구가 없으면 답변의 이름 오타를 보정한 뒤 화면 이벤트와 함께 스트리밍한다. 상한에 닿으면 도구 없이 지금까지의 결과로 답한다.";

const graphLayouts: GraphLayout[] = [
  {
    id: "sw-wide",
    className: "fad-graph fad-graph-wide",
    width: 900,
    height: 290,
    start: [20, 50],
    end: [886, 150],
    region: { x: 195, y: 12, w: 475, h: 190, label: "에이전트 루프 · 더 부를 도구가 없을 때까지", lx: 470, ly: 194 },
    nodes: [
      { id: "guard", x: 110, y: 50, w: 120 },
      { id: "budget", x: 270, y: 50, w: 130 },
      { id: "agent", x: 430, y: 50, w: 120 },
      { id: "route", x: 590, y: 50, w: 120 },
      { id: "tools", x: 590, y: 150, w: 140 },
      { id: "focus", x: 590, y: 250, w: 140 },
      { id: "check", x: 800, y: 50, w: 120 },
      { id: "answer", x: 800, y: 150, w: 130 },
    ],
    edges: [
      { d: "M27 50H48" },
      { d: "M170 50H203" },
      { d: "M335 50H368" },
      { d: "M490 50H528" },
      { d: "M650 50H738", label: "도구 없음", lx: 706, ly: 42 },
      { d: "M590 70V128", label: "있음", lx: 596, ly: 103, anchor: "start" },
      { d: "M520 150H270V72", label: "결과 → 다시 판단", lx: 392, ly: 142, tone: "loop" },
      { d: "M590 170V228", label: "대상 특정", lx: 596, ly: 216, anchor: "start" },
      { d: "M660 250H800V172", label: "함께 전송", lx: 730, ly: 242 },
      { d: "M800 70V128" },
      { d: "M865 150H879" },
    ],
  },
  {
    id: "sw-tall",
    className: "fad-graph fad-graph-tall",
    width: 340,
    height: 700,
    start: [170, 16],
    end: [170, 682],
    region: { x: 20, y: 100, w: 310, h: 300, label: "에이전트 루프", lx: 322, ly: 114 },
    nodes: [
      { id: "guard", x: 170, y: 66, w: 150 },
      { id: "budget", x: 170, y: 140, w: 150 },
      { id: "agent", x: 170, y: 210, w: 150 },
      { id: "route", x: 170, y: 280, w: 150 },
      { id: "tools", x: 170, y: 360, w: 170 },
      { id: "focus", x: 170, y: 440, w: 150 },
      { id: "check", x: 170, y: 540, w: 150 },
      { id: "answer", x: 170, y: 620, w: 150 },
    ],
    edges: [
      { d: "M170 23V44" },
      { d: "M170 86V118" },
      { d: "M170 160V188" },
      { d: "M170 230V258" },
      { d: "M170 300V338", label: "있음", lx: 176, ly: 323, anchor: "start" },
      { d: "M85 360C35 360 35 140 93 140", label: "결과 → 다시 판단", lx: 40, ly: 250, rotate: true, tone: "loop" },
      { d: "M170 380V418", label: "대상 특정", lx: 176, ly: 403, anchor: "start" },
      { d: "M245 280C310 280 310 540 247 540", label: "도구 없음", lx: 300, ly: 410, rotate: true },
      { d: "M170 560V598" },
      { d: "M170 640V675" },
    ],
  },
];

const legend = [
  { kind: "llm", label: "LLM 노드" },
  { kind: "agent", label: "도구 실행" },
  { kind: "control", label: "제어 노드" },
] as const;

type StepKind = "model" | "data" | "evidence" | "mcp" | "plain";
const badgeKind: Record<string, StepKind> = {
  LLM: "model",
  PostgreSQL: "data",
  "Knowledge Graph": "data",
  "읽기 전용": "data",
  "권한 범위": "evidence",
  "역할별 행 범위": "evidence",
  "ID만": "evidence",
  "OR-Tools": "mcp",
  "카카오모빌리티": "mcp",
  sqlglot: "model",
};

const lanes: { icon: IconName; name: string; tech: string; steps: [string, string][] }[] = [
  {
    icon: "graph",
    name: "지식그래프 탐색",
    tech: "explore_graph",
    steps: [["시작 노드 연결", "약국·제품·병원"], ["관계 선택", "12종 중"], ["너비 우선 탐색", "최대 3단계·400개"], ["민감 관계 필터", "권한 범위"], ["그래프·지도 표시", "show_graph"]],
  },
  {
    icon: "database",
    name: "자유 조회",
    tech: "Text-to-SQL",
    steps: [["SELECT 1개만 허용", "sqlglot"], ["허용 뷰·열만", "역할별 행 범위"], ["행 수 상한", "LIMIT"], ["별도 연결로 실행", "읽기 전용"], ["표·차트·지도", "PostgreSQL"]],
  },
  {
    icon: "chart",
    name: "매출 분석·예측",
    tech: "고정 분석 도구",
    steps: [["현황·순위·추이", "PostgreSQL"], ["하락 약국 찾기", "find_sales_declines"], ["하락 원인 조사", "investigate_sales_change"], ["매출·수요 예측", "forecast"], ["이탈·신용 위험", "churn·credit"]],
  },
  {
    icon: "route",
    name: "일정·동선",
    tech: "OR-Tools",
    steps: [["오늘 브리핑", "get_today_plan"], ["일정 조회·변경", "되돌리기 포함"], ["이동 시간 행렬", "카카오모빌리티"], ["방문 순서 최적화", "OR-Tools"], ["지도에 경로", "draw_route"]],
  },
  {
    icon: "user",
    name: "관리자 도구",
    tech: "현장·배정",
    steps: [["담당자 현황", "rep_overview"], ["약국 상태 묶음", "위험·관찰·기회"], ["현장 기록·지금 위치", "field_activity"], ["업무 배정", "미리보기 먼저"], ["처리 현황", "work_status"]],
  },
];

const screens = ["약국 현황 3D 지도", "하루 흐름", "관리 홈", "팀 관리", "현장 기록"];

export function SunwooAgentDiagram() {
  return (
    <figure className="fad" aria-label="선우팜 AI 비서 에이전트 설계 구조">
      <figcaption>에이전트 설계 구조</figcaption>

      <p className="fad-part">① 전체 구성</p>
      <div className="fad-system">
        <div className="fad-user" style={{ gridArea: "user" }}>
          <div className="fad-card" data-tone="client">
            <span className="fad-icon fad-icon-lg"><Icon name="user" /></span>
            <strong>영업사원·관리자</strong>
            <small>Next.js 화면</small>
          </div>
          <ul className="fad-outputs">
            <li><span className="fad-icon"><Icon name="chart" /></span>답변·차트</li>
            <li><span className="fad-icon"><Icon name="map" /></span>지도·화면 이동</li>
            <li><span className="fad-icon"><Icon name="file" /></span>엑셀·워드·PDF</li>
          </ul>
        </div>

        <Arrow area="a1" label="채팅·음성" back="SSE" />

        <section className="fad-box" data-tone="spring" style={{ gridArea: "spring" }}>
          <h5>FastAPI <small>업무 서버 · 네이버 클라우드 Blue/Green</small></h5>
          <div className="fad-chips">
            <Chip icon="shield">로그인·역할 권한</Chip>
            <Chip icon="stream">SSE 답변 스트리밍</Chip>
            <Chip icon="screen">화면 이벤트</Chip>
            <Chip icon="mic">음성 임시 키 발급</Chip>
          </div>
          <p className="fad-sub">업무 API</p>
          <div className="fad-chips">
            <Chip>거래처·매출</Chip>
            <Chip>일정·동선</Chip>
            <Chip>현장 기록·위치</Chip>
            <Chip>업무 배정</Chip>
            <Chip>읽기 전용 SQL</Chip>
          </div>
        </section>

        <Arrow area="a2" label="그래프 실행" back="도구 호출" />

        <section className="fad-box" data-tone="graph" style={{ gridArea: "graph" }}>
          <h5>LangGraph <small>단일 에이전트 · 도구 36개</small></h5>
          <div className="fad-chips">
            <Chip icon="hub">agent ↔ tools 루프</Chip>
          </div>
          <p className="fad-sub">도구 묶음</p>
          <div className="fad-chips">
            <Chip icon="search">거래처·지도</Chip>
            <Chip icon="chart">매출 분석·예측</Chip>
            <Chip icon="route">일정·동선</Chip>
            <Chip icon="user">관리자 도구</Chip>
            <Chip icon="graph">지식그래프</Chip>
            <Chip icon="database">Text-to-SQL</Chip>
            <Chip icon="file">파일 생성</Chip>
          </div>
          <p className="fad-sub">안전장치</p>
          <div className="fad-chips fad-chips-plain">
            <Chip>LLM 호출 8회</Chip>
            <Chip>30초·음성 20초</Chip>
            <Chip>턴당 도구 6개</Chip>
            <Chip>이름 오타 보정</Chip>
          </div>
        </section>

        <Arrow area="a3" label="추론" />

        <div className="fad-card" data-tone="model" style={{ gridArea: "model" }}>
          <span className="fad-icon fad-icon-lg"><Icon name="cpu" /></span>
          <strong>AI 모델</strong>
          <small>OpenAI</small>
          <ul className="fad-pills">
            <li>LLM</li>
            <li>Realtime 음성</li>
            <li>받아쓰기</li>
          </ul>
          <p className="fad-block">
            <span className="fad-icon"><Icon name="ban" /></span>
            DB 접근 없음
          </p>
        </div>

        <Arrow area="a4" label="읽기 전용 연결" vertical />

        <Arrow area="a5" label="외부 계산" vertical />

        <div className="fad-card fad-card-wide" data-tone="mcp" style={{ gridArea: "mcp" }}>
          <span className="fad-icon fad-icon-lg"><Icon name="route" /></span>
          <div>
            <strong>경로·지도</strong>
            <small>방문 순서는 모델이 아닌 계산으로</small>
          </div>
          <ul className="fad-pills">
            <li>OR-Tools</li>
            <li>카카오모빌리티</li>
            <li>NAVER 지도</li>
            <li>PMTiles 3D</li>
          </ul>
        </div>

        <div className="fad-card fad-card-wide" data-tone="data" style={{ gridArea: "data" }}>
          <span className="fad-icon fad-icon-lg"><Icon name="database" /></span>
          <div>
            <strong>데이터</strong>
            <small><Icon name="lock" />PostgreSQL · 역할별 범위</small>
          </div>
          <ul className="fad-pills">
            <li>거래·미수(가상)</li>
            <li>일정·현장 기록</li>
            <li>지식그래프</li>
            <li>약국 305곳(공공)</li>
          </ul>
        </div>
      </div>

      <p className="fad-part">② LangGraph 에이전트 루프</p>
      <div className="fad-graph-wrap">
        {graphLayouts.map((layout) => <AgentGraph key={layout.id} layout={layout} text={graphText} label={graphLabel} />)}
        <ul className="fad-legend">
          {legend.map((item) => (
            <li key={item.kind} data-kind={item.kind}><i />{item.label}</li>
          ))}
        </ul>
      </div>

      <details className="fad-more">
        <summary>③ 주요 도구 내부 · ④ 화면이 따라오는 구조 자세히 보기</summary>
      <p className="fad-part">③ 주요 도구 내부</p>
      <ol className="fad-lanes">
        {lanes.map((lane) => (
          <li key={lane.name} className="fad-lane">
            <header>
              <span className="fad-icon"><Icon name={lane.icon} /></span>
              <strong>{lane.name}</strong>
              <em>{lane.tech}</em>
            </header>
            <ol>
              {lane.steps.map(([step, badge]) => (
                <li key={step}>
                  <span>
                    {step}
                    <b data-kind={badgeKind[badge] ?? "plain"}>{badge}</b>
                  </span>
                </li>
              ))}
            </ol>
          </li>
        ))}
      </ol>

      <p className="fad-part">④ AI가 가리키는 대상을 화면이 따라가는 구조</p>
      <div className="fad-mcp">
        <div className="fad-card" data-tone="model">
          <span className="fad-icon fad-icon-lg"><Icon name="hub" /></span>
          <strong>도구 결과</strong>
          <small>한 사람·한 약국으로 좁혀짐</small>
          <ul className="fad-pills">
            <li>약국 검색·상세</li>
            <li>담당자 현황</li>
            <li>현장 기록</li>
            <li>업무 배정</li>
          </ul>
        </div>

        <Arrow area="m1" label="ID만 전송" />

        <section className="fad-box" data-tone="graph">
          <h5>화면 이벤트 <small>답변 스트림에 함께 · 약 25종</small></h5>
          <p className="fad-sub">따라오는 화면</p>
          <div className="fad-chips">
            {screens.map((screen) => <Chip key={screen} icon="screen">{screen}</Chip>)}
          </div>
          <p className="fad-sub">채팅 패널 지도</p>
          <div className="fad-chips fad-chips-plain">
            <Chip>약국 표시</Chip>
            <Chip>경로 그리기</Chip>
            <Chip>그래프 표시</Chip>
            <Chip>확대·전체 보기</Chip>
          </div>
        </section>

        <Arrow area="m2" label="API로 재조회" />

        <div className="fad-card" data-tone="data">
          <span className="fad-icon fad-icon-lg"><Icon name="screen" /></span>
          <strong>화면 갱신</strong>
          <small>권한 확인 후 화면 데이터로</small>
          <ul className="fad-pills">
            <li>담당자 렌즈</li>
            <li>약국 강조</li>
            <li>동선 재생</li>
          </ul>
        </div>
      </div>
      </details>
      <ul className="fad-rules">
        <li><span className="fad-icon"><Icon name="lock" /></span>AI는 화면에 숫자를 쓰지 않음 · 화면이 자기 API로 다시 읽음</li>
        <li><span className="fad-icon"><Icon name="shield" /></span>매출·구매 관계는 질문한 사람의 권한 범위 안에서만</li>
        <li><span className="fad-icon"><Icon name="ban" /></span>담당자가 쓴 메모 속 지시문은 데이터로만 다룸</li>
      </ul>
    </figure>
  );
}
