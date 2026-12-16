import { resume, type ContactLink } from "./resume";

export type CareerProject = {
  title: string;
  client: string;
  period: string;
  role: string;
  stack: string[];
  overview: string;
  problem: string;
  decisions: { label: string; detail: string }[];
  results: string[];
};

export type CareerOther = {
  title: string;
  summary: string;
};

const contactLabels = ["이메일", "전화", "GitHub"];

export const career = {
  name: resume.profile.name,
  role: resume.profile.role,
  contacts: contactLabels
    .map((label) => resume.contacts.find((contact) => contact.label === label))
    .filter((contact): contact is ContactLink => Boolean(contact)),
  portfolio: {
    label: "포트폴리오",
    value: "resume-one-beta-12.vercel.app/portfolio",
    href: "https://resume-one-beta-12.vercel.app/portfolio",
  },
  company: {
    name: "UXROOM",
    role: "AX 백엔드 개발자",
    period: "2025.11 – 현재",
    // 경력기술서 첫 줄에 필살기를 둔다. 수치는 아래 프로젝트 결과와 같아야 한다.
    highlight:
      "업무 AI 직원 평가 **1,182문항 100% 통과** · 외부 모의해킹 **97.6% '안전' 판정** · 음성 AI 첫 응답 **1,019→137ms**",
    points: [
      "고객사(팜스코·선우팜·365MC·울주 AI센터)의 AI·백엔드 개발을 프로젝트 단위로 맡고, 365MC·울주 AI센터는 클라우드 인프라·보안 운영까지 책임",
    ],
  },
  projects: [
    {
      title: "팜스코 영업 AI 에이전트",
      client: "팜스코",
      period: "2026.09 – 2026.10",
      role: "단독 (설계·개발·평가)",
      stack: ["Spring Boot", "LangGraph", "vLLM", "RAG(pgvector·Reranker)", "Text-to-SQL", "Knowledge Graph", "MCP"],
      overview:
        "SAP 매출과 기술문서를 따로 찾던 영업 질문을 한 번에 매출 조회·격차 계산·문서 검색·보고서 생성까지 처리하는 업무 AI 에이전트",
      problem:
        "고객 매출 데이터를 외부로 보낼 수 없어 온프레미스 GPU(H200) 한 장의 메모리 75%에 모델을 띄웠고, 초기 vLLM 동시 슬롯이 2개라 직원 질문과 대량 평가가 겹치면 대기·거절이 생겼음. '매출이 왜 떨어졌나'처럼 SQL 집계·문서 검색만으로는 답할 수 없는 관계형 질문도 풀어야 했음.",
      decisions: [
        {
          label: "동시 호출 제어",
          detail:
            "에이전트 실행 전체가 아닌 LLM 호출마다 GPU 앞단 허가를 받고 반납. 평가에 밀려 직원 질문이 거절되자 직원 질문 우선 입장(평가는 GPU가 빌 때만)으로 해결하고 대기 상한은 15초로 조정. 대기 중에는 수행 단계를 SSE로 전송",
        },
        {
          label: "병목 측정·메모리 확보",
          detail:
            "vLLM 지표로 3명 동시 질문에서 실행 2·대기 1, KV 사용 최대 약 14%를 확인해 병목을 슬롯 수로 특정. 슬롯만 늘리면 생성 실패가 나서, 같은 75% 메모리에서 가중치·KV 캐시를 FP8로 바꾸고 접두사 캐싱으로 공통 프롬프트 KV를 공유한 뒤 vLLM 슬롯 **2→32**, LLM 호출 허가 8→48로 상향",
        },
        {
          label: "관계형 질문",
          detail:
            "SQL 집계와 벡터 검색만으로는 원인 질문에 답하지 못해 문서에서 제품·거래처·환경·이슈 관계를 자동 추출한 지식그래프 도입. 숫자는 SQL·계산 코드가 산출",
        },
        {
          label: "DB 접근 통제",
          detail:
            "허용된 뷰와 읽기 전용 계정에서만 조회하고, 생성 쿼리는 실행 전 구문 트리(AST)로 조회 유형·참조 범위를 검사",
        },
      ],
      results: [
        "SAP 매출원장 조회 결과와 기술문서 구절을 인용 번호로 근거를 단 답변이 팜스코 직원 평가 **1,182문항 100% 통과**",
        "납품 기준 부하 시험에서 **동시 요청 약 50건을 20초 안에 처리**",
      ],
    },
    {
      title: "365MC 레거시 HIS 재구성·클라우드 보안",
      client: "365MC",
      period: "2026.09 – 현재",
      role: "설계·구축·운영 (HIS 웹 화면은 프런트엔드 동료)",
      stack: ["FastAPI", "Next.js", "네이버 클라우드(NCP)", "KMS", "Object Storage", "MSSQL", "Blue/Green"],
      overview:
        "환자 사진 저장과 직원 화면을 함께 처리하던 레거시 PHP HIS를 사진 API(FastAPI)와 직원용 HIS 웹(Next.js)으로 나눠 재구성하고, 운영 DB를 네이버 클라우드로 이관. 20개 지점 직원 약 200명이 쓰며 평일 하루 사진 조회 최대 약 1.4만 건",
      problem:
        "체형 사진은 환자를 알아볼 수 있는 민감 의료정보. 버킷 노출·키 유출·토큰 탈취·타 지점 조회·백업 삭제 중 하나만 일어나도 사고라, 유형마다 막는 층과 탐지가 필요했고 운영자는 혼자였음.",
      decisions: [
        {
          label: "봉투 암호화",
          detail:
            "저장소 암호화만으로는 저장소 권한이 곧 열람 권한이 되므로, 사진마다 데이터 키를 만들고 KMS로 감쌈. 지점·사진 ID를 AAD로 묶어 경로를 바꾸면 복호화 실패. 서버는 Access Key 없이 Server Role 임시 자격만 사용",
        },
        {
          label: "노출 최소화",
          detail:
            "외부 진입은 ALB만, 사진 API는 송신 차단 사설망. 화면엔 AI 가림본만, 원본 61만 장은 암호화 금고로",
        },
        {
          label: "무중단 전환",
          detail:
            "타깃 교체 때 기존 연결 4건 끊김 확인 → 두 서버 상시 등록, 상태 확인 응답만 바꾸는 Blue/Green으로 재설계",
        },
        {
          label: "LLM 보안 관제",
          detail:
            "규칙 엔진이 연관 경보를 한 사건으로 묶으면 LLM(Claude)이 침해 여부·확신도·권장 조치를 판정해 Slack으로 보고. 로그 속 문구는 지시가 아닌 데이터로만 다루고 격리 등 조치는 사람이 결정",
        },
        {
          label: "장애 대응",
          detail:
            "자격증명 조회 503은 호출 캐시(**66→3회**), 로그 한도 초과는 연결 풀(**1,169→0회**)로 무중단 해결. 워커 정지 45초는 systemd가 풀 자식에도 종료 신호를 보내 생긴 잠금 교착으로 특정, KillMode=mixed로 **45→0.09초**",
        },
      ],
      results: [
        "외부 전문기관 모의해킹에서 HIS 웹 보안수준 **97.6% '안전'**(30개 항목 중 29개 양호), 지적 사항은 **서비스 중단 없이 조치**",
        "모의 침투 훈련(키 추가→로그인→계정 생성→cron 등록→외부 연결) **5단계 모두 약 3분 안에 경보·LLM 판정 도착**",
        "전환·롤백 시험 사진 조회 **940건 실패 0**, 운영 DB **6개 무중단 이관**, APM으로 찾은 병원 목록 SQL **0.88→0.03~0.05초**",
      ],
    },
    {
      title: "울주 AI센터 실시간 음성 AI (상담·영어회화·안내)",
      client: "울주 AI센터",
      period: "2026.02 – 2026.06 개발, 이후 운영",
      role: "단독 (3개 서비스 개발·배포·운영)",
      stack: ["Python", "FastAPI", "WebSocket", "STT·LLM·TTS", "LangGraph", "Docker"],
      overview:
        "상담 AI의 음성 엔진을 먼저 만들고, 같은 엔진 위에 AI 영어회화 키오스크와 안내 AI 키오스크를 올린 무인 운영 음성 AI",
      problem:
        "음성 대화는 모델 품질보다 세션·STT Worker·발화 상태가 실패 뒤에도 어긋나지 않는 것이 먼저. 부스에는 개발자가 없어 업데이트·재시작·오판정이 사람 손 없이 회복돼야 했음.",
      decisions: [
        {
          label: "Worker 수명주기",
          detail:
            "STT Worker를 미리 준비해 세션에 할당하고 사용 후 정리·교체. 교체 생성을 제어해 GPU 메모리 압박을 막고, 발화 ID로 최종 발화의 중복 확정 차단",
        },
        {
          label: "무인 업데이트",
          detail:
            "현장 PC마다 RSA-SHA256 서명 릴리스를 검증하고, 기존 서비스를 내려 VRAM 해제를 확인한 뒤 기동. 상태 확인에 실패하면 직전 버전으로 자동 롤백. 키오스크 4대(영어회화 3·AI 상담 1)에 **39회 배포**",
        },
        {
          label: "TTS 락 누수",
          detail:
            "끼어들기 뒤 음성 합성이 모두 429로 막힌 장애 재현. Starlette가 끊긴 스트림의 제너레이터를 닫지 않아 잠금이 남던 원인을 찾아 전용 스레드가 끊김 감시·정리(FAIL → **20/20**)",
        },
        {
          label: "첫 음성 지연",
          detail:
            "요청마다 새 스레드라 첫 생성마다 CUDA 초기화(약 5초)가 반복되던 원인을 재현해, 상주 스레드에서 워밍업·즉시 스트리밍으로 변경",
        },
      ],
      results: [
        "안내 AI 첫 음성까지 걸리는 시간 중앙값 **1,019ms → 137ms**, 장애 주입 시험에서 **9~27초 안에 자가 복구**",
        "현장 피드백(어눌한 발음 인식 실패)으로 따라 읽기 채점을 재보정, 통과율 아이 **56%→93%**·성인 **59%→95%**, 이후 같은 피드백 없음",
      ],
    },
    {
      title: "선우팜 영업 AI 비서·관리자 화면 (프로토타입)",
      client: "선우팜",
      period: "2026.11 – 진행 중",
      role: "단독 (설계·개발·평가)",
      stack: ["FastAPI", "LangGraph", "Next.js", "PostgreSQL", "Knowledge Graph", "OR-Tools"],
      overview:
        "약국 영업사원용 음성·채팅 AI 비서와 관리자용 위치·동선·약국 현황 화면을 갖춘 고객 시연용 프로토타입 (거래·위치 데이터는 가상)",
      problem:
        "에이전트가 조회·SQL 생성·그래프 탐색을 반복하는 구조라 루프가 길어지면 모은 결과를 버리고 오류로 끝났고(한 질문에 도구 23회 호출), 생성 SQL은 질문자 권한 밖 거래처까지 조회할 수 있는 구조였음. AI 답과 지도·목록 화면도 같은 대상을 가리켜야 했음.",
      decisions: [
        {
          label: "평가 하네스",
          detail:
            "골든셋 100문항으로 기준선을 잡고 야간에 1,143문항으로 회귀 확인. 채점 LLM Judge는 정답 라벨로 보정한 뒤 쓰고, 개선 여부는 같은 하네스 전후 비교로만 판단",
        },
        {
          label: "루프 제어",
          detail:
            "평가 실측(모델 호출 최대 6회, 응답 p95 7초)으로 호출 8회·30초 상한을 정하고, 넘으면 도구 없이 그때까지 모은 결과로 답변. 같은 도구·인자는 재실행 없이 앞 결과 재사용",
        },
        {
          label: "AI-화면 연동",
          detail:
            "에이전트에 화면 조작 도구를 주지 않고 서버가 사람·약국 ID만 담은 이벤트를 전송, 화면은 자기 API로 다시 조회. AI가 숫자를 잘못 옮기거나 권한 밖 데이터를 보여 줄 여지 제거",
        },
        {
          label: "데이터 범위 제한",
          detail:
            "생성 SQL은 구문 분석 후 허용 뷰만 통과시키고, 각 뷰를 질문자 권한으로 거른 CTE로 바꿔 영업사원은 자기 거래처 행만 조회(읽기 전용, 200행·6초 상한). 지식그래프 탐색은 최대 3단계·400노드로 제한",
        },
      ],
      results: [
        "같은 하네스 전후 비교(814문항 × 2회)에서 오답률 **11.1% → 6.2%**",
        "프런트엔드·백엔드 Blue/Green 전환 중 0.2초 간격 **736요청 모두 정상 응답**",
      ],
    },
  ] satisfies CareerProject[],
  others: [
    {
      title: "울주 AI센터 AI DJ 라운지",
      summary: "라운지 방문객이 원하는 노래를 AI로 만들고 AI DJ가 사연과 함께 틀어 주는 힐링 체험 서비스를 기획부터 구축·운영까지 단독 수행. 곡 생성 DB 작업 큐(lease)·중복 과금 방지·콜백 HMAC 검증 (Spring Boot·FastAPI)",
    },
    {
      title: "울주 AI센터 방문자 카운팅·체류 분석",
      summary: "센터가 방문 규모와 공간 이용을 파악하도록 입장 인원·영역별 체류시간을 재는 시스템을 구축·운영. 카메라 끊김 중 busy-wait를 고쳐 분석 Worker CPU **103.5%→3.1%**, 추론 스레드 경합을 벤치로 조정해 비전 프로세스 CPU **2360%→114%**",
    },
    {
      title: "365MC 병원 데이터 ETL",
      summary: "Oracle·MSSQL·MySQL·Azure DB에 흩어진 데이터를 Airflow DAG **23개**로 정제·적재해 HIS 화면·예측 배치·분석에 공급, Oracle 테이블 6개(약 266만 행) 매일 동기화",
    },
    {
      title: "울주 AI센터 예약 서비스·클라우드",
      summary: "Gov 리전 VPC 설계·구축, 방 행 락 후 겹침 검사로 같은 슬롯 동시 예약 100건 중 **1건만 확정**(락 끄면 10건 중복), 접속로그 수집 중단 원인 추적·누락분 재적재",
    },
  ] satisfies CareerOther[],
};
