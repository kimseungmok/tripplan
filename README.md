# tripplan — NAGOYA DAY 01 (2026.12.12)

나고야 여행 당일에 폰으로 열어 두는 한 페이지짜리 가이드.

- 열기: https://kimseungmok.github.io/tripplan/
- 로컬: `python3 -m http.server -d .` → http://localhost:8000

빌드 없음. `index.html` + `style.css` + `app.js`(UI) + `data.js`(일정·장소 데이터).
지도는 Leaflet + OpenStreetMap(API 키 불필요). 체크 상태는 브라우저 localStorage에 저장.

## 일정 수정
`data.js`만 고치면 됨.
- `places`: 장소 정보. `info` = 확인된 정보, `check` = 확인 필요(주황색 표시)
- `stops`: 체크 대상 일정과 직전 이동 구간(`move`). `optional: true`면 선택 방문

## 미확인 정보 (당일 전 확인)
- 하나오카 웨이팅 접수 방식
- HOTEL ERENOA 체크인 전 짐 보관 가능 여부
- 나고야성 12/12 관람료
- TOP CARD 영업시간
- 크리스마스 마켓 2026 운영시간, 산타 촬영 회차 시간
- 중일빌딩 점등 시간·무료 여부 (2025년 기준만 확인)
- 오스→EDION 이동시간이 일정표에 없음
