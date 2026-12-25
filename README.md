# WISH-POSTCARD UNIVERSALEON (v20 · KRW 50,000원 최대 요금표 + 모바일 자동 재생)

GitHub `main` 브랜치에 **한 번에 그대로 업로드**하면 Vercel에서 자동 배포되는 올인원 패키지입니다.

## 포함된 파일 (6개)
- `index.html` — 8막 연속 히어로 필름(V19 유리 보관함·다이아 변신), 모바일 자동 재생(`⏸ 멈춤 / ▶ 계속`), 0-KB 고대 선법 앰비언트 사운드스케이프(`#wpuAudioEngine`, `🔊/🔇`), 탭하여 오버레이 숨김, 6개 국어 지원, 360°×360° 실내/실외 기지, 생체 금고, 황금 책, KRW 최대 50,000원 거리 비례 요금표
- `api/create-payment.js` — 서버 기준 KRW 요금표 검증 및 USD 자동 환산(`1 USD ≈ 1,380 KRW`) 후 NOWPayments 인보이스 생성 (`ipn_callback_url` 자동 포함)
- `api/ipn.js` — NOWPayments IPN 웹훅 HMAC-SHA512(`x-nowpayments-sig`) 서명 검증 (선택형 Supabase `postcard_orders` 상태 업데이트 포함)
- `package.json` — Node 18+ ESM 설정 및 `npm run check`
- `.env.example` — 환경 변수 예시 (실제 키 미포함)
- `README.md` — 배포 가이드

## GitHub `main` 원샷 업로드 방법
1. `wish-postcard-v20-krw50k.zip` 압축을 풉니다.
2. 압축 해제된 **6개 파일과 `api/` 폴더 전체**를 GitHub 저장소 `main` 브랜치에 드래그 앤 드롭하여 커밋합니다.
3. Vercel이 자동으로 감지해 정적 `index.html`과 서버리스 함수(`/api/create-payment`, `/api/ipn`)를 함께 배포합니다.
4. Vercel 프로젝트 **Settings → Environment Variables**에 아래 값을 추가합니다:
   - `NOWPAYMENTS_API_KEY`
   - `NOWPAYMENTS_IPN_SECRET`
   - (선택) `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`

## 요금표 (KRW 최대 50,000원 · 서버/클라이언트 100% 동기화)
| 목적지 | 가격 (KRW) | 비고 |
| --- | ---: | --- |
| 달 (`moon`) | `0원` (1~3회) / `1,500원` (4회+) | `localStorage` 카운터 `X/3` |
| 금성 (`venus`) | `2,500원` | 거리 비례 |
| 화성 (`mars`) | `4,000원` | 거리 비례 |
| 수성 (`mercury`) | `5,500원` | 거리 비례 |
| 유로파 (`europa`) | `8,000원` | 거리 비례 |
| 타이탄 (`titan`) | `11,500원` | 거리 비례 |
| 천왕성 (`uranus`) | `15,500원` | 거리 비례 |
| 트리톤 (`triton`) | `20,000원` | 거리 비례 |
| 명왕성 (`pluto`) | `25,000원` | 거리 비례 |
| 알파 센타우리 (`alpha_centauri`) | `30,000원` | 거리 비례 |
| 시리우스 (`sirius`) | `35,000원` | 거리 비례 |
| 이화 성단 (`ewha`) | `40,000원` | 거리 비례 |
| 오리온 성운 (`orion_nebula`) | `45,000원` | 거리 비례 |
| 은하 끝 (`galaxy_edge`) | `50,000원` | 최대 한도 |
| 맞춤 목적지 (`custom_ai`) | `50,000원` | AI 8K 맞춤 제작 |

## 문법 점검
```bash
npm run check
```
