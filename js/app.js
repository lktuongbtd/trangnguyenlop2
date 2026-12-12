/* =========================================================
   LUYỆN THI TRẠNG NGUYÊN TIẾNG VIỆT LỚP 2 – BỘ MÁY PHÒNG THI
   Không đăng nhập · lưu trên thiết bị (localStorage)
   ========================================================= */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const KEY = { name: 'tnv2.name', hist: 'tnv2.history', sess: 'tnv2.session' };
  const DURATION = 30 * 60 * 1000;
  const PTS = 10;
  const DE = window.DE_THI || [];
  const NHOM = window.NHOM_KIEN_THUC || {};
  const CAT_ORDER = ['tv', 'np', 'ct', 'dh', 'nh', 'cd'];

  /* ---------- Lưu trữ an toàn ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* bỏ qua */ } }
  };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = n => String(n).padStart(2, '0');
  const fmtDur = sec => { sec = Math.max(0, Math.round(sec)); return Math.floor(sec / 60) + ':' + pad(sec % 60); };
  const fmtDate = t => { const d = new Date(t); return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()); };
  const ten = (s, m) => (Math.round(s / m * 40) / 4).toString().replace('.', ',');

  /* ---------- Chuẩn bị câu hỏi ---------- */
  const cache = {};
  function getItems(examId) {
    if (cache[examId]) return cache[examId];
    const de = DE.find(d => d.id === examId);
    const out = [];
    if (de) de.items.forEach(it => {
      if (it.t === 'read' || it.t === 'listen') {
        it.qs.forEach(q => out.push({ t: 'mc', sub: it.t, c: it.t === 'read' ? 'dh' : 'nh', q: q[0], o: q[1], a: q[2], e: q[3], passage: it.p, ptitle: it.title }));
      } else out.push(it);
    });
    cache[examId] = out;
    return out;
  }
  const getDe = id => DE.find(d => d.id === id);

  function typeLabel(it) {
    if (it.sub === 'read') return 'Đọc hiểu';
    if (it.sub === 'listen') return 'Nghe hiểu';
    if (it.c === 'ct') return it.t === 'mc' ? 'Chính tả · chọn đáp án' : 'Chính tả · điền chữ';
    if (it.c === 'cd' && it.t === 'fill') return 'Câu đố · viết đáp án';
    return { mc: 'Trắc nghiệm', fill: 'Điền từ', match: 'Ghép cặp', order: 'Sắp xếp câu' }[it.t] || '';
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function shuffleNotIdentity(n) {
    const id = [...Array(n).keys()];
    if (n < 2) return id;
    let p; do { p = shuffle(id); } while (p.every((v, i) => v === i));
    return p;
  }
  function makePerms(items) {
    return items.map(it => {
      if (it.t === 'mc') return shuffle([...Array(it.o.length).keys()]);
      if (it.t === 'match') return shuffleNotIdentity(it.p.length);
      if (it.t === 'order') return shuffleNotIdentity(it.s.length);
      return null;
    });
  }

  /* ---------- Chấm điểm ---------- */
  function norm(s) {
    s = String(s == null ? '' : s).normalize('NFC').toLowerCase().replace(/\s+/g, ' ').trim();
    s = s.replace(/^["“”'‘’]+|["“”'‘’]+$/g, '').trim();
    if (s.length > 1) s = s.replace(/[.\s]+$/, '');
    return s;
  }
  function isDone(it, a) {
    if (a == null) return false;
    if (it.t === 'mc') return typeof a === 'number';
    if (it.t === 'fill') return String(a).trim() !== '';
    if (it.t === 'match') return Array.isArray(a) && a.length === it.p.length && a.every(v => v != null);
    if (it.t === 'order') return Array.isArray(a) && a.length === it.s.length;
    return false;
  }
  function isStarted(it, a) {
    if (it.t === 'match') return Array.isArray(a) && a.some(v => v != null);
    if (it.t === 'order') return Array.isArray(a) && a.length > 0;
    return isDone(it, a);
  }
  function grade(it, a) {
    if (!isDone(it, a)) return false;
    if (it.t === 'mc') return a === it.a;
    if (it.t === 'fill') { const u = norm(a); return it.ans.some(x => norm(x) === u); }
    if (it.t === 'match') return a.every((v, i) => v === i);
    if (it.t === 'order') {
      const u = norm(a.map(k => it.s[k]).join(' '));
      return [it.s.join(' ')].concat(it.alts || []).some(x => norm(x) === u);
    }
    return false;
  }
  function userText(it, a) {
    if (!isStarted(it, a)) return '(bỏ trống)';
    if (it.t === 'mc') return it.o[a];
    if (it.t === 'fill') return String(a).trim();
    if (it.t === 'match') return it.p.map((pr, i) => pr[0] + ' → ' + (a[i] == null ? '…' : it.p[a[i]][1])).join('; ');
    if (it.t === 'order') return a.map(k => it.s[k]).join(' ') + (isDone(it, a) ? it.end : ' …');
    return '';
  }
  function rightText(it) {
    if (it.t === 'mc') return it.o[it.a];
    if (it.t === 'fill') return it.ans[0];
    if (it.t === 'match') return it.p.map(pr => pr[0] + ' → ' + pr[1]).join('; ');
    if (it.t === 'order') return it.s.join(' ') + it.end;
    return '';
  }

  /* ---------- Trạng thái ---------- */
  let sess = null;          // bài thi đang làm
  let tick = null;          // bộ đếm giờ
  let matchSel = null;      // ô bên trái đang chọn khi ghép cặp
  let viewRecord = null;    // kết quả đang xem
  let showScript = false;   // hiện lời bài nghe

  const getName = () => store.get(KEY.name, '') || '';
  const getHist = () => { const h = store.get(KEY.hist, []); return Array.isArray(h) ? h : []; };
  const saveSess = () => { if (sess) store.set(KEY.sess, sess); };

  /* ---------- Màn hình ---------- */
  const SCREENS = ['scrHome', 'scrExam', 'scrResult', 'scrHistory'];
  function show(id) {
    SCREENS.forEach(s => { $(s).hidden = s !== id; });
    document.body.classList.toggle('in-exam', id === 'scrExam');
    window.scrollTo(0, 0);
  }

  /* ---------- Hộp thoại & thông báo ---------- */
  let modalEsc = null;
  function modal(title, html, buttons, cancellable) {
    $('mdTitle').textContent = title;
    $('mdBody').innerHTML = html;
    const act = $('mdAct'); act.innerHTML = '';
    buttons.forEach(b => {
      const el = document.createElement('button');
      el.type = 'button'; el.className = 'btn ' + (b.cls || 'ghost'); el.textContent = b.label;
      el.addEventListener('click', () => { if (!b.keep) closeModal(); if (b.fn) b.fn(el); });
      act.appendChild(el);
    });
    modalEsc = cancellable === false ? null : closeModal;
    $('modal').hidden = false;
    const first = act.querySelector('.btn:last-child'); if (first) first.focus();
  }
  function closeModal() { $('modal').hidden = true; modalEsc = null; }
  let toastT = null;
  function toast(msg) {
    const t = $('toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2800);
  }

  /* ---------- Trang chủ ---------- */
  function renderHome() {
    $('nameInput').value = getName();
    const hist = getHist();
    const best = {}, count = {};
    hist.forEach(r => {
      count[r.examId] = (count[r.examId] || 0) + 1;
      if (best[r.examId] == null || r.score > best[r.examId].score) best[r.examId] = r;
    });
    $('examGrid').innerHTML = DE.map(d => {
      const n = getItems(d.id).length;
      const b = best[d.id];
      const badge = b ? '<span class="best has">Cao nhất ' + b.score + '/' + b.max + ' · ' + count[d.id] + ' lần thi</span>' : '<span class="best">Chưa thi</span>';
      return '<button class="ecard" type="button" data-id="' + d.id + '"><span class="no">Đề số ' + d.id + '</span><span class="tp">' + esc(d.topic) + '</span><span class="meta">' + n + ' câu · 30 phút · ' + (n * PTS) + ' điểm</span>' + badge + '<span class="go">Vào thi ›</span></button>';
    }).join('');
    const done = Object.keys(count).length;
    $('homeStats').textContent = 'Đã thi ' + done + '/' + DE.length + ' đề · ' + hist.length + ' lượt thi trên thiết bị này';
    // bài làm dở
    const s = store.get(KEY.sess, null);
    if (s && getDe(s.examId)) {
      const left = s.deadline - Date.now();
      $('resumeText').textContent = 'Đề số ' + s.examId + ' – ' + getDe(s.examId).topic + '. Thời gian còn lại: ' + fmtDur(left / 1000) + '.';
      $('resumeBox').hidden = false;
    } else $('resumeBox').hidden = true;
    show('scrHome');
  }

  function saveName() {
    const v = $('nameInput').value.trim().slice(0, 40);
    store.set(KEY.name, v);
    $('nameSaved').textContent = v ? 'Đã lưu tên: ' + v : 'Đã xóa tên. Bài thi sẽ ghi là “Học sinh”.';
  }

  /* ---------- Bắt đầu / tiếp tục thi ---------- */
  function startExam(examId) {
    const cur = store.get(KEY.sess, null);
    if (cur && getDe(cur.examId)) {
      if (cur.deadline <= Date.now()) { sess = cur; finish(true); return; }
      if (cur.examId === examId) { resume(); return; }
      modal('Bạn đang làm dở một bài thi',
        '<p>Đề số ' + cur.examId + ' chưa nộp và đồng hồ vẫn đang chạy (còn ' + fmtDur((cur.deadline - Date.now()) / 1000) + ').</p><p>Hãy vào thi tiếp hoặc nộp bài đó trước khi làm đề mới.</p>',
        [{ label: 'Nộp bài đó', cls: 'ghost', fn: () => { sess = cur; finish(false); } }, { label: 'Vào thi tiếp', cls: 'red', fn: resume }]);
      return;
    }
    const items = getItems(examId);
    const now = Date.now();
    sess = { v: 1, examId, name: getName() || 'Học sinh', start: now, deadline: now + DURATION, ans: items.map(() => null), mark: items.map(() => false), cur: 0, perm: makePerms(items) };
    saveSess();
    openRoom();
  }
  function resume() {
    const s = store.get(KEY.sess, null);
    if (!s || !getDe(s.examId)) { renderHome(); return; }
    sess = s;
    if (sess.deadline <= Date.now()) { finish(true); return; }
    openRoom();
  }
  function openRoom() {
    const de = getDe(sess.examId);
    const items = getItems(sess.examId);
    $('exTitle').textContent = 'Đề số ' + de.id + ': ' + de.topic;
    $('exInfo').textContent = 'Thí sinh: ' + sess.name + ' · ' + items.length + ' câu · 30 phút';
    matchSel = null; showScript = false;
    show('scrExam');
    renderQ();
    clearInterval(tick);
    tick = setInterval(updateTimer, 250);
    updateTimer();
  }

  function updateTimer() {
    if (!sess) return;
    const left = sess.deadline - Date.now();
    if (left <= 0) { $('timerText').textContent = '00:00'; finish(true); return; }
    const sec = Math.ceil(left / 1000);
    $('timerText').textContent = pad(Math.floor(sec / 60)) + ':' + pad(sec % 60);
    $('timer').classList.toggle('warn', left <= 5 * 60 * 1000);
  }

  /* ---------- Hiển thị câu hỏi ---------- */
  function renderQ() {
    const items = getItems(sess.examId);
    const i = sess.cur, it = items[i];
    $('qNum').textContent = 'Câu ' + (i + 1) + '/' + items.length;
    $('qType').textContent = typeLabel(it);
    $('btnFlag').setAttribute('aria-pressed', sess.mark[i] ? 'true' : 'false');
    $('btnFlag').textContent = sess.mark[i] ? 'Bỏ đánh dấu' : 'Đánh dấu';
    $('qText').textContent = it.q;
    // đoạn đọc / nghe
    let ph = '';
    if (it.sub === 'read') ph = '<div class="passage"><h4>' + esc(it.ptitle) + '</h4><p>' + esc(it.passage) + '</p></div>';
    if (it.sub === 'listen') {
      ph = '<div class="listen"><button class="btn red" type="button" id="btnSpeak"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8a5 5 0 0 1 0 8M18.5 5.5a8.5 8.5 0 0 1 0 13" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>Nghe bài</button>' +
        '<p>Bấm nút để nghe đoạn văn, có thể nghe lại nhiều lần rồi trả lời câu hỏi.</p>' +
        '<button class="btn ghost mini" type="button" id="btnScript">' + (showScript ? 'Ẩn lời bài nghe' : 'Không nghe được? Hiện lời') + '</button>' +
        (showScript ? '<div class="script">' + esc(it.passage) + '</div>' : '') + '</div>';
    }
    $('qPassage').innerHTML = ph;
    if (it.sub === 'listen') {
      $('btnSpeak').addEventListener('click', () => { if (!speak(it.passage)) { showScript = true; renderQ(); toast('Thiết bị chưa hỗ trợ đọc tiếng Việt – lời bài nghe đã được hiện ra.'); } });
      $('btnScript').addEventListener('click', () => { showScript = !showScript; renderQ(); });
    }
    renderBody(it, i);
    $('btnPrev').disabled = i === 0;
    $('btnNext').textContent = i === items.length - 1 ? 'Xem lại & nộp bài' : 'Câu tiếp theo ›';
    renderGrid();
  }

  function setAns(v) {
    sess.ans[sess.cur] = v;
    saveSess();
    renderGrid();
  }

  function renderBody(it, i) {
    const body = $('qBody');
    const a = sess.ans[i];
    const perm = sess.perm[i];
    if (it.t === 'mc') {
      body.innerHTML = '<div class="opts">' + perm.map((oi, k) =>
        '<button type="button" class="opt' + (a === oi ? ' sel' : '') + '" data-o="' + oi + '" aria-pressed="' + (a === oi) + '"><span class="k">' + 'ABCD'[k] + '</span><span>' + esc(it.o[oi]) + '</span></button>').join('') + '</div>';
      body.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => { setAns(+b.dataset.o); renderBody(it, i); }));
    } else if (it.t === 'fill') {
      body.innerHTML = '<label class="hint" for="fillInput">Gõ câu trả lời vào ô dưới đây:</label><br><input class="fill-in" id="fillInput" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="60" placeholder="Viết câu trả lời…">';
      const inp = $('fillInput');
      inp.value = a || '';
      inp.addEventListener('input', () => setAns(inp.value));
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); go(1); } });
    } else if (it.t === 'match') {
      const ans = Array.isArray(a) ? a : it.p.map(() => null);
      const rightOwner = {};
      ans.forEach((r, l) => { if (r != null) rightOwner[r] = l; });
      const left = it.p.map((pr, l) => {
        const paired = ans[l] != null;
        return '<button type="button" class="mitem p' + l + (paired ? ' paired' : '') + (matchSel === l ? ' active' : '') + '" data-l="' + l + '"><span class="tag">' + (paired ? l + 1 : '') + '</span><span>' + esc(pr[0]) + '</span></button>';
      }).join('');
      const right = perm.map(r => {
        const own = rightOwner[r];
        return '<button type="button" class="mitem' + (own != null ? ' paired p' + own : '') + '" data-r="' + r + '"><span class="tag">' + (own != null ? own + 1 : '') + '</span><span>' + esc(it.p[r][1]) + '</span></button>';
      }).join('');
      body.innerHTML = '<p class="hint">Chạm một ô bên trái, sau đó chạm ô phù hợp bên phải. Chạm lại ô đã nối để bỏ nối.</p><div class="match"><div class="mcol"><h5>Cột A</h5>' + left + '</div><div class="mcol"><h5>Cột B</h5>' + right + '</div></div>';
      body.querySelectorAll('[data-l]').forEach(b => b.addEventListener('click', () => {
        const l = +b.dataset.l;
        const cur = ans.slice();
        if (cur[l] != null) { cur[l] = null; matchSel = l; setAns(cur); }
        else matchSel = matchSel === l ? null : l;
        renderBody(it, i);
      }));
      body.querySelectorAll('[data-r]').forEach(b => b.addEventListener('click', () => {
        const r = +b.dataset.r;
        const cur = ans.slice();
        if (matchSel != null) {
          cur.forEach((v, k) => { if (v === r) cur[k] = null; });
          cur[matchSel] = r; matchSel = null; setAns(cur);
        } else if (rightOwner[r] != null) {
          cur[rightOwner[r]] = null; setAns(cur);
        } else { toast('Hãy chọn một ô ở cột A trước.'); }
        renderBody(it, i);
      }));
    } else if (it.t === 'order') {
      const chosen = Array.isArray(a) ? a : [];
      const line = chosen.length
        ? chosen.map((k, pos) => '<button type="button" class="chip" data-pos="' + pos + '">' + esc(it.s[k]) + '</button>').join('') + '<span class="order-end">' + esc(it.end) + '</span>'
        : '<span class="ph">Chạm các thẻ từ bên dưới theo đúng thứ tự…</span>';
      const bank = perm.filter(k => chosen.indexOf(k) < 0).map(k => '<button type="button" class="chip" data-k="' + k + '">' + esc(it.s[k]) + '</button>').join('');
      body.innerHTML = '<div class="order-line" aria-label="Câu em sắp xếp">' + line + '</div><div class="order-bank">' + (bank || '<span class="hint">Đã dùng hết các thẻ từ.</span>') + '</div>' +
        (chosen.length ? '<p><button type="button" class="btn ghost mini" id="btnOrderReset">Làm lại câu này</button></p>' : '');
      body.querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', () => { setAns(chosen.concat(+b.dataset.k)); renderBody(it, i); }));
      body.querySelectorAll('[data-pos]').forEach(b => b.addEventListener('click', () => { const c = chosen.slice(); c.splice(+b.dataset.pos, 1); setAns(c.length ? c : null); renderBody(it, i); }));
      const rs = $('btnOrderReset'); if (rs) rs.addEventListener('click', () => { setAns(null); renderBody(it, i); });
    }
  }

  function renderGrid() {
    const items = getItems(sess.examId);
    let done = 0;
    $('gridNav').innerHTML = items.map((it, i) => {
      const d = isDone(it, sess.ans[i]); if (d) done++;
      const cls = 'gbtn' + (d ? ' done' : '') + (sess.mark[i] ? ' mark' : '') + (i === sess.cur ? ' cur' : '');
      return '<button type="button" class="' + cls + '" data-q="' + i + '" aria-label="Câu ' + (i + 1) + (d ? ', đã làm' : ', chưa làm') + (sess.mark[i] ? ', đánh dấu' : '') + '">' + (i + 1) + '</button>';
    }).join('');
    $('gridNav').querySelectorAll('.gbtn').forEach(b => b.addEventListener('click', () => goTo(+b.dataset.q)));
    $('progressText').textContent = 'Đã làm ' + done + '/' + items.length + ' câu';
  }

  function goTo(i) {
    stopSpeak();
    matchSel = null; showScript = false;
    sess.cur = i; saveSess(); renderQ();
    const card = $('qcard'); if (card.getBoundingClientRect().top < 0) card.scrollIntoView({ block: 'start' });
  }
  function go(d) {
    const n = getItems(sess.examId).length;
    const j = sess.cur + d;
    if (j < 0) return;
    if (j >= n) { askSubmit(); return; }
    goTo(j);
  }

  function askSubmit() {
    const items = getItems(sess.examId);
    const left = items.filter((it, i) => !isDone(it, sess.ans[i])).length;
    const marked = sess.mark.filter(Boolean).length;
    let html = left ? '<p>Em còn <b>' + left + ' câu</b> chưa làm xong.</p>' : '<p>Em đã làm xong tất cả các câu.</p>';
    if (marked) html += '<p>Có ' + marked + ' câu đang được đánh dấu để xem lại.</p>';
    html += '<p>Sau khi nộp, em sẽ <b>không sửa được</b> đáp án nữa. Em có chắc chắn muốn nộp bài?</p>';
    modal('Nộp bài thi?', html, [{ label: 'Làm tiếp', cls: 'ghost' }, { label: 'Nộp bài', cls: 'red', fn: () => finish(false) }]);
  }

  /* ---------- Nộp bài ---------- */
  function finish(auto) {
    if (!sess) return;
    clearInterval(tick); tick = null; stopSpeak();
    const s = sess; sess = null;
    store.del(KEY.sess);
    const items = getItems(s.examId);
    const de = getDe(s.examId);
    const cats = {};
    let right = 0;
    const res = items.map((it, i) => {
      const ok = grade(it, s.ans[i]);
      if (ok) right++;
      const c = cats[it.c] || (cats[it.c] = [0, 0]);
      c[1]++; if (ok) c[0]++;
      return ok;
    });
    const end = Math.min(Date.now(), s.deadline);
    const rec = {
      id: Date.now(), examId: s.examId, topic: de.topic, name: s.name, start: s.start, end,
      dur: Math.round((end - s.start) / 1000), right, total: items.length,
      score: right * PTS, max: items.length * PTS, auto: !!auto, res, cats, ans: s.ans, perm: s.perm
    };
    const hist = getHist(); hist.push(rec);
    while (hist.length > 300) hist.shift();
    if (!store.set(KEY.hist, hist)) toast('Không lưu được lịch sử trên thiết bị này.');
    closeModal();
    showResult(rec);
    if (auto) toast('Hết giờ! Bài thi đã được tự động nộp.');
  }

  /* ---------- Kết quả ---------- */
  function showResult(rec) {
    viewRecord = rec;
    const items = getItems(rec.examId);
    const pct = rec.right / rec.total;
    $('rsScore').textContent = rec.score;
    $('rsMax').textContent = '/' + rec.max + ' điểm';
    $('rsExam').textContent = 'Đề số ' + rec.examId + ': ' + rec.topic;
    $('rsHeadline').textContent = pct >= 0.9 ? 'Xuất sắc! Em làm bài rất giỏi' : pct >= 0.75 ? 'Rất tốt! Em nắm bài chắc chắn' : pct >= 0.5 ? 'Khá tốt! Cố thêm chút nữa nhé' : 'Em cần luyện tập thêm';
    $('rsSub').textContent = 'Thí sinh: ' + rec.name + ' · Nộp lúc ' + fmtDate(rec.end) + (rec.auto ? ' · Tự động nộp khi hết giờ' : '');
    $('rsRight').textContent = rec.right;
    $('rsWrong').textContent = rec.total - rec.right;
    $('rsTime').textContent = fmtDur(rec.dur);
    $('rsTen').textContent = ten(rec.score, rec.max);
    $('btnNextExam').textContent = 'Làm đề tiếp theo (Đề ' + (rec.examId % DE.length + 1) + ')';
    // nhóm kiến thức
    $('rsCats').innerHTML = CAT_ORDER.filter(c => rec.cats[c]).map(c => {
      const [r, t] = rec.cats[c];
      const p = Math.round(r / t * 100);
      const cls = p >= 80 ? '' : p >= 50 ? 'mid' : 'low';
      const lv = p >= 80 ? 'Vững vàng' : p >= 50 ? 'Khá – cần luyện thêm' : 'Cần cố gắng';
      const tip = p >= 80 ? 'Em đã nắm tốt phần này. Tiếp tục phát huy nhé!' : (NHOM[c] ? NHOM[c].goiY : '');
      return '<div class="cat"><div class="cat-top"><span>' + esc(NHOM[c] ? NHOM[c].ten : c) + '</span><span>' + r + '/' + t + ' câu</span></div><div class="bar"><i class="' + cls + '" style="width:' + p + '%"></i></div><p><span class="lv">' + lv + ' (' + p + '%).</span> ' + esc(tip) + '</p></div>';
    }).join('');
    // đáp án và lời giải
    $('rsReview').innerHTML = items.map((it, i) => {
      const ok = rec.res[i];
      const a = rec.ans ? rec.ans[i] : null;
      const src = it.sub ? '<details class="src"><summary>' + (it.sub === 'read' ? 'Xem bài đọc' : 'Xem lời bài nghe') + '</summary>' + esc(it.passage) + '</details>' : '';
      return '<div class="rv ' + (ok ? 'ok' : 'bad') + '"><div class="rv-top"><span>Câu ' + (i + 1) + '</span><span class="muted">' + esc(typeLabel(it)) + '</span><span class="res">' + (ok ? 'Đúng +' + PTS : 'Chưa đúng') + '</span></div>' + src +
        '<p class="q">' + esc(it.q) + '</p><dl><dt>Em trả lời:</dt><dd>' + esc(userText(it, a)) + '</dd><dt>Đáp án:</dt><dd><b>' + esc(rightText(it)) + '</b></dd></dl>' +
        (it.e ? '<p class="exp">' + esc(it.e) + '</p>' : '') + '</div>';
    }).join('');
    show('scrResult');
  }

  /* ---------- Lịch sử ---------- */
  function renderHistory() {
    const hist = getHist().slice().reverse();
    $('histEmpty').hidden = hist.length > 0;
    $('histTable').hidden = hist.length === 0;
    $('btnCsv').disabled = hist.length === 0;
    $('btnClear').disabled = hist.length === 0;
    $('histBody').innerHTML = hist.map(r =>
      '<tr><td>' + fmtDate(r.end) + '</td><td>' + esc(r.name) + '</td><td>Đề ' + r.examId + ' – ' + esc(r.topic) + '</td><td class="num"><b>' + r.score + '</b>/' + r.max + '</td><td class="num">' + r.right + '/' + r.total + '</td><td class="num">' + fmtDur(r.dur) + (r.auto ? ' (hết giờ)' : '') + '</td><td><button class="btn ghost mini" type="button" data-rid="' + r.id + '">Xem lại</button></td></tr>').join('');
    $('histBody').querySelectorAll('[data-rid]').forEach(b => b.addEventListener('click', () => {
      const r = getHist().find(x => String(x.id) === b.dataset.rid);
      if (r && getDe(r.examId)) showResult(r);
    }));
    show('scrHistory');
  }

  function csvText() {
    const q = v => { const s = String(v == null ? '' : v); return /[",\n;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
    const head = ['Thời điểm nộp', 'Thí sinh', 'Đề số', 'Chủ đề', 'Điểm', 'Điểm tối đa', 'Quy ra thang 10', 'Số câu đúng', 'Số câu sai hoặc bỏ trống', 'Tổng số câu', 'Thời gian làm (phút:giây)', 'Tự động nộp khi hết giờ']
      .concat(CAT_ORDER.map(c => (NHOM[c] ? NHOM[c].ten : c) + ' (đúng/tổng)'));
    const rows = getHist().map(r => [fmtDate(r.end), r.name, r.examId, r.topic, r.score, r.max, ten(r.score, r.max), r.right, r.total - r.right, r.total, fmtDur(r.dur), r.auto ? 'Có' : 'Không']
      .concat(CAT_ORDER.map(c => r.cats && r.cats[c] ? r.cats[c][0] + '/' + r.cats[c][1] : '')));
    return '﻿' + [head].concat(rows).map(row => row.map(q).join(',')).join('\r\n');
  }
  function exportCsv() {
    const text = csvText();
    const d = new Date();
    const fname = 'ket-qua-trang-nguyen-tv2-' + d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + '.csv';
    let framed = false;
    try { framed = window.self !== window.top; } catch (e) { framed = true; }
    if (!framed) {
      try {
        const blob = new Blob([text], { type: 'text/csv;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = fname; document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 2000);
        toast('Đã tải file ' + fname);
        return;
      } catch (e) { /* chuyển sang cách sao chép */ }
    }
    modal('Xuất kết quả CSV',
      '<p>Trang đang mở trong khung xem trước nên trình duyệt chặn tải file. Hãy sao chép nội dung dưới đây, dán vào Notepad và lưu với tên <b>' + esc(fname) + '</b> (hoặc dán thẳng vào Excel).</p><textarea id="csvBox" readonly></textarea>',
      [{ label: 'Đóng', cls: 'ghost' }, { label: 'Sao chép', cls: 'gold', keep: true, fn: () => {
        const box = $('csvBox');
        const done = () => toast('Đã sao chép nội dung CSV.');
        try { navigator.clipboard.writeText(text.replace(/^﻿/, '')).then(done, () => { box.select(); document.execCommand('copy'); done(); }); }
        catch (e) { box.select(); try { document.execCommand('copy'); done(); } catch (e2) { toast('Hãy bôi đen và sao chép thủ công.'); } }
      } }]);
    $('csvBox').value = text.replace(/^﻿/, '');
  }
  function clearHistory() {
    modal('Xóa toàn bộ lịch sử?', '<p>Tất cả kết quả thi đã lưu trên thiết bị này sẽ bị xóa và <b>không khôi phục được</b>. Em có thể xuất file CSV trước khi xóa.</p>',
      [{ label: 'Hủy', cls: 'ghost' }, { label: 'Xóa lịch sử', cls: 'red', fn: () => { store.del(KEY.hist); toast('Đã xóa lịch sử thi.'); renderHistory(); } }]);
  }

  /* ---------- Giọng đọc ---------- */
  let viVoice = null;
  function pickVoice() {
    try { const vs = window.speechSynthesis.getVoices(); viVoice = vs.find(v => /^vi/i.test(v.lang)) || null; } catch (e) { viVoice = null; }
  }
  function speak(text) {
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') return false;
    try {
      pickVoice();
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'vi-VN'; if (viVoice) u.voice = viVoice; u.rate = 0.85;
      window.speechSynthesis.speak(u);
      if (!viVoice) toast('Nếu máy không đọc được tiếng Việt, hãy bấm “Hiện lời”.');
      return true;
    } catch (e) { return false; }
  }
  function stopSpeak() { try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) { /* bỏ qua */ } }
  if ('speechSynthesis' in window) { pickVoice(); try { window.speechSynthesis.onvoiceschanged = pickVoice; } catch (e) { /* bỏ qua */ } }

  /* ---------- Gắn sự kiện ---------- */
  $('nameForm').addEventListener('submit', e => { e.preventDefault(); saveName(); });
  $('nameInput').addEventListener('change', saveName);
  $('examGrid').addEventListener('click', e => { const c = e.target.closest('.ecard'); if (c) { saveNameSilently(); startExam(+c.dataset.id); } });
  function saveNameSilently() { store.set(KEY.name, $('nameInput').value.trim().slice(0, 40)); }
  $('btnResume').addEventListener('click', resume);
  $('btnResumeSubmit').addEventListener('click', () => {
    modal('Nộp bài đang làm dở?', '<p>Bài thi sẽ được chấm với những câu đã làm. Sau khi nộp không sửa được nữa.</p>',
      [{ label: 'Hủy', cls: 'ghost' }, { label: 'Nộp bài', cls: 'red', fn: () => { const s = store.get(KEY.sess, null); if (s && getDe(s.examId)) { sess = s; finish(s.deadline <= Date.now()); } else renderHome(); } }]);
  });
  $('btnPrev').addEventListener('click', () => go(-1));
  $('btnNext').addEventListener('click', () => go(1));
  $('btnSubmit').addEventListener('click', askSubmit);
  $('btnFlag').addEventListener('click', () => { sess.mark[sess.cur] = !sess.mark[sess.cur]; saveSess(); renderQ(); });
  $('btnRetry').addEventListener('click', () => startExam(viewRecord.examId));
  $('btnNextExam').addEventListener('click', () => startExam(viewRecord.examId % DE.length + 1));
  $('btnHomeFromRs').addEventListener('click', renderHome);
  $('btnCsv').addEventListener('click', exportCsv);
  $('btnClear').addEventListener('click', clearHistory);
  function leaveTo(fn) {
    if (sess) { toast('Đang trong giờ thi – hãy nộp bài trước.'); return; }
    fn();
  }
  $('navHome').addEventListener('click', () => leaveTo(renderHome));
  $('navHistory').addEventListener('click', () => leaveTo(renderHistory));
  $('brandLink').addEventListener('click', e => { e.preventDefault(); leaveTo(renderHome); });
  $('modal').addEventListener('click', e => { if (e.target === $('modal') && modalEsc) modalEsc(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !$('modal').hidden && modalEsc) { modalEsc(); return; }
    if (!sess || $('scrExam').hidden || !$('modal').hidden) return;
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea') return;
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'ArrowLeft') go(-1);
  });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && sess) updateTimer(); });

  /* ---------- Khởi động ---------- */
  function boot() {
    const s = store.get(KEY.sess, null);
    if (s && getDe(s.examId) && s.deadline <= Date.now()) {
      sess = s; finish(true); return;
    }
    if (s && !getDe(s.examId)) store.del(KEY.sess);
    renderHome();
  }
  boot();

  // Giao diện kiểm thử (chỉ đọc dữ liệu đề, không ảnh hưởng người dùng)
  window.TNV2 = { getItems, grade, norm, isDone, csvText, get session() { return sess; } };
})();
