# WISH-POSTCARD UNIVERSALEON v25

GitHub `main` 브랜치에 아래 **3개 파일**을 업로드/교체하면 Vercel에서 자동 배포됩니다. (`api/create-payment.js`, `api/check-min-amount.js`, `api/send-certificate.js`는 변경 없음)
- `index.html`
- `api/ipn.js`
- `api/credits.js`

Supabase(`hope-postcard`) 재개 후 SQL Editor에서 **`supabase-schema.sql`**을 실행하고, Vercel Production 환경변수(`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`)를 설정하면 실제 충전권 잔액 DB가 활성화됩니다.

## v25 주요 업그레이드
1. **실제 Supabase 충전권 원장 (`supabase-schema.sql` + `api/ipn.js` + `api/credits.js`)**
   - `credit_accounts`, `credit_ledger`(`payment_id` 멱등), `postcard_orders` 및 RLS + 서비스롤 전용 원자적 RPC(`apply_credit_topup`, `spend_credit_for_postcard`)
   - 결제 모달 내 실시간 잔액 조회 및 잔액 결제(`잔액으로 결제하기`) 버튼 연동 (DB 미연결 시 정직한 대기 안내 표시)
2. **명확한 충전권 사용 안내 + 결제 후 차감/잔액 요약 배너**
   - `10,000원 충전권 → 달 4회차 1,500원 차감 → 남은 8,500원 자동 보관/재사용` 예시와 3단계 사용법 반영
3. **VVIP Sovereign 골드 & 다이아몬드 인증 카드 (`ISO/IEC 7810 ID-1`, `1.586:1`, `1586×1000 px`)**
   - 24K 브러시드 골드, 기요셰 라인, 엠보싱 골드 EMV 칩, 브릴리언트 컷 다이아몬드 센터피스·코너 액센트·스파클 효과


## v26 QA Patch (`index.html` only)
- GitHub `main`에서는 `index.html`만 교체하면 됩니다 (`api/*.js` 변경 없음).
- Fix 1: iPhone 12 mini / 카카오톡 인앱 브라우저 360° 뷰어 세로 스크롤 해제 (`touch-action: pan-y pinch-zoom` + 축 분리 드래그)
- Fix 2: 워크인 금고 중앙 오버레이 제거 + 중앙 고급 탁자 위 클릭 가능한 황금 책 배치
- Fix 3: 실내 360° 좌우 복제(mirror) 제거 → 비대칭 연속 360° 스위트 파노라마
- Fix 4: 작성창 폰트/줄간격 통일, `600자 무료` 카운터 반영, 목적지 리스트·`IPN READY` 여백 개선, 불필요한 `(최소 $...)` 라벨 제거


## v27 Update
- Upload to GitHub `main`: `index.html`, `api/admin.js`, `supabase-schema-v27.sql` (existing 5 `api/*.js` unchanged).
- Run `supabase-schema-v27.sql` in Supabase SQL Editor.
- Add `ADMIN_ACCESS_TOKEN` (strong random secret) and optional `ADMIN_EMAIL` (`yongseok25678@gmail.com`) in Vercel Production env vars.


## v28 Update (`index.html` only)
- GitHub `main`에서는 `index.html` 1개만 교체하면 됩니다 (`api/*.js` 6개 변경 없음).
- 14개 행성별 고유 비대칭 360° 실내 건축·조명·천체 프로파일(`V28_PLANET_PROFILES`) + 외부 360° 최대 이방성 필터링.
- 4차원 공중 부양 세운 황금 책(`#v28Vault4DBook`) + 양옆 솟아오르는 선반(가짜 다이아 0개 유지).
- 별도 각인 팝업(`#v27EngraveOverlay`) 완전 제거 → 금고 중앙 황금 책이 그 자리에서 직접 펼쳐지며 한 글자씩 황금 각인.
- 소망 이루어짐 달성 다이아몬드 → 에머럴드빛 다이아몬드 변신.


## v29 Update (`index.html` only)
- Act 6/8 & 7/8 떠 있던 베이지색 평면 책 박스 완전 제거 → 배경 실제 황금 책 페이지 위에 CSS 3D 원근 각도(`rotateX(42deg)`)로 투명 황금 잉크 글씨 직접 투사.
- 금고 중앙 4D 황금 책 페이지 넘김(`◀ 이전 쪽` / `다음 쪽 ▶` + 좌/우 페이지 탭) 및 클릭 가능한 목차(`목록`, `01쪽`, `02쪽`, …) 추가.
- 히어로 메인 제목·설명 `word-break: keep-all` 적용(한글 외톨이 줄바꿈 제거).


## v30 Update (`index.html` only)
- Act 6/8 & 7/8 배경 실제 황금 책(`v13GoldenBookBgImg`, `1600×900`) 픽셀 좌표 직접 검출 + `object-fit: cover` 실시간 매핑 + CSS `matrix3d(...)` 4점 호모그래피로 데스크톱·모바일 모든 화면비에서 실제 책 페이지 안쪽에 정확히 고정.
- Act 6/8 각인 완료 후 **`3.8초` 정지 읽기 시간**(`V18_DURATIONS[5] = 6200ms`, `closeId = 5100ms`, 부드러운 황금빛 맥동 효과) 추가.


## v31 Update (`index.html` only)
- Firefox CSS `matrix3d` 드리프트 버그 근본 해결 → 사진과 1:1 좌표계를 공유하는 **`<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">`**로 교체.
- 좌·우 양피지 4점 영역 `luminance > 150` **100.00%** 픽셀 검증 완료.
- **왼쪽 페이지(목차·제목·날짜) → 오른쪽 페이지(본문 소망)** 순서대로 황금 펜촉(`#v31EngraveNib`)이 이동하며 한 자 한 자 각인 후 **3.8초 정지 읽기 시간** 제공.
