# WISH-POSTCARD UNIVERSALEON v23-touch

GitHub `main` 브랜치에서 **`index.html` 파일만 교체**하면 Vercel에서 자동 배포됩니다. (`api/` 폴더 3개 파일은 변경 없음)

## v23-touch 추가 개선 (v23 전체 기능 유지)
1. **화면 터치로 바로 엽서 쓰기**
   - 메인 엽서/히어로/도착 연출 화면(`#v18FilmStage`, `#v19ActorPostcard`) 어디든 한 번 터치/클릭하면 즉시 엽서 작성 화면으로 이동하고 입력창에 포커스됩니다.
   - 360° 뷰어(`#sc360CanvasWrap`, `#v11IndoorViewport`)에서도 **짧은 탭(`< 8px`)**과 **드래그(`>= 8px`)**를 구분해, 회전 조작은 그대로 유지하면서 탭만으로 엽서 작성을 열 수 있습니다.
   - 하단 통합 독(`#v22UnifiedDock`) 및 히어로 우측 하단에 **`✍️ 엽서 쓰기`** 터치 버튼을 추가했습니다.
2. **모바일(iOS/Android) 터치·키보드 최적화**
   - 작성창 텍스트영역/입력창/셀렉트 폰트 최소 `16px` 적용으로 iOS Safari 자동 확대 방지
   - 넉넉한 터치 패딩(`min-height: 44px`, `touch-action: manipulation`) 및 포커스 시 입력창 중앙 부드러운 스크롤
