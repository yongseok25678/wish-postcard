# WISH-POSTCARD UNIVERSALEON v21

GitHub `main` 브랜치에 압축 해제한 파일 **7개(및 `api/` 폴더)**를 그대로 업로드하면 Vercel에서 자동 배포됩니다.

## 포함된 파일 (7개)
- `index.html` — v21 그래픽 우선 UI, ◀ 뒤로 / 앞으로 ▶ 내비게이션, 정확한 KRW 거리 비례 요금(달 1~3회만 무료 / 4회+ 1,500원 / 13개 행성 2,500~50,000원 / 맞춤 AI 50,000원), 600자 무료·초과 1,000자당 +$1(~1,380원), 다이나믹 우주·고대 선법 오디오(`#wpuAudioEngine`), 인트로 1~2장면만 루프·작성 이후 단방향 진행, 실제 보관 엽서 수(`N`)와 정확히 일치하는 금고 선반 + `소망 이루어짐` 금박/다이아 변신, 도착 인증 카드 PNG 생성·다운로드
- `api/create-payment.js` — 서버 기준 KRW 요금 + 600자 초과 1,000자당 +$1 USD 자동 합산 검증 및 NOWPayments 인보이스 생성
- `api/ipn.js` — NOWPayments HMAC-SHA512(`x-nowpayments-sig`) 서명 검증 웹훅
- `api/send-certificate.js` — 도착 인증 카드 이메일 발송(선택형 Resend 연동, 미설정 시 안전한 안내 반환)
- `package.json` — Node 18+ ESM 설정 및 `npm run check`
- `.env.example` — 환경 변수 예시 (실제 키 미포함)
- `README.md` — 배포 가이드

## GitHub `main` 업로드 방법
1. `wish-postcard-v21.zip` 압축을 풉니다.
2. 모든 파일과 `api/` 폴더를 GitHub `main` 브랜치에 업로드하고 커밋합니다.
3. Vercel 프로젝트 **Settings → Environment Variables**:
   - 필수: `NOWPAYMENTS_API_KEY`, `NOWPAYMENTS_IPN_SECRET`
   - 선택(인증 카드 이메일 자동 발송): `RESEND_API_KEY`, `CERTIFICATE_FROM_EMAIL`
   - 선택(DB 기록): `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`
4. `npm run check` 로 3개 API 파일 문법을 확인할 수 있습니다.
