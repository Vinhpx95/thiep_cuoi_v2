/* Thiệp cưới · mẫu "giấy cắt cổ điển" (oldstyle) — hiệu ứng & chức năng.
   Thông tin thiệp lấy từ js/config.js. */
const C = window.CONFIG;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const pad = n => String(n).padStart(2, "0");
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const WD = ["Chủ nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
const filled = v => v && !String(v).includes("…");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ===== Âm lịch (thuật toán Hồ Ngọc Đức, múi giờ +7) ===== */
const INT = Math.floor, TZ = 7;
function jdFromDate(dd, mm, yy) { const a = INT((14 - mm) / 12), y = yy + 4800 - a, m = mm + 12 * a - 3; let jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - INT(y / 100) + INT(y / 400) - 32045; if (jd < 2299161) jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - 32083; return jd }
function newMoon(k) { const T = k / 1236.85, T2 = T * T, T3 = T2 * T, dr = Math.PI / 180, sin = Math.sin; let Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3; Jd1 += 0.00033 * sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
  const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3, Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3, F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
  let C1 = (0.1734 - 0.000393 * T) * sin(M * dr) + 0.0021 * sin(2 * dr * M); C1 -= 0.4068 * sin(Mpr * dr) + 0.0161 * sin(dr * 2 * Mpr); C1 -= 0.0004 * sin(dr * 3 * Mpr); C1 += 0.0104 * sin(dr * 2 * F) - 0.0051 * sin(dr * (M + Mpr)); C1 -= 0.0074 * sin(dr * (M - Mpr)) + 0.0004 * sin(dr * (2 * F + M)); C1 -= 0.0004 * sin(dr * (2 * F - M)) - 0.0006 * sin(dr * (2 * F + Mpr)); C1 += 0.0010 * sin(dr * (2 * F - Mpr)) + 0.0005 * sin(dr * (2 * Mpr + M));
  const dt = T < -11 ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3 : -0.000278 + 0.000265 * T + 0.000262 * T2; return INT(Jd1 + C1 - dt + 0.5 + TZ / 24) }
function sunLong(jdn) { const T = (jdn - 2451545.5 - TZ / 24) / 36525, T2 = T * T, dr = Math.PI / 180, M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2, L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
  let DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M); DL += (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.000290 * Math.sin(dr * 3 * M); let L = (L0 + DL) * dr; L = L - Math.PI * 2 * INT(L / (Math.PI * 2)); return INT(L / Math.PI * 6) }
function month11(yy) { const off = jdFromDate(31, 12, yy) - 2415021, k = INT(off / 29.530588853); let nm = newMoon(k); if (sunLong(nm) >= 9) nm = newMoon(k - 1); return nm }
function leapOff(a11) { const k = INT((a11 - 2415021.076998695) / 29.530588853 + 0.5); let last = 0, i = 1, arc = sunLong(newMoon(k + i)); do { last = arc; i++; arc = sunLong(newMoon(k + i)) } while (arc != last && i < 14); return i - 1 }
function solar2lunar(dd, mm, yy) { const dn = jdFromDate(dd, mm, yy), k = INT((dn - 2415021.076998695) / 29.530588853); let ms = newMoon(k + 1); if (ms > dn) ms = newMoon(k); let a11 = month11(yy), b11 = a11, ly;
  if (a11 >= ms) { ly = yy; a11 = month11(yy - 1) } else { ly = yy + 1; b11 = month11(yy + 1) } const ld = dn - ms + 1, diff = INT((ms - a11) / 29); let lm = diff + 11, leap = 0;
  if (b11 - a11 > 365) { const lo = leapOff(a11); if (diff >= lo) { lm = diff + 10; if (diff == lo) leap = 1 } } if (lm > 12) lm -= 12; if (lm >= 11 && diff < 4) ly -= 1; return [ld, lm, ly, leap] }
const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"], CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
function lunarText(dt) { const [l, m, y, lp] = solar2lunar(dt.getDate(), dt.getMonth() + 1, dt.getFullYear()); return `Nhằm ngày ${pad(l)} tháng ${pad(m)}${lp ? " nhuận" : ""} năm ${CAN[(y + 6) % 10]} ${CHI[(y + 8) % 12]}` }

/* ===== Thông tin chung ===== */
const wed = new Date(C.weddingISO);
C.dateDots = `${pad(wed.getDate())} · ${pad(wed.getMonth() + 1)} · ${wed.getFullYear()}`;
C.namesShort = `${C.groom} & ${C.bride}`;
$$("[data-k]").forEach(el => { const v = C[el.dataset.k]; if (v != null) el.textContent = v; if (el.classList.contains("addr") && !filled(v)) el.hidden = true });

/* Tên khách: thêm vào cuối link, ví dụ .../thiep_cuoi_v2/#Anh-Tuấn */
try { const h = decodeURIComponent(location.hash.slice(1)).trim(); if (h) { const g = h.replace(/-/g, " "); $$("[data-guest]").forEach(el => el.textContent = g) } } catch (e) { }

const mapUrl = k => C[k.replace("Addr", "Map")] || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(C[k]);
const zaloUrl = p => filled(p) ? "https://zalo.me/" + String(p).replace(/\D/g, "") : null;
function gcal(e, S) { const st = new Date(`${e.date}T${e.time}:00+07:00`), en = new Date(st.getTime() + 3 * 3600e3), f = x => x.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  return "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(`${e.name} · ${C.namesShort}`) + "&dates=" + f(st) + "/" + f(en) +
    "&location=" + encodeURIComponent(C[S.addrKey]) + "&details=" + encodeURIComponent("Thiệp cưới · " + C.namesShort + " · " + S.place) }

/* ===== Trang, mục lục, điều hướng ===== */
const pages = $$(".page");
$("#menuList").innerHTML = pages.map(p => `<li><button type="button" data-go="${p.id}">${esc(p.dataset.title)}</button></li>`).join("");
const menu = $("#menu"), menuBtn = $("#menuBtn");
const setMenu = on => { menu.classList.toggle("open", on); menuBtn.setAttribute("aria-expanded", on) };
menuBtn.onclick = () => setMenu(!menu.classList.contains("open"));
menu.onclick = e => { if (!e.target.closest(".menu-in")) setMenu(false) };
document.addEventListener("click", e => { const b = e.target.closest("[data-go]"); if (b) go(b.dataset.go) });

/* Các khối trong một trang hiện lần lượt khi trang được mở ra */
pages.forEach(p => { if (p.id === "bia") return; p.querySelectorAll(".rv").forEach((el, i) => el.style.setProperty("--d", (.25 + Math.min(i, 6) * .12).toFixed(2) + "s")) });

/* ===== Thiệp dạng sách: lật trang theo ngón tay như sách điện tử =====
   Kéo mép giấy tới đâu, góc giấy cuộn mở tới đó: nếp gấp chéo, mặt sau tờ giấy và bóng đổ lên trang dưới.
   Buông tay: kéo đủ xa (hoặc vuốt nhanh) thì lật hẳn, chưa đủ thì tờ giấy hạ về.
   Trang dài vẫn cuộn dọc bên trong tờ. Lật bằng kéo ngang, nút cuối trang, mục lục hoặc phím ← → */
const book = $("#card"); book.classList.add("book"); document.documentElement.classList.add("book-mode");
const mk = c => { const d = document.createElement("div"); d.className = c; d.setAttribute("aria-hidden", "true"); book.appendChild(d); return d };
const fold = mk("flip-fold"), flap = mk("flip-flap");
const NONE = "polygon(0 0,0 0,0 0)";
let cur = 0, busy = false, T = null, anim = false;
const pageIdx = id => pages.findIndex(p => p.id === id);
function setCurrent(i) {
  cur = i;
  pages.forEach((p, j) => { const on = j === i; p.classList.toggle("cur", on); p.inert = !on; p.setAttribute("aria-hidden", String(!on)) });
  $$("#menuList button").forEach(b => b.setAttribute("aria-current", String(b.dataset.go === pages[i].id)));
}

/* ---- Hình học: góc giấy C được kéo tới điểm F, nếp gấp là trung trực của CF ---- */
const poly = ps => ps.length < 3 ? NONE : "polygon(" + ps.map(q => q.x.toFixed(1) + "px " + q.y.toFixed(1) + "px").join(",") + ")";
function half(R, M, n, sign) { /* phần của hình chữ nhật R nằm về một phía nếp gấp */
  const out = [], d = q => sign * ((q.x - M.x) * n.x + (q.y - M.y) * n.y);
  R.forEach((a, k) => { const b = R[(k + 1) % R.length], da = d(a), db = d(b);
    if (da >= 0) out.push(a);
    if ((da >= 0) !== (db >= 0)) { const t = da / (da - db); out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }) } });
  return out;
}
function grad(dir, M, W, H, stops) { /* dải màu vuông góc với nếp gấp, mốc 0 nằm đúng nếp gấp */
  const ang = Math.atan2(dir.x, -dir.y), L = Math.abs(W * Math.sin(ang)) + Math.abs(H * Math.cos(ang));
  const base = (M.x - (W / 2 - dir.x * L / 2)) * dir.x + (M.y - (H / 2 - dir.y * L / 2)) * dir.y;
  return `linear-gradient(${ang.toFixed(4)}rad,${stops.map(([o, c]) => `${c} ${(base + o).toFixed(1)}px`).join(",")})`;
}
function drawFold(F) {
  const { leaf, W, H, cy } = T, C = { x: W, y: cy };
  /* góc giấy không được rời gáy sách quá chiều rộng / đường chéo của tờ */
  [[{ x: 0, y: cy }, W], [{ x: 0, y: H - cy }, Math.hypot(W, H)]].forEach(([S, R]) => {
    const dx = F.x - S.x, dy = F.y - S.y, d = Math.hypot(dx, dy); if (d > R) F = { x: S.x + dx * R / d, y: S.y + dy * R / d } });
  T.F = F;
  const dx = C.x - F.x, dy = C.y - F.y, len = Math.hypot(dx, dy);
  if (len < .5) { leaf.style.clipPath = ""; fold.style.clipPath = flap.style.clipPath = NONE; return }
  const n = { x: dx / len, y: dy / len }, M = { x: (C.x + F.x) / 2, y: (C.y + F.y) / 2 };
  const R = [{ x: 0, y: 0 }, { x: W, y: 0 }, { x: W, y: H }, { x: 0, y: H }];
  const keep = half(R, M, n, -1), cut = half(R, M, n, 1);
  const refl = q => { const k = 2 * ((q.x - M.x) * n.x + (q.y - M.y) * n.y); return { x: q.x - k * n.x, y: q.y - k * n.y } };
  leaf.style.clipPath = poly(keep);          /* phần tờ giấy còn nằm phẳng */
  fold.style.clipPath = poly(cut);           /* trang dưới lộ ra, có bóng của nếp gấp */
  flap.style.clipPath = poly(cut.map(refl)); /* mặt sau tờ giấy, gập ngược lên */
  const s = Math.min(1, len / 90), w = Math.max(1, len / 2);
  fold.style.background = grad(n, M, W, H, [[0, `rgba(50,12,18,${(.45 * s).toFixed(3)})`], [16, `rgba(50,12,18,${(.2 * s).toFixed(3)})`], [80, "rgba(50,12,18,0)"]]);
  flap.style.background = grad({ x: -n.x, y: -n.y }, M, W, H, [[0, "#cdb895"], [Math.min(12, w * .2), "#e9dcc4"], [w * .45, "#fbf6ec"], [w * .85, "#f4ebdb"], [w, "#e4d4b8"]]);
}
function begin(i, cy, show = true) {
  const fwd = i > cur, from = pages[cur], to = pages[i];
  if (show) { to.scrollTop = 0; to.classList.add("in") }
  const leaf = fwd ? from : to, under = fwd ? to : from;
  from.classList.remove("cur"); leaf.classList.add("leaf"); under.classList.add("under");
  T = { i, fwd, leaf, under, cy, W: book.clientWidth, H: book.clientHeight };
  book.classList.add("turning");
  drawFold(fwd ? { x: T.W, y: cy } : { x: -T.W, y: cy });
}
function finish(done) {
  const { leaf, under, i } = T;
  leaf.classList.remove("leaf"); under.classList.remove("under"); leaf.style.clipPath = "";
  fold.style.clipPath = flap.style.clipPath = NONE; book.classList.remove("turning");
  T = null; busy = false;
  if (done) { setCurrent(i); pages[i].focus({ preventScroll: true }) } else setCurrent(cur);
}
const easeIO = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, easeOut = t => 1 - Math.pow(1 - t, 3);
function run(path, ms, ef, cb) {
  const t0 = performance.now(); anim = true;
  const step = now => { if (!T) { anim = false; return } const k = Math.min(1, (now - t0) / ms); drawFold(path(ef(k))); if (k < 1) requestAnimationFrame(step); else { anim = false; cb() } };
  requestAnimationFrame(step);
}
/* Lật bằng nút / mục lục / phím: góc dưới cuộn lên theo đường cong rồi sang trái */
function flipTo(i) {
  if (busy || i < 0 || i >= pages.length || i === cur) return;
  if (reduceMotion) { pages[i].scrollTop = 0; pages[i].classList.add("in"); setCurrent(i); return }
  busy = true; begin(i, book.clientHeight);
  const { W, H, fwd } = T, a = fwd ? W : -W;
  run(e => ({ x: a - 2 * a * e, y: H - H * .2 * Math.sin(Math.PI * e) }), 950, easeIO, () => finish(true));
}
const go = id => { setMenu(false); flipTo(pageIdx(id)) };
pages.forEach(p => p.tabIndex = -1);
setCurrent(0); requestAnimationFrame(() => pages[0].classList.add("in"));

/* ---- Kéo bằng ngón tay (hoặc chuột) ---- */
(() => {
  let st = null, dragged = false;
  book.addEventListener("pointerdown", () => { dragged = false;
    /* tờ giấy đang dở mà không còn ngón tay nào giữ (mất sự kiện nhấc tay): hạ tờ giấy về */
    if (T && !anim && !st) { const F0 = { ...T.F }, to = T.fwd ? T.W : -T.W, cy = T.cy; run(k => ({ x: F0.x + (to - F0.x) * k, y: F0.y + (cy - F0.y) * k }), 300, easeOut, () => finish(false)) } }, true);
  book.addEventListener("pointerdown", e => {
    if (busy || !e.isPrimary || (e.pointerType === "mouse" && e.button) || e.target.closest("input,textarea,select")) return;
    st = { x0: e.clientX, y0: e.clientY, id: e.pointerId, mode: "wait", mouse: e.pointerType === "mouse", hist: [] };
  });
  book.addEventListener("selectstart", e => { if (st && st.mouse) e.preventDefault() });
  book.addEventListener("pointermove", e => {
    if (!st || e.pointerId !== st.id) return;
    const dx = e.clientX - st.x0, dy = e.clientY - st.y0;
    if (st.mode === "wait") {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { st = null; return }
      if (Math.abs(dx) < 10 || Math.abs(dx) < 1.2 * Math.abs(dy)) return;
      const i = cur + (dx < 0 ? 1 : -1);
      if (busy || i < 0 || i >= pages.length) { st = null; return }
      const r = book.getBoundingClientRect();
      busy = true; begin(i, st.y0 - r.top > r.height * .4 ? r.height : 0);
      st.mode = "drag"; dragged = true; st.x0 = e.clientX; st.y0 = e.clientY;
      try { book.setPointerCapture(e.pointerId) } catch (_) { }
    }
    if (st.mode !== "drag" || !T) return;
    const base = T.fwd ? T.W : -T.W;
    drawFold({ x: base + 2 * (e.clientX - st.x0), y: T.cy + (e.clientY - st.y0) });
    st.hist.push([e.clientX, e.timeStamp]); if (st.hist.length > 5) st.hist.shift();
  });
  const up = e => {
    if (!st || e.pointerId !== st.id) return;
    const s = st; st = null;
    if (s.mode !== "drag" || !T) return;
    const { W, cy, fwd, F, i } = T, h = s.hist;
    const v = h.length > 1 ? (h[h.length - 1][0] - h[0][0]) / Math.max(1, h[h.length - 1][1] - h[0][1]) : 0;
    const prog = fwd ? (W - F.x) / (2 * W) : (F.x + W) / (2 * W), flick = fwd ? -v : v;
    const ok = e.type !== "pointercancel" && (prog > .3 || (flick > .35 && prog > .03));
    if (ok && i > 0 && !opened) startOpen(); /* lật từ bìa: bật nhạc ngay trong lúc chạm */
    const to = (ok === fwd) ? -W : W, F0 = { ...F };
    run(k => ({ x: F0.x + (to - F0.x) * k, y: F0.y + (cy - F0.y) * k }), 240 + 460 * Math.abs(to - F0.x) / (2 * W), easeOut, () => finish(ok));
  };
  book.addEventListener("pointerup", up); book.addEventListener("pointercancel", up);
  /* bỏ qua cú bấm sinh ra ngay sau khi vừa kéo lật */
  book.addEventListener("click", e => { if (dragged) { e.stopPropagation(); e.preventDefault(); dragged = false } }, true);
  addEventListener("keydown", e => {
    if (e.target.closest && e.target.closest("input,textarea,select") || !gs.hidden || menu.classList.contains("open") || $(".guide")) return;
    if (e.key === "ArrowRight") cur === 0 ? openCard() : flipTo(cur + 1); else if (e.key === "ArrowLeft") flipTo(cur - 1) });
})();

/* Lần đầu mở thiệp: hộp hướng dẫn vuốt để lật trang (mỗi máy chỉ hiện một lần) */
function showGuide(after) {
  let seen = false; try { seen = localStorage.getItem("thiep-guide") === "1" } catch (e) { }
  if (seen) { after(); return }
  const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  const g = document.createElement("div");
  g.className = "guide"; g.setAttribute("role", "dialog"); g.setAttribute("aria-modal", "true"); g.setAttribute("aria-labelledby", "guideT");
  g.innerHTML = `<div class="guide-card">
    <div class="guide-anim" aria-hidden="true"><span class="g-page"></span><span class="g-curl"></span><span class="g-dot"></span></div>
    <h3 id="guideT">Lật thiệp như lật sách</h3>
    <p>${fine ? "Kéo mép giấy sang trái (hoặc bấm phím →) để xem trang sau, kéo sang phải để quay lại." : "Vuốt sang trái để xem trang sau,<br>vuốt sang phải để quay lại."}</p>
    <button class="btn" type="button">Đã hiểu</button></div>`;
  document.body.appendChild(g); g.querySelector("button").focus();
  const close = () => { if (!g.isConnected) return; g.remove(); try { localStorage.setItem("thiep-guide", "1") } catch (e) { }
    pages[cur].focus({ preventScroll: true }); after() };
  g.addEventListener("click", close);
  g.addEventListener("keydown", e => { if (e.key === "Escape") close() });
}
/* Sau hướng dẫn: góc tờ Lời mời tự cuộn lên một chút rồi hạ xuống, cho khách thấy tờ giấy kéo lật được */
let hinted = false;
function hintFlip() {
  if (hinted || reduceMotion) return; hinted = true;
  setTimeout(() => { if (busy || cur !== 1) return;
    busy = true; begin(2, book.clientHeight, false);
    const { W, H } = T, A = { x: W, y: H }, B = { x: W * .66, y: H * .84 };
    run(k => ({ x: A.x + (B.x - A.x) * k, y: A.y + (B.y - A.y) * k }), 650, easeOut, () =>
      setTimeout(() => T && run(k => ({ x: B.x + (A.x - B.x) * k, y: B.y + (A.y - B.y) * k }), 550, easeIO, () => finish(false)), 250)) }, 450);
}

/* Cánh hoa giấy rơi nhẹ (đỏ đô + kem) */
function petals() {
  if (reduceMotion) return;
  const n = innerWidth < 500 ? 8 : 11, cs = ["#8e2a36", "#7a1f2b", "#e9dcc4", "#d9c6a4"];
  $("#petals").innerHTML = Array.from({ length: n }, (_, i) => {
    const r = Math.random;
    return `<i style="left:${(r() * 94).toFixed(1)}%;--s:${(8 + r() * 7).toFixed(1)}px;--t:${(13 + r() * 9).toFixed(1)}s;--d:${(-r() * 18).toFixed(1)}s;--x:${((r() - .5) * 110).toFixed(0)}px;--c:${cs[i % cs.length]}"></i>`;
  }).join("");
}

/* ===== Mở thiệp ===== */
let opened = false;
function startOpen() {
  if (opened) return; opened = true;
  playMusic();
  document.body.classList.remove("locked");
  setTimeout(petals, reduceMotion ? 0 : 900);
  /* đợi tờ bìa lật xong mới hiện hướng dẫn */
  const guideWhenIdle = () => busy ? setTimeout(guideWhenIdle, 120) : showGuide(hintFlip);
  setTimeout(guideWhenIdle, reduceMotion ? 300 : 1000);
}
function openCard() {
  /* Lần đầu: bật nhạc, rắc hoa; lần sau (khách quay lại bìa rồi mở lại): chỉ lật sang trang Lời mời */
  if (opened) { if (musicWanted && bgm.paused) playMusic() } else startOpen();
  flipTo(1);
}
$("#openBtn").onclick = openCard;
/* Ở bìa: vuốt lên, lăn chuột xuống hoặc phím mũi tên xuống cũng mở thiệp */
(() => { const cv = pages[0]; let y0 = null;
  const atEnd = () => cv.scrollTop + cv.clientHeight >= cv.scrollHeight - 4;
  cv.addEventListener("touchstart", e => { y0 = atEnd() ? e.touches[0].clientY : null }, { passive: true });
  cv.addEventListener("touchend", e => { if (cur === 0 && y0 != null && y0 - e.changedTouches[0].clientY > 50) openCard(); y0 = null }, { passive: true });
  cv.addEventListener("wheel", e => { if (cur === 0 && e.deltaY > 20 && atEnd()) openCard() }, { passive: true });
  addEventListener("keydown", e => { if (cur === 0 && ["ArrowDown", "PageDown"].includes(e.key)) { e.preventDefault(); openCard() } }); })();
const reveal = el => setTimeout(() => el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" }), 50);

/* ===== Nhạc nền (chỉ phát được sau một lần chạm) ===== */
const bgm = $("#bgm"), musicBtn = $("#musicBtn"); let musicWanted = true, fadeT = null;
const setMusicUI = on => { musicBtn.classList.toggle("playing", on); musicBtn.classList.toggle("off", !on) };
setMusicUI(false);
function playMusic() { clearInterval(fadeT); bgm.volume = 0; const pr = bgm.play(); if (pr) pr.catch(() => setMusicUI(false));
  fadeT = setInterval(() => { bgm.volume = Math.min(.6, bgm.volume + .03); if (bgm.volume >= .6) clearInterval(fadeT) }, 100) }
bgm.addEventListener("play", () => setMusicUI(true)); bgm.addEventListener("pause", () => setMusicUI(false));
musicBtn.onclick = () => { if (bgm.paused) { musicWanted = true; playMusic() } else { musicWanted = false; bgm.pause() } };
document.addEventListener("visibilitychange", () => { if (document.hidden) bgm.pause(); else if (musicWanted && opened) playMusic() });

/* ===== Đếm ngược ===== */
(function tick() {
  const ms = wed - new Date();
  if (ms <= 0) { const cd = $("#cd"); cd.className = "cd done rv"; cd.textContent = "Hôm nay là ngày vui của chúng mình!"; return }
  const s = INT(ms / 1000); $("#cdD").textContent = INT(s / 86400); $("#cdH").textContent = pad(INT(s % 86400 / 3600)); $("#cdM").textContent = pad(INT(s % 3600 / 60)); $("#cdS").textContent = pad(s % 60);
  setTimeout(tick, 1000);
})();

/* ===== Nhà trai / Nhà gái ===== */
let SIDE = "trai";
/* Một khung sự kiện: tên lễ, ngày lớn + thứ/tháng/giờ, âm lịch, địa điểm, 2 nút bấm to */
const ICON_MAP = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>`;
const ICON_CAL = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>`;
function evCard(e, S) {
  const ed = new Date(e.date + "T00:00:00");
  return `<div class="ev-name">${esc(e.name)}</div>
    <div class="ev-big"><div class="ev-day">${pad(ed.getDate())}</div><div class="ev-meta"><span>${WD[ed.getDay()]}</span><span>Tháng ${pad(ed.getMonth() + 1)} · ${ed.getFullYear()}</span><b>${esc(e.time)}</b></div></div>
    <div class="ev-lunar">${lunarText(ed)}</div>
    <div class="ev-place"><b>${esc(S.place)}</b>${esc(C[S.addrKey])}</div>
    <div class="links"><a class="go" target="_blank" rel="noopener" href="${esc(mapUrl(S.addrKey))}">${ICON_MAP}Chỉ đường</a><a target="_blank" rel="noopener" href="${esc(gcal(e, S))}">${ICON_CAL}Lưu vào lịch</a></div>`;
}
function renderMain(S) { $("#mainEvent").innerHTML = evCard(S.events[S.main], S) }
/* Trang tiệc: tiệc thân mật (các sự kiện không phải lễ chính) */
function renderParty(S) { $("#partyEvent").innerHTML = evCard(S.events.find((x, i) => i !== S.main) || S.events[S.main], S) }
function renderTimeline(S) {
  const evs = [...S.events].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  let html = "", lastDate = "";
  evs.forEach(e => {
    const ed = new Date(e.date + "T00:00:00");
    if (e.date !== lastDate) { lastDate = e.date; html += `<div class="tl-day">${WD[ed.getDay()]} · ${pad(ed.getDate())}/${pad(ed.getMonth() + 1)}/${ed.getFullYear()}</div>` }
    const m = /đón khách từ\s*(\d{1,2}:\d{2})/i.exec(e.welcome || "");
    if (m) html += `<div class="tl-row"><time>${m[1]}</time><div><b>Đón khách</b><span>${esc(S.place)}</span></div></div>`;
    html += `<div class="tl-row"><time>${esc(e.time)}</time><div><b>${esc(e.name)}</b><span>${esc(m ? e.sub : (e.welcome || e.sub))}</span></div></div>`;
  });
  $("#timeline").innerHTML = `<div class="tl-day" style="margin-top:4px;text-align:center">Lịch trình ngày vui</div>` + html;
}
/* Lịch tháng cưới: khoanh ngày chính, viền nét đứt ngày tiệc khác */
function renderCalendar(S) {
  const main = S.events[S.main], md = new Date(main.date + "T00:00:00"), y = md.getFullYear(), m = md.getMonth();
  const evDays = new Set(S.events.filter(e => { const d = new Date(e.date + "T00:00:00"); return d.getFullYear() === y && d.getMonth() === m }).map(e => +e.date.slice(8)));
  const first = (new Date(y, m, 1).getDay() + 6) % 7, days = new Date(y, m + 1, 0).getDate();
  let cells = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map(w => `<span class="wd">${w}</span>`).join("") + "<span></span>".repeat(first);
  for (let d = 1; d <= days; d++) cells += `<span${d === md.getDate() ? ' class="on"' : evDays.has(d) ? ' class="ev"' : ""}>${d}</span>`;
  const others = S.events.filter(e => e !== main).map(e => `${esc(e.name)} ${+e.date.slice(8)}/${+e.date.slice(5, 7)}`).join(" · ");
  $("#calendar").innerHTML = `<div class="cal-head">Tháng ${m + 1} · ${y}</div><div class="cal-grid">${cells}</div>` +
    `<div class="cal-note">● ${esc(main.name)}${others ? " &nbsp;◌ " + others : ""}</div>`;
}
function applySide(k, animate) {
  SIDE = k; const S = C.sides[k];
  const paint = () => {
    renderMain(S); renderParty(S); renderTimeline(S); renderCalendar(S);
    $("#rEvent").innerHTML = S.events.map((e, i) => `<option${i === S.main ? " selected" : ""}>${esc(e.name)}</option>`).join("") + (S.events.length > 1 ? "<option>Cả hai</option>" : "");
    $$("[data-s=who]").forEach(el => el.textContent = S.who);
  };
  $$(".tabs button").forEach(b => b.setAttribute("aria-selected", b.dataset.side === k));
  if (animate) { $$(".swap").forEach(s => s.classList.add("out")); setTimeout(() => { paint(); $$(".swap").forEach(s => s.classList.remove("out")) }, 220) } else paint();
  try { const u = new URL(location.href); u.searchParams.set("nha", k); history.replaceState(null, "", u) } catch (e) { }
}
$$(".tabs button").forEach(b => b.onclick = () => { if (b.dataset.side !== SIDE) applySide(b.dataset.side, true) });
applySide((() => { try { return new URLSearchParams(location.search).get("nha") === "gai" ? "gai" : "trai" } catch (e) { return "trai" } })());

/* ===== Sao chép + thông báo ===== */
function toast(t, ms = 1900) { const el = $("#toast"); el.textContent = t; el.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("show"), ms) }
async function copy(t) { try { await navigator.clipboard.writeText(t); toast("Đã sao chép ♡") } catch (e) { toast("Không sao chép được — quý khách chép tay giúp nhé") } }
const setZalo = (a, phone) => { const u = zaloUrl(phone); a.hidden = !u; if (u) a.href = u };

/* ===== Lời chúc ===== */
$("#wishOpen").onclick = () => { $("#wishOpen").hidden = true; $("#wishForm").hidden = false; $("#wName").value = $("#wName").value || $("#rName").value || ""; $("#wMsg").focus() };
$("#wishForm").onsubmit = e => {
  e.preventDefault();
  const name = $("#wName").value.trim(), msg = $("#wMsg").value.trim();
  $("#wishText").textContent = msg; $("#wishFrom").textContent = "— " + name;
  $("#wishForm").hidden = true; $("#wishSent").hidden = false;
  const text = `💌 Lời chúc gửi ${C.namesShort}\n${msg}\n— ${name}`;
  $("#wishCopy").onclick = () => copy(text);
  setZalo($("#wishZalo"), C[C.sides[SIDE].phoneKey]);
  reveal($("#wishSent"));
};

/* ===== Xác nhận tham dự ===== */
const attYes = () => $("input[name=att]:checked").value === "yes";
$$("input[name=att]").forEach(r => r.onchange = () => $("#yesFields").hidden = !attYes());
$("#rsvpForm").onsubmit = e => {
  e.preventDefault();
  const S = C.sides[SIDE], yes = attYes(), note = $("#rMsg").value.trim();
  const msg = `💌 Hồi đáp thiệp cưới (${S.who}) · ${C.namesShort}\nTên: ${$("#rName").value.trim()}\nTham dự: ${yes ? "Sẽ tham dự" : "Xin phép vắng"}` +
    (yes ? `\nDự tiệc: ${$("#rEvent").value}\nSố người: ${$("#rNum").value}` : "") + (note ? `\nLời nhắn: ${note}` : "");
  $("#rsvpBox").textContent = msg; $("#rsvpForm").hidden = true; $("#rsvpSent").hidden = false;
  $("#rsvpCopy").onclick = () => copy(msg);
  setZalo($("#rsvpZalo"), C[S.phoneKey]);
  reveal($("#rsvpSent"));
};
$("#rsvpEdit").onclick = () => { $("#rsvpSent").hidden = true; $("#rsvpForm").hidden = false };
/* Tên khách trên link điền sẵn vào ô tên */
(() => { const g = $("[data-guest]").textContent; if (g && g !== "Quý khách") { $("#rName").value = g; $("#wName").value = g } })();

/* ===== Quà mừng ===== */
const gs = $("#giftSheet"); let lastFocus = null;
$$("[data-gift]").forEach(b => b.onclick = () => {
  const S = C.sides[b.dataset.gift], g = S.gift, no = C[g.no], qr = C[b.dataset.gift === "trai" ? "groomQR" : "brideQR"];
  $("#gWho").textContent = b.dataset.gift === "trai" ? "Nhà trai" : "Nhà gái";
  $("#gTitle").textContent = g.title;
  /* Ảnh QR trong config tính từ thư mục gốc của web (nơi có thư mục js/) */
  const qrUrl = qr ? new URL("../" + qr, $("script[src*='config.js']").src).href : "";
  $("#gQR").innerHTML = qr ? `<img src="${esc(qrUrl)}" alt="Mã QR chuyển khoản cho ${esc(g.who)}">` : `<div class="ph">Mã QR<br>${esc(g.who)}<br>đang cập nhật</div>`;
  $("#gBank").textContent = filled(C[g.bank]) ? C[g.bank] : "Thông tin đang cập nhật";
  $("#gName").textContent = C[g.name] || "";
  $("#gNo").textContent = filled(no) ? no : "";
  $("#gCopy").hidden = !filled(no); $("#gCopy").onclick = () => copy(no);
  lastFocus = b; gs.hidden = false; document.documentElement.style.overflow = "hidden"; gs.querySelector(".x").focus();
});
const closeGift = () => { gs.hidden = true; document.documentElement.style.overflow = ""; if (lastFocus) lastFocus.focus() };
gs.onclick = e => { if (e.target === gs || e.target.closest("[data-close]")) closeGift() };
addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  if (!gs.hidden) closeGift(); else if (menu.classList.contains("open")) setMenu(false);
});
