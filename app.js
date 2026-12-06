(() => {
  const T = window.TRIP, P = T.places, S = T.stops;
  const SHORT = { station: '역', hanaoka: '하나오카', hotel: '호텔', castle: '나고야성', osu: '오스',
    edion: 'EDION', mutsumi: '무츠미', chunichi: '중일빌딩', park: '공원' };
  const CIRCLED = ['', '①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩'];
  const $ = (s) => document.querySelector(s);

  // 체크 상태 저장 (localStorage가 막힌 브라우저에서도 페이지는 동작)
  const load = (k) => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  let done = load('tp:stops'), prep = load('tp:prep');

  const enc = encodeURIComponent;
  const placeUrl = (p) => `https://www.google.com/maps/search/?api=1&query=${enc(p.q)}`;
  const dirUrl = (from, to, mode) => 'https://www.google.com/maps/dir/?api=1' +
    (from ? `&origin=${enc(P[from].q)}` : '') + `&destination=${enc(P[to].q)}` +
    `&travelmode=${mode === 'walk' ? 'walking' : 'transit'}`;
  const modeTxt = (m) => (m === 'walk' ? '🚶' : '🚇 지하철');
  const rideTxt = (mv) => (mv.steps || []).find((t) => t.startsWith('🚇')) || '';
  const timeTxt = (s) => (s.end ? `${s.start}–${s.end}` : s.start);
  const prevPlace = (i) => S[i].move.from || S[i - 1].place;
  const dirBtn = (s) => `<a class="btn sm" target="_blank" rel="noopener" href="${dirUrl(s.move.from, s.place, s.move.mode)}">길찾기</a>`;

  // 방문 순서 번호 (재방문 장소는 "2·4")
  const order = {};
  S.forEach((s, i) => (order[s.place] = order[s.place] ? `${order[s.place]}·${i + 1}` : `${i + 1}`));

  const nextIdx = () => S.findIndex((s) => !done[s.id]);

  // 여행 당일(JST)이면 지연 분 계산
  function lateBy(s) {
    const now = new Date(Date.now() + 9 * 3600e3).toISOString();
    if (now.slice(0, 10) !== T.date || !/^\d\d:\d\d$/.test(s.start)) return 0;
    const m = (t) => +t.slice(0, 2) * 60 + +t.slice(3, 5);
    return Math.max(0, m(now.slice(11, 16)) - m(s.start));
  }

  function detailHtml(key) {
    const p = P[key];
    return `${p.reserve ? `<div class="resv">✅ ${p.reserve}</div>` : ''}
      ${p.addr ? `<div class="addr">${p.addr}</div>` : ''}
      <ul class="info">${p.info.map((t) => `<li>${t}</li>`).join('')}
      ${p.check.map((t) => `<li class="warn"><b>확인 필요</b> ${t}</li>`).join('')}</ul>
      <div class="btns"><a class="btn" href="${placeUrl(p)}" target="_blank" rel="noopener">📍 Google 지도</a>
      ${p.links.map(([l, u]) => `<a class="btn ghost" href="${u}" target="_blank" rel="noopener">${l}</a>`).join('')}</div>`;
  }

  // ---------- 지도 ----------
  const map = L.map('map');
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19, attribution: '© OpenStreetMap'
  }).addTo(map);

  // 도보 = 실제 보행 경로(실선), 지하철 = 경유역 연결(굵은 점선) — routes.js
  S.forEach((s) => {
    if (!s.move) return;
    const color = T.segColors[s.move.seg];
    window.ROUTES[s.move.seg].forEach((r) => {
      const sub = r.t === 'sub';
      L.polyline(r.path, { color, weight: sub ? 6 : 4, opacity: 0.9, lineCap: 'round',
        dashArray: sub ? '1 9' : s.optional ? '6 7' : null }).addTo(map);
      if (sub) r.path.forEach((ll, k) => L.circleMarker(ll, { radius: 4, color, weight: 2, fillColor: '#fff', fillOpacity: 1 })
        .bindTooltip('Ⓜ ' + r.st[k]).addTo(map));
    });
  });

  const markers = {};
  Object.entries(P).forEach(([key, p]) => {
    // 하나오카·무츠미는 약 10m 거리라 아이콘만 좌우로 비켜 표시
    const ax = key === 'mutsumi' ? 32 : key === 'hanaoka' ? -4 : 14;
    const icon = L.divIcon({
      className: '', iconSize: [28, 28], iconAnchor: [ax, 14],
      html: `<div class="pin${p.optional ? ' opt' : ''}"><span>${p.icon}</span><em>${order[key]}</em></div>`
    });
    const here = S.filter((s) => s.place === key);
    const last = here.filter((s) => s.move).pop();
    const popup = `<b>${p.name}</b><br><small>${here.map(timeTxt).join(' / ')}</small>
      <div class="btns">${last ? dirBtn(last) : ''}<a class="btn ghost sm" href="#p-${key}" data-open="${key}">상세</a></div>`;
    markers[key] = L.marker([p.lat, p.lng], { icon, title: p.name, alt: p.name }).addTo(map).bindPopup(popup);
  });
  map.fitBounds(Object.values(P).map((p) => [p.lat, p.lng]), { padding: [24, 24] });

  $('#legend').innerHTML = S.map((s, i) => s.move ? `<span class="${s.optional ? 'opt' : ''}"><i style="background:${T.segColors[s.move.seg]}"></i>${CIRCLED[s.move.seg]} ${SHORT[prevPlace(i)]}→${SHORT[s.place]}${s.optional ? '·선택' : ''}</span>` : '').join('');

  $('#sec-sum').innerHTML = `<a class="resv" href="#p-mutsumi" data-open="mutsumi">✅ 무츠미 본점 · 12/12 <b>17:30–19:00</b> · 2명 예약 확정</a>`;

  // ---------- 렌더 ----------
  function renderTop() {
    const ni = nextIdx(), n = S.filter((s) => done[s.id]).length, pct = Math.round((n / S.length) * 100);
    $('#pct').textContent = `${n}/${S.length} · ${pct}%`;
    $('#barfill').style.width = pct + '%';
    if (ni < 0) { $('#next').innerHTML = '<div class="nx-main">🎉 오늘 일정 완료! 수고했어요.</div>'; return; }
    const s = S[ni], p = P[s.place], late = lateBy(s);
    $('#next').innerHTML = `<div class="nx-main"><span class="nx-tag">NEXT</span>
      <button class="nx-name" data-jump="${s.id}">${p.icon} ${p.name}</button>
      <span class="nx-time">${timeTxt(s)}</span>${late ? `<span class="late">+${late}분 지연</span>` : ''}</div>
      ${s.move ? `<div class="nx-sub"><span>${modeTxt(s.move.mode)} ${s.move.dur} · ${s.move.from ? SHORT[s.move.from] : '현재 위치'} → ${SHORT[s.place]}${rideTxt(s.move) ? `<br>${rideTxt(s.move)}` : ''}</span>${dirBtn(s)}</div>` : ''}`;
  }

  function render() {
    const ni = nextIdx();
    renderTop();

    $('#tl').innerHTML = S.map((s, i) => {
      const p = P[s.place];
      const move = s.move ? `<li class="mv${s.optional ? ' opt' : ''}" style="--c:${T.segColors[s.move.seg]}">
        <span class="seg">${CIRCLED[s.move.seg]}</span>
        <span class="mvtxt">${modeTxt(s.move.mode)} ${s.move.dur}<small>${s.move.time ? s.move.time + ' · ' : ''}${s.move.from ? SHORT[s.move.from] : '현재 위치'}→${SHORT[s.place]}</small>
          ${s.move.steps ? `<ol class="steps">${s.move.steps.map((t) => `<li>${t}</li>`).join('')}</ol>` : ''}</span>
        ${dirBtn(s)}</li>` : '';
      const cls = ['st', done[s.id] && 'done', i === ni && 'next', s.optional && 'opt'].filter(Boolean).join(' ');
      return `${move}<li class="${cls}" id="t-${s.id}">
        <div class="tm">${s.start}${s.end ? `<small>${s.end}</small>` : ''}</div>
        <div class="bd"><button class="nm" data-toggle="${s.id}" aria-expanded="false">${p.icon} ${p.name}</button>
          <span class="lb${s.reserve ? ' rv' : ''}${s.optional ? ' op' : ''}">${s.reserve ? '✅ ' : ''}${s.label}</span>
          <div class="detail" hidden>${detailHtml(s.place)}</div></div>
        <label class="cb"><input type="checkbox" data-stop="${s.id}" ${done[s.id] ? 'checked' : ''} aria-label="${s.check}"></label></li>`;
    }).join('');

    $('#prep').innerHTML = T.prep.map((t, i) => `<li><label><input type="checkbox" data-prep="p${i}" ${prep['p' + i] ? 'checked' : ''}><span>${t}</span></label></li>`).join('');
    $('#day').innerHTML = S.map((s) => `<li class="${s.optional ? 'opt' : ''}"><label><input type="checkbox" data-stop="${s.id}" ${done[s.id] ? 'checked' : ''}><span>${s.check}</span></label></li>`).join('');

    Object.entries(markers).forEach(([k, m]) => m.getElement()?.querySelector('.pin')
      ?.classList.toggle('now', ni >= 0 && S[ni].place === k));
  }

  $('#pl').innerHTML = Object.entries(P).map(([key, p]) => {
    const times = S.filter((s) => s.place === key).map(timeTxt).join(' / ');
    return `<details id="p-${key}" class="pc${p.optional ? ' opt' : ''}"><summary>
      <span class="pi">${p.icon}</span><span class="pn">${p.name}<small>${p.ja} · ${times}</small></span>
      ${p.reserve ? '<span class="badge rv">예약</span>' : ''}${p.optional ? '<span class="badge op">선택</span>' : ''}${p.check.length ? '<span class="badge wn">확인</span>' : ''}
      </summary>${detailHtml(key)}</details>`;
  }).join('');

  // ---------- 이벤트 ----------
  document.addEventListener('change', (e) => {
    const el = e.target;
    if (el.dataset.stop) { done[el.dataset.stop] = el.checked; save('tp:stops', done); render(); }
    if (el.dataset.prep) { prep[el.dataset.prep] = el.checked; save('tp:prep', prep); }
  });

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-toggle],[data-jump],[data-open]');
    if (!t) return;
    if (t.dataset.toggle) {
      const d = t.parentElement.querySelector('.detail'), open = d.hidden;
      d.hidden = !open; t.setAttribute('aria-expanded', open);
      const p = P[S.find((s) => s.id === t.dataset.toggle).place];
      if (open) map.panTo([p.lat, p.lng]);
    } else if (t.dataset.jump) {
      $('#t-' + t.dataset.jump).scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else if (t.dataset.open) {
      $('#p-' + t.dataset.open).open = true;
    }
  });

  $('#reset').addEventListener('click', () => {
    if (!confirm('모든 체크를 초기화할까요?')) return;
    done = {}; prep = {}; save('tp:stops', done); save('tp:prep', prep); render();
  });

  render();
  setInterval(renderTop, 60e3); // 지연 표시만 갱신 (펼친 상세는 유지)
})();
