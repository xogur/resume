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
      "업무 AI 실무 검수 **1,182문항 승인** · 외부 모의해킹 **97.6% '안전' 판정** · 무인 음성 AI 상담 **584세션**",
    points: [
      "고객사(팜스코·선우팜·365MC·울주 AI센터)가 외주·운영 위탁한 AI·백엔드 개발과 클라우드 운영을 프로젝트 단위로 단독 수행",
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
        "영업 직원의 질문 하나로 SAP 매출 조회, 격차 계산, 기술문서 검색, 보고서 파일 생성까지 이어서 수행하는 업무 AI 에이전트",
      problem:
        "고객 매출 데이터를 외부로 보낼 수 없어 온프레미스 GPU(H200) 한 장의 메모리 75%에 모델을 띄웠고, 초기 vLLM 동시 슬롯이 2개라 직원 질문과 대량 평가가 겹치면 대기·거절이 생겼음. '매출이 왜 떨어졌나'처럼 SQL 집계·문서 검색만으로는 답할 수 없는 관계형 질문도 풀어야 했음.",
      decisions: [
        {
          label: "동시 호출 제어",
          detail:
            "에이전트 실행 전체가 아닌 LLM 호출마다 GPU 앞단 허가를 받고 반납. 평가에 밀려 직원 질문이 거절되자 직원 질문 우선 입장(평가는 GPU가 빌 때만)과 대기 상한 1초→15초로 해결. 대기 중에는 수행 단계를 SSE로 전송",
        },
        {
          label: "병목 측정",
          detail:
            "이론 동시성 대신 vLLM 지표로 판단. 3명 동시 질문에서 실행 2·대기 1, KV 사용 최대 약 14%로 병목을 슬롯 수로 특정. 슬롯만 4로 늘린 실험은 생성 실패 1건이 나와 원래 설정으로 복구",
        },
        {
          label: "메모리 확보",
          detail:
            "같은 75% 메모리에서 모델 가중치와 KV 캐시를 FP8로 바꾸고, 접두사 캐싱으로 공통 프롬프트의 KV를 요청 간 공유. 늘어난 KV 공간에 맞춰 vLLM 슬롯 **2→32**, Spring LLM 호출 허가 8→48로 상향",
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
        "팜스코 직원의 실제 질문 **1,182문항** 평가셋 답변이 업무 담당자 검수 기준을 충족해 **승인**",
        "납품 기준 부하 시험에서 **동시 요청 약 50건을 고르게 20초 안에 처리**",
        "한 답변 안에서 SAP 매출원장(**146,044행**) 조회 결과와 기술문서 구절을 인용 번호로 함께 제시",
      ],
    },
    {
      title: "365MC 레거시 HIS 재구성·클라우드 보안",
      client: "365MC",
      period: "2026.09 – 2026.12",
      role: "단독 (설계·구축·운영)",
      stack: ["FastAPI", "Next.js", "네이버 클라우드(NCP)", "KMS", "Object Storage", "MSSQL", "Blue/Green"],
      overview:
        "환자 사진 저장과 직원 화면을 함께 처리하던 레거시 PHP HIS를 사진 API(FastAPI)와 직원용 HIS 웹(Next.js)으로 나눠 재구성하고, 운영 DB를 네이버 클라우드로 이관. 20개 지점 직원 약 200명이 쓰며 평일 하루 사진 조회 최대 약 1.4만 건",
      problem:
        "체형 사진은 환자를 알아볼 수 있는 민감 의료정보. 버킷 노출·서버 키 유출·토큰 탈취·타 지점 조회·백업 삭제 중 하나만 일어나도 사고이므로, 사고 유형마다 막는 층을 따로 둬야 했음.",
      decisions: [
        {
          label: "봉투 암호화",
          detail:
            "저장소 암호화만으로는 저장소 권한이 곧 열람 권한이 되므로, 사진마다 데이터 키를 만들고 KMS로 감쌈. 지점·사진 ID를 AAD로 묶어 경로를 바꾸면 복호화 실패. 서버는 Access Key 없이 Server Role 임시 자격만 사용",
        },
        {
          label: "노출 최소화",
          detail:
            "외부 진입은 ALB만, 사진 API는 인터넷 송신을 막은 사설 서브넷에 배치. 직원 화면에는 AI가 가린 사본만 두고 원본 약 61만 장은 암호화 금고로 분리, 백업은 30일 삭제 불가 잠금 버킷에 보관",
        },
        {
          label: "무중단 전환",
          detail:
            "ALB 타깃을 넣고 빼는 방식에서 기존 연결 4건이 끊기는 것을 확인하고, 두 서버를 상시 등록한 채 상태 확인 응답만 바꾸는 Blue/Green으로 재설계. DB 이관은 조합키·건수·샘플 비교로 '같은 행 수'와 '같은 데이터'를 따로 검증",
        },
        {
          label: "장애 대응",
          detail:
            "자격증명 조회 503은 메타데이터 호출 캐시(**66→3회**), DB 로그 한도 초과는 연결 풀(로그인 10분당 **1,169→0회**)로 무중단 해결. 야간 배치가 권한을 지운 전면 503은 롤백 뒤 재검증 규칙화",
        },
      ],
      results: [
        "외부 전문기관 모의해킹에서 HIS 웹 보안수준 **97.6% '안전'**(30개 항목 중 29개 양호), 지적 사항은 **서비스 중단 없이 조치**",
        "운영 전환·롤백 시험(1,982초)에서 사진 조회 **940건 실패 0**",
        "운영 DB **6개를 Azure에서 무중단 이관**, APM으로 찾은 병원 목록 SQL **0.88초 → 0.03~0.05초**",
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
            "현장 PC마다 RSA-SHA256 서명 릴리스를 검증하고, 기존 서비스를 내려 VRAM 해제를 확인한 뒤 기동. 상태 확인에 실패하면 직전 버전으로 자동 롤백. 키오스크 4대에 **39회 배포**",
        },
        {
          label: "답변과 화면 일치",
          detail:
            "안내 AI는 모델이 허용된 도구·항목 ID만 고르고 영상 주소·QR·경로는 서버가 시설 데이터에서 생성. 음성 합성은 상주 스레드에서 만드는 즉시 스트리밍하도록 변경",
        },
      ],
      results: [
        "2026년 7~10월 상담 부스 대화 세션 **584건**, 영어 부스 예약 이용 112건, 발화 인식 **8,917건**",
        "안내 AI 첫 음성까지 걸리는 시간 중앙값 **1,019ms → 137ms**, 장애 주입 시험에서 **9~27초 안에 자가 복구**",
        "어눌한 발음을 못 알아듣는다는 현장 피드백을 받아 따라 읽기 채점을 재보정, 통과율 아이 **56%→93%**·성인 **59%→95%**, 이후 같은 피드백 없음",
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
            "골든셋 100문항 × 3회로 기준선을 잡고 야간에 1,143문항 × 3회로 회귀 확인. 채점 LLM Judge는 정답 라벨 보정셋(24문항 × 3회)으로 맞춘 뒤 사용하고, 개선 여부는 같은 하네스 전후 비교로만 판단",
        },
        {
          label: "루프 제어",
          detail:
            "평가 실측(모델 호출 최대 6회, 응답 p95 7초)으로 모델 호출 8회 상한과 30초(음성 20초) 기한을 정하고, 넘으면 다음 호출은 도구 없이 모은 결과로 답변. 같은 도구·인자는 재실행 없이 앞 결과 재사용, 전체 55초 상한은 Blue/Green 전환 대기 60초 안에 맞춤",
        },
        {
          label: "AI-화면 연동",
          detail:
            "에이전트에 화면 조작 도구를 주지 않고 서버가 사람·약국 ID만 담은 이벤트를 전송, 화면은 자기 API로 다시 조회. AI가 숫자를 잘못 옮기거나 권한 밖 데이터를 보여 줄 여지 제거",
        },
        {
          label: "데이터 범위 제한",
          detail:
            "생성 SQL은 구문 분석 후 허용 뷰만 통과시키고, 각 뷰를 질문자 권한으로 거른 CTE로 바꿔 영업사원은 자기 거래처 행만 조회(200행·6초 상한, 읽기 전용 연결). 지식그래프는 PostgreSQL 노드·관계 테이블로 두고 탐색은 최대 3단계, 400노드로 제한",
        },
      ],
      results: [
        "같은 하네스 전후 비교(814문항 × 2회)에서 오답률 **11.1% → 6.2%**, 1,221문항 표본 평가 오답률 **1.8%**(±1.2%p, 평가용 오픈웨이트 모델 기준)",
        "채점 LLM Judge의 기준 라벨 대비 일치율 **91.7%**",
        "프런트엔드·백엔드 Blue/Green 전환 중 0.2초 간격 **736요청 모두 정상 응답**",
      ],
    },
  ] satisfies CareerProject[],
  others: [
    {
      title: "울주 AI센터 예약 서비스·클라우드",
      summary: "Gov 리전 VPC 설계·구축, 2026.03~11 웹 요청 **약 415만 건**, 비관적 락으로 2026년 8월 예약 294건 **중복 확정 0**, 접속로그 누락 194,344건 재적재",
    },
    {
      title: "365MC 병원 데이터 ETL",
      summary: "Oracle·MSSQL·MySQL·Azure DB에 흩어진 데이터를 Airflow DAG **23개**로 정제·적재, Oracle 테이블 6개(약 266만 행) 매일 동기화",
    },
    {
      title: "울주 AI센터 AI DJ 라운지",
      summary: "라운지 방문객이 원하는 노래를 AI로 만들고 AI DJ가 사연과 함께 틀어 주는 힐링 체험 서비스를 기획부터 구축·운영까지 단독 수행. 곡 생성 DB 작업 큐(lease)·중복 과금 방지·콜백 HMAC 검증 (Spring Boot·FastAPI)",
    },
    {
      title: "울주 AI센터 방문자 카운팅·체류 분석",
      summary: "센터가 방문 규모와 공간 이용 현황을 파악하도록 입장 인원·영역별 체류시간을 재는 시스템을 구축·운영. 현장 미니PC 송출·사람 검출·추적 서버·대시보드, 운영 CPU **103.5% → 3.1%**",
    },
  ] satisfies CareerOther[],
};
