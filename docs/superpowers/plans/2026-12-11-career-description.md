# 경력기술서 페이지 구현 계획

설계: `docs/superpowers/specs/2026-12-11-career-description-design.md` (2026-12-11 사용자 승인)

## 목표

- `/career` 페이지를 만들고, 인쇄하면 정확히 A4 2쪽이 되게 한다.
- 원티드·사람인에 첨부할 PDF와 입력란에 붙일 텍스트판(`outputs/career-description.txt`)을 만든다.
- 이력서 `/`는 화면·인쇄 3쪽 모두 바뀌지 않게 한다.

## 현재 상태

- 이력서 원본 `src/data/resume.ts`, 포트폴리오 원본 `src/data/portfolio.ts`. 화면은 `src/app/page.tsx` + `src/components/resume/*`.
- 스타일은 `src/app/globals.css` 하나(2,300줄). 인쇄 규칙은 `@media print`(2146행~)에 있고 `@page`(A4, 여백 12mm 14mm)와 `html, body` 규칙은 전역이다.
- 주의할 기존 규칙: `@media (max-width: 540px)`의 `.page-shell > .resume-section:last-child { display: none; }`. 경력기술서가 `.page-shell`·`.resume-section`을 쓰면 모바일에서 마지막 섹션이 사라진다 → 경력기술서는 자체 클래스(`.career-*`)를 쓴다.
- 검색 차단은 `layout.tsx` robots 메타 + `public/robots.txt` + `next.config.ts` 응답 헤더로 이미 모든 경로에 적용된다.
- 로컬 개발 서버: `.claude/launch.json`(브라우저 패널 preview) 또는 `.claude/dev-server.ps1`.

## 범위

- 추가: `src/data/career.ts`, `src/app/career/page.tsx`, `src/components/career/CareerProject.tsx`, `globals.css`의 `.career-*` 규칙, `outputs/career-description.txt`.
- 변경 없음: `resume.ts`, `portfolio.ts`, 기존 컴포넌트, 기존 CSS 선택자, 이력서·포트폴리오에서 `/career`로 가는 링크.

## 제약

- 사실·수치는 `resume.ts`·`portfolio.ts`·`.codex-local/HANDOFF.md`의 확인된 내용만. 새 수치 금지.
- 수치 조건 유지(선우팜 1.8%·91.7% 조건, 가상 데이터 명시, 음성 AI 측정 기간). 넣지 않는 항목은 설계 문서 '내용 규칙' 그대로.
- 문체 개조식. 이력서 문장을 그대로 옮기지 않는다.
- 새 의존성 추가 없음.
- 커밋·push는 사용자 승인 후.

## 실행 순서

### 0. 기준선 측정

- [ ] 개발 서버를 띄우고 `/`를 Chrome headless `--print-to-pdf`로 PDF 저장, pymupdf로 쪽수와 쪽별 마지막 텍스트 y를 기록한다(scratchpad). 현재 기대값: 3쪽(HANDOFF 최근 기록 754/792/679 전후).
- 완료 기준: 기준 수치가 파일로 남아 있다.

### 1. 근거 추출

- [ ] `portfolio.ts`에서 `farmsco-ai`, `his-cloud`, `db-migration`, `realtime-family`·`realtime-voice`·`realtime-english`·`realtime-guide`, `sunwoo-ai`의 `lead`·`problem`·`decisions`·`verification`을 읽는다.
- [ ] 프로젝트별로 '문제 1~2문장 후보, 판단 후보 4~5개, 수치 후보'를 scratchpad 메모로 뽑고, 설계의 초점 표에 맞는 판단 2~3개·수치 2~3개를 고른다.
  - 팜스코: 데이터 접근 통제(제한 뷰·읽기 전용 계정·SQL 구문 검증), 루트·하위 에이전트로 컨텍스트 관리, 근거 없으면 답 보류 / 1,182문항, 146,044행.
  - 365MC HIS: 레거시 PHP 분리 재구성, 사설 서브넷·Server Role·KMS 봉투 암호화·원본 금고, Blue/Green, 무중단 DB 이관 검증 / 97.6%, 940건, 약 61만 장, 6개 DB, 0.88→0.03~0.05초.
  - 울주 음성 AI: STT Worker 수명주기·끼어들기, 같은 엔진 위 파생 서비스, 현장 PC 서명 업데이트·자동 롤백 / 584세션, 112건·8,917발화, 1,019→137ms.
  - 선우팜: 평가 하네스 전후 비교, LLM Judge 보정, 지식그래프 탐색, 화면 이벤트 연동 / 11.1→6.2%, 1.8%(조건), 91.7%(조건), 736요청.
- 완료 기준: 4개 프로젝트의 선택 목록과 각 수치의 원본 위치(파일·행)가 메모에 있다.

### 2. 데이터 파일 `src/data/career.ts`

- [ ] 타입 정의: `CareerProject { title; client; period; role; stack: string[]; overview; problem; decisions: string[]; results: string[] }`, `CareerOther { title; summary }`, 그리고 `career { header, summary, projects, others }`.
- [ ] 연락처는 `resume.contacts`에서 이메일·전화·GitHub만 골라 쓴다(생년월일 제외).
- [ ] 기간: 팜스코 `2026.09 – 2026.10`, HIS `2026.09 – 2026.12`, 울주 `2026.02 – 2026.06 개발, 이후 운영`, 선우팜 `2026.11 – 진행 중`.
- [ ] 1단계 선택으로 개조식 문장 작성. 그 밖의 프로젝트 4개(울주 예약·클라우드, 365MC ETL, AI DJ 라운지, 방문자 카운팅) 각 한 줄.
- 완료 기준: `npx tsc --noEmit --incremental false` 통과.

### 3. 화면 `src/app/career/page.tsx` + `src/components/career/CareerProject.tsx`

- [ ] 페이지 구성: 머리(이름·"경력기술서"·연락처·포트폴리오 링크) → 경력 요약 → 핵심 프로젝트 4개 → 그 밖의 프로젝트.
- [ ] `metadata.title`만 페이지용으로 지정(robots는 layout 상속).
- [ ] 최상위 래퍼는 `.career-shell`. `.page-shell`·`.resume-section`은 쓰지 않는다.
- 완료 기준: `npm run lint` 통과, 로컬 `/career` 렌더.

### 4. 스타일 `globals.css`

- [ ] 파일 끝에 `.career-*` 화면 규칙(이력서와 같은 변수·글꼴·색) 추가.
- [ ] `@media print` 안에 `.career-*` 인쇄 규칙 추가: 프로젝트 블록 `break-inside: avoid`, 글자 크기·간격 조정. 전역 `@page`·`html, body`는 건드리지 않는다.
- [ ] 모바일(375px) 화면 확인.
- 완료 기준: 기존 선택자 diff 0줄(추가만).

### 5. 2쪽 맞춤

- [ ] `/career` 인쇄 PDF 쪽수·쪽별 마지막 y 측정. 2쪽이 아니면 문장 길이부터 줄이고, 그다음 인쇄 간격을 조정한다(판단 개수를 줄이는 건 마지막 수단).
- [ ] `/` 인쇄를 다시 측정해 0단계 기준선과 쪽수·쪽별 마지막 y가 같은지 확인.
- 완료 기준: `/career` 정확히 2쪽, `/` 기준선과 동일.

### 6. 내용 검증

- [ ] 수치 대조: `career.ts`의 숫자를 모두 뽑아 `resume.ts`·`portfolio.ts`에서 grep으로 찾는다. 없는 숫자는 기간 외에는 0개여야 한다.
- [ ] 중복 점검: `resume.ts` 프로젝트 문장(`contribution`·`technicalPoint`·`impact`)과 같은 문장·15자 이상 같은 구절이 없는지 확인.
- [ ] 금지 항목 grep: 기관명, 모델·공급사명(조건 설명 외), 웹셸·SQLi, 생년월일.
- [ ] 콘솔 오류 0.

### 7. 사용자 검토

- [ ] 2쪽 PDF와 화면 캡처를 사용자에게 보내고 문구 수정 요청을 받는다. 수정 후 5·6단계를 다시 실행한다.

### 8. 텍스트판 `outputs/career-description.txt`

- [ ] 확정된 `career.ts`를 기준으로 일반 텍스트 작성: 경력 요약 → 프로젝트 4개 블록(각 500자 안팎, `·`/`-` 목록만, `**`·`#` 없음) → 그 밖의 프로젝트.
- [ ] 블록별 글자 수 확인.

### 9. 기록·배포

- [ ] `.codex-local/HANDOFF.md` 갱신(변경 파일·검증 결과·복구 방법).
- [ ] 커밋 대상 확인(`next-env.d.ts`·`package-lock.json`·`tsconfig.tsbuildinfo`·`.claude/`·`.codex-local/` 제외), 사용자 승인 후 커밋·push.
- [ ] Vercel 배포 확인 후 운영 `/career` 접속·인쇄 2쪽·`X-Robots-Tag` 헤더 확인.

## 실패·복구

- 이력서 인쇄가 바뀜 → `.career-*` 밖으로 새어 나간 규칙을 찾아 범위를 좁힌다. 안 되면 `git checkout -- src/app/globals.css` 후 4단계를 다시 한다.
- 2쪽에 안 맞음 → 5단계 순서(문장 → 간격 → 판단 개수). 판단을 줄일 때는 사용자에게 어떤 것을 뺄지 알린다.
- 근거 없는 수치 발견 → 해당 문장을 지우거나 원본에 있는 수치로 바꾼다. 새로 조회하지 않는다.
- 배포 후 문제 → `git revert <커밋>` 후 push(승인 후).
- 로컬 전체 되돌리기: 새 파일 삭제(`src/data/career.ts`, `src/app/career/`, `src/components/career/`, `outputs/career-description.txt`) + `git checkout -- src/app/globals.css`.

## 검증 요약

| 항목 | 방법 | 기준 |
|---|---|---|
| 타입·린트 | `npx tsc --noEmit --incremental false`, `npm run lint` | 통과 |
| 경력기술서 쪽수 | Chrome headless PDF + pymupdf | 정확히 2쪽 |
| 이력서 보존 | 같은 방법으로 `/` 측정 | 기준선과 동일 |
| 수치 | grep 대조 | 기간 외 원본 없는 숫자 0 |
| 중복 | 이력서 문장 대조 | 같은 문장 0 |
| 화면 | 데스크톱·375px, 콘솔 | 깨짐 없음, 오류 0 |
| 운영 | 배포 후 접속·헤더 | 200, noindex 헤더 |

## 주니어 요약

이력서는 그대로 두고, 핵심 프로젝트 4개를 "문제 → 판단 → 결과"로 깊게 쓴 2쪽짜리 경력기술서 페이지를 사이트에 추가합니다. 내용은 이미 검증된 이력서·포트폴리오 데이터에서만 가져오고, 스타일은 `.career-*`로 격리해 이력서 인쇄 3쪽이 바뀌지 않게 합니다. 시작 전에 이력서 인쇄 결과를 재 두고, 끝난 뒤 같은지 비교하는 것이 핵심 안전장치입니다. 2쪽에 안 맞으면 문장부터 줄이고, 마지막에 플랫폼 입력용 텍스트판을 만들며, 커밋과 배포는 승인을 받고 합니다.
