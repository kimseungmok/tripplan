// 여행 데이터. UI(app.js)와 분리. 좌표: 국토지리원 주소검색 / OSM Nominatim (2026-12-06 확인)
// info = 확인된 정보, check = 미확인·당일 확인 필요
window.TRIP = {
  date: '2026-12-12',
  title: '사카에 맛집 & 크리스마스 루트',

  places: {
    station: {
      name: '나고야역', ja: '名古屋駅', icon: '🚉', lat: 35.1709, lng: 136.8816,
      q: '名古屋駅', info: ['10:30 도착, 사카에로 이동'], check: [], links: []
    },
    hanaoka: {
      name: '히츠마부시 하나오카', ja: 'ひつまぶし花岡', icon: '🍱', lat: 35.167271, lng: 136.905197,
      addr: '愛知県名古屋市中区栄3丁目8-115 サンリツノースビル2F',
      q: 'ひつまぶし花岡 名古屋市中区栄3-8-115',
      info: ['영업 11:00–16:00 (L.O. 15:00) · 18:00–22:00 · 무휴', '💴 현금만 (카드 불가)',
        '도착하면 웨이팅 접수 먼저 → 짐 보관', '예상 대기 약 1시간 · 식사 약 1시간',
        '개점 전부터 줄 서는 가게라 토요일은 대기가 더 길 수 있음'],
      check: ['웨이팅 접수 방식 (현장에서 확인)'],
      links: [['☎ 052-252-2733', 'tel:0522522733']]
    },
    hotel: {
      name: 'HOTEL ERENOA', ja: 'ホテルエレノア', icon: '🏨', lat: 35.170799, lng: 136.903229,
      addr: '愛知県名古屋市中区錦3-12-29',
      q: 'Hotel Erenoa 名古屋市中区錦3-12-29',
      info: ['오전: 체크인 전 짐 보관', '여행 끝나면 복귀'],
      check: ['체크인 전 짐 보관 가능 여부'], links: []
    },
    castle: {
      name: '나고야성', ja: '名古屋城 本丸御殿', icon: '🏯', lat: 35.18498, lng: 136.8997,
      addr: '愛知県名古屋市中区本丸1-1',
      q: '名古屋城',
      info: ['개원 9:00–16:30 (폐문 17:00)', '혼마루고텐 입장 16:00까지', '천수각은 현재 입장 불가',
        '혼마루고텐 중심 관광 · 사진', '15:00 출발 목표',
        '지하철 메이조선 名古屋城역 7번 출구 도보 5분'],
      check: ['12/12 관람료 (2027년 1월 행사기간 성인 1,000엔으로 공지됨)'],
      links: [['공식 사이트', 'https://www.nagoyajo.city.nagoya.jp/']]
    },
    osu: {
      name: '오스 상점가 / TOP CARD', ja: 'トップカード 名古屋大須店', icon: '🃏', lat: 35.160339, lng: 136.905777,
      addr: '愛知県名古屋市中区大須3丁目10-24 2階',
      q: 'トップカード 名古屋大須店',
      info: ['TOP CARD 꼭 방문', '주변 상점가 가볍게 구경', '16:30 다음 장소로 출발'],
      check: ['TOP CARD 영업시간·영업 여부'], links: []
    },
    edion: {
      name: 'EDION 히사야 광장', ja: 'エディオン久屋広場', icon: '🎄', lat: 35.16475, lng: 136.90903,
      addr: '名古屋市中区栄3丁目 久屋大通公園内',
      q: 'エディオン久屋広場',
      info: ['🎄 나고야 크리스마스 마켓 2026: 12/4–12/25', '입장 무료 (음식·상품 유료)',
        '대형 생 전나무 트리 · 독일식 음식·음료 · 크리스마스 소품',
        '🎅 산타 촬영: 토·일 엔젤 광장(EDION 북쪽 약 170m), 하루 5회, 회차당 선착순 50팀'],
      check: ['운영시간 (2025년 토·일 11:00–21:00, 2026년은 공식 확인)', '산타 촬영 회차별 시간',
        '오스→EDION 이동시간이 일정에 없음 (실제 마켓 시간 약 20분)'],
      links: [['행사 안내', 'https://bestcalendar.jp/press/166030']]
    },
    mutsumi: {
      name: '테바사키 무츠미 본점', ja: '手羽先むつみ 本店', icon: '🍗', lat: 35.167244, lng: 136.90509,
      addr: '愛知県名古屋市中区栄3-8-125',
      q: '手羽先むつみ 本店 名古屋市中区栄3-8-125',
      reserve: '12/12 17:30–19:00 · 2명 예약 확정',
      info: ['영업 17:00–24:00 · 연중무휴', '예약시간 5–10분 전 도착', '테바사키 + 음료',
        '19:00 식사 종료 목표', '하나오카 바로 옆 블록'],
      check: [],
      links: [['☎ 052-684-5577', 'tel:0526845577'], ['공식 사이트', 'https://tebasaki623.co.jp/ja/shops']]
    },
    chunichi: {
      name: '중일빌딩', ja: '中日ビル', icon: '✨', lat: 35.16825, lng: 136.90967, optional: true,
      addr: '愛知県名古屋市中区栄4-1-1',
      q: '中日ビル 名古屋',
      info: ['CHUNICHI BUILDING CHRISTMAS 2026 (11/13–12/25)', 'B1: 지름 3m 초승달 오브제 + Wish Tree',
        '7F 옥상: Moon Bench 일루미네이션 (~2027/1/31)', '체력 남으면 방문'],
      check: ['점등 시간 (2025년: B1 10–23시, 옥상 17–23시)', '무료 관람 (2025년 무료)'],
      links: [['공식 사이트', 'https://chunichi-building.jp/']]
    },
    park: {
      name: '히사야오오도오리공원', ja: '久屋大通公園 / MIRAI TOWER', icon: '🌃', lat: 35.1712, lng: 136.9087, optional: true,
      addr: '名古屋市中区 久屋大通公園',
      q: '中部電力MIRAI TOWER',
      info: ['야간 산책', '미라이타워 주변 야경 · 크리스마스 조명', '마켓 회장도 이 공원 안', '체력 남으면 방문'],
      check: [], links: []
    }
  },

  // 정류장(체크 대상)과 그 직전 이동 구간. seg = 지도 구간 번호/색
  stops: [
    { id: 's0', place: 'station', start: '10:30', label: '나고야역 도착', check: '나고야역 도착' },
    { id: 's1', place: 'hanaoka', start: '11:00', end: '11:15', label: '웨이팅 접수', check: '하나오카 웨이팅 접수',
      move: { seg: 1, mode: 'transit', from: 'station', time: '10:30–11:00', dur: '30분' } },
    { id: 's2', place: 'hotel', start: '11:30', end: '11:40', label: '짐 보관', check: '호텔 짐 보관',
      move: { seg: 2, mode: 'walk', from: 'hanaoka', time: '11:15–11:30', dur: '15분' } },
    { id: 's3', place: 'hanaoka', start: '12:00', end: '13:00', label: '점심 · 대기에 따라 변동', check: '하나오카 식사 완료',
      move: { seg: 3, mode: 'walk', from: 'hotel', time: '11:40–12:00', dur: '이동+대기' } },
    { id: 's4', place: 'castle', start: '13:30', end: '15:00', label: '관광 90분', check: '나고야성 관광 완료',
      move: { seg: 4, mode: 'transit', from: 'hanaoka', time: '13:00–13:30', dur: '30분' } },
    { id: 's5', place: 'osu', start: '15:30', end: '16:30', label: '60분', check: 'TOP CARD 방문 완료',
      move: { seg: 5, mode: 'transit', from: 'castle', time: '15:00–15:30', dur: '30분' } },
    { id: 's6', place: 'edion', start: '16:30', end: '17:10', label: '크리스마스 마켓', check: 'EDION 크리스마스 마켓 방문',
      move: { seg: 6, mode: 'transit', from: 'osu', time: '16:30–', dur: '⚠ 시간 미배정' } },
    { id: 's7', place: 'mutsumi', start: '17:30', end: '19:00', label: '예약 확정', check: '무츠미 식사 완료', reserve: true,
      move: { seg: 7, mode: 'walk', from: 'edion', time: '17:10–17:30', dur: '예약에 맞춰' } },
    { id: 's8', place: 'chunichi', start: '19:00', label: '선택 방문', check: '중일빌딩 방문 여부 결정', optional: true,
      move: { seg: 8, mode: 'walk', from: 'mutsumi', time: '19:00–', dur: '' } },
    { id: 's9', place: 'park', start: '이후', label: '선택 방문', check: '히사야오오도오리공원 방문 여부 결정', optional: true,
      move: { seg: 9, mode: 'walk', from: 'chunichi', time: '', dur: '' } },
    { id: 's10', place: 'hotel', start: '마지막', label: '복귀 · 시간 미정', check: '호텔 복귀',
      move: { seg: 10, mode: 'walk', from: null, time: '', dur: '현재 위치에서' } }
  ],

  segColors: { 1: '#2b6cdf', 2: '#8a8f98', 3: '#8a8f98', 4: '#1f8a4c', 5: '#e07b00', 6: '#7b4bc4',
    7: '#d0312d', 8: '#0f9a9a', 9: '#c99a00', 10: '#8a8f98' },

  prep: ['하나오카 영업 여부 및 웨이팅 방식 확인', '호텔 짐 보관 가능 여부 확인', '나고야성 입장시간 확인',
    'TOP CARD 영업 여부 확인', '크리스마스 마켓 당일 운영 확인', '산타 이벤트 시간 확인', '무츠미 예약 확인',
    '중일빌딩 운영시간 확인', '교통카드 준비', '하나오카용 현금 준비', '스마트폰 충전', '보조배터리 준비']
};
