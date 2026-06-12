# VERISAFE MS (Management System) - B2B GRC SaaS 

VERISAFE MS는 ISO 9001(품질), ISO 14001(환경), ISO 45001(안전보건) 경영시스템을 클라우드 기반으로 완벽히 통제하고 사후심사를 대비하는 엔터프라이즈급 GRC(Governance, Risk management, and Compliance) SaaS 플랫폼입니다.

---

## 🚀 아키텍처 및 핵심 기능 (MVP Release)

1. **독립된 격리 아키텍처 (Multi-Tenancy Readiness)**
   - 기존 의료기기(RM) 솔루션과 소스 코드 및 DB가 완전히 분리된 독립형 Node.js / React 스택으로 빌드되었습니다.
   - 프론트엔드는 TailwindCSS를 활용한 프리미엄 다크 모드 및 Glassmorphism UI를 탑재하여 엔터프라이즈 세일즈 소구력을 극대화했습니다.

2. **AI 기반 동적 리스크 온보딩**
   - 3-Step 마법사 UI를 통해 업종 및 제품군을 입력하면, 서버의 AI 파이프라인(Google Gemini Pro)이 자동으로 ISO 규격별 위해요인/환경측면을 스캐닝하여 동적인 리스크 매트릭스를 반환합니다.
   - **하드 폴백(Hard Fallback) 방어**: 외부 API 통신 장애나 할당량 초과 시, DB의 `MasterRiskTemplate` 시드 데이터로 즉각 우회(Graceful Degradation)하여 무중단 서비스를 보장합니다.

3. **초실시간 Surveillance (Socket.io)**
   - 내부 크롤러 봇이 수집한 법률 개정안을 컴플라이언스 전문가가 승인(APPROVED)하는 순간, 시스템 내 관련 공정의 리스크 심각도($S$)가 재계산됩니다.
   - 이 변동 사항은 웹소켓을 타고 모든 테넌트(고객사)의 대시보드에 적색 맥박(Blinking) 애니메이션 및 토스트 팝업 형태로 즉각 전달되어 능동적 예찰 환경을 구축합니다.

4. **심사원 Audit-Ready 방어 기제**
   - **SHA-256 타임스탬프 해싱**: 현장 작업자가 기록한 모바일 예찰(Daily Patrol) 로그는 생성 즉시 본문과 타임스탬프가 결합되어 SHA-256으로 해싱 및 적재됩니다. 심사 시 '소급 작성' 의혹을 원천 차단하는 블록체인급 무결성을 제공합니다.
   - **휘발성 샌드박스 봇**: URL 파라미터 `?sandbox=true` 인입 시 임시 토큰이 발급되며, 해당 세션이 30분을 초과하면 Cron 스케줄러가 연관된 모든 가상 리스크 데이터를 연쇄 삭제(Cascade Delete)하여 DB를 무균 상태로 유지합니다.

---

## 🛠 상용화 전환을 위한 인프라 마일스톤 가이드 (Production Migration)

본 솔루션을 메인 브랜치(production)로 배포하고 상용 인프라로 스케일업하기 위한 가이드입니다.

### 1. DB 프로덕션 마이그레이션 (SQLite → PostgreSQL)
MVP의 기동성을 위해 구성된 `sqlite` 로컬 환경은 클라우드 환경으로 쉽게 마이그레이션 할 수 있도록 Prisma ORM으로 철저히 추상화되어 있습니다.
1. `VERISAFE-MS-Backend/prisma/schema.prisma` 파일 내 `datasource db`의 `provider`를 `"sqlite"`에서 `"postgresql"`로 변경합니다.
2. 프로덕션 `.env` 파일의 `DATABASE_URL`을 GCP Cloud SQL 또는 AWS RDS의 커넥션 스트링으로 교체합니다.
   ```env
   DATABASE_URL="postgresql://user:password@<cloud-db-endpoint>:5432/verisafe_ms"
   ```
3. `npx prisma migrate deploy` 명령어로 클라우드 DB에 테이블을 동기화합니다.

### 2. 상용 API Key 프로비저닝 (Gemini Pro)
현재 시스템은 임시 목업 키(`mock_key_for_testing`)가 감지되면 내장된 폴백 데이터베이스로 흐르도록 설계되어 있습니다. 상용화 시 소스 코드 배포를 다시 할 필요가 **전혀 없습니다.**
1. SGCA 공식 Google AI Studio 또는 OpenAI 대시보드에서 엔터프라이즈 API Key를 발급받습니다.
2. 백엔드 호스팅 서버(예: Vercel, AWS EC2)의 환경 변수(Environment Variables) 설정 메뉴에서 아래 값을 주입합니다.
   ```env
   GEMINI_API_KEY="AIzaSy...실제_발급_키..."
   ```
3. 백엔드 서버를 재시작하면, 다음 온보딩 요청부터 즉시 실시간 생성형 AI 컴플라이언스 모드로 스위칭되어 동작합니다.

### 3. 마케팅 퍼널 개통 및 샌드박스 바인딩
개발된 30분 만료형 샌드박스 시스템을 활용해 잠재 고객의 이탈률을 낮추고 체험형 마케팅 퍼널을 구축합니다.
1. SGCA Partners 공식 랜딩 페이지 (예: `https://www.sgca-partners.com/solutions/verisafe`) 하단의 **[무료 체험하기]** 버튼 링크를 아래와 같이 바인딩합니다.
   ```html
   <a href="https://app.verisafe-ms.com/dashboard?sandbox=true">로그인 없이 리스크 대시보드 체험하기</a>
   ```
2. 고객은 별도 가입 절차 없이 실시간 웹소켓 애니메이션과 매트릭스 도출 과정을 경험하게 되며, 세션은 서버 Cron 봇에 의해 안전하게 30분 후 소멸됩니다.

---

**Developed by Google Antigravity Team**
