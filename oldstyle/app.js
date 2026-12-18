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
pages.forEach((p, i) => {
  if (i === 0) return;
  const prev = pages[i - 1], next = pages[i + 1], nav = document.createElement("div"); nav.className = "pg-nav";
  const t = x => `<span class="t">${esc(x)}</span>`;
  nav.innerHTML = `<button type="button" class="prev" data-go="${prev.id}">${t(prev.dataset.title)}</button>` +
    `<span class="pg-no">${i}<small>/${pages.length - 1}</small></span>` +
    (next ? `<button type="button" class="next" data-go="${next.id}">${t(next.dataset.title)}</button>` : `<button type="button" class="next home" data-go="bia">${t("Bìa thiệp")}</button>`);
  p.appendChild(nav);
});
const menu = $("#menu"), menuBtn = $("#menuBtn");
const setMenu = on => { menu.classList.toggle("open", on); menuBtn.setAttribute("aria-expanded", on) };
menuBtn.onclick = () => setMenu(!menu.classList.contains("open"));
menu.onclick = e => { if (!e.target.closest(".menu-in")) setMenu(false) };
document.addEventListener("click", e => { const b = e.target.closest("[data-go]"); if (b) go(b.dataset.go) });

/* Các khối trong một trang hiện lần lượt khi trang được mở ra */
pages.forEach(p => { if (p.id === "bia") return; p.querySelectorAll(".rv").forEach((el, i) => el.style.setProperty("--d", (.25 + Math.min(i, 6) * .12).toFixed(2) + "s")) });

/* ===== Thiệp dạng sách: mỗi trang là một tờ giấy, lật sang trái để xem trang sau =====
   Trang dài vẫn cuộn dọc bên trong tờ; lật bằng vuốt ngang, nút cuối trang, mục lục hoặc phím ← → */
const book = $("#card"); book.classList.add("book"); document.documentElement.classList.add("book-mode");
const shade = document.createElement("div"), gloss = document.createElement("div");
shade.className = "flip-shade"; gloss.className = "flip-gloss"; shade.ariaHidden = gloss.ariaHidden = "true";
book.append(shade, gloss);
let cur = 0, busy = false;
const pageIdx = id => pages.findIndex(p => p.id === id);
function setCurrent(i) {
  cur = i;
  pages.forEach((p, j) => { const on = j === i; p.classList.toggle("cur", on); p.inert = !on; p.setAttribute("aria-hidden", String(!on)) });
  $$("#menuList button").forEach(b => b.setAttribute("aria-current", String(b.dataset.go === pages[i].id)));
}
function flipTo(i) {
  if (busy || i < 0 || i >= pages.length || i === cur) return;
  const from = pages[cur], to = pages[i], fwd = i > cur;
  to.scrollTop = 0; to.classList.add("in");
  if (reduceMotion) { setCurrent(i); return }
  busy = true;
  /* Lật tới: tờ hiện tại nhấc lên rồi lật sang trái, lộ trang sau bên dưới.
     Lật lui: tờ trước lật từ bên trái về, phủ lên trang hiện tại. */
  const leaf = fwd ? from : to, under = fwd ? to : from, dir = fwd ? "out" : "back";
  leaf.classList.remove("cur"); under.classList.remove("cur");
  under.classList.add("under"); leaf.classList.add("turn-" + dir);
  shade.className = gloss.className = ""; void shade.offsetWidth;
  shade.className = "flip-shade " + dir; gloss.className = "flip-gloss " + dir;
  let ended = false;
  const done = () => { if (ended) return; ended = true;
    leaf.classList.remove("turn-out", "turn-back"); under.classList.remove("under");
    shade.className = "flip-shade"; gloss.className = "flip-gloss";
    setCurrent(i); busy = false; pages[i].focus({ preventScroll: true }) };
  leaf.addEventListener("animationend", done, { once: true });
  setTimeout(done, 1100);
}
const go = id => { setMenu(false); flipTo(pageIdx(id)) };
pages.forEach(p => p.tabIndex = -1);
setCurrent(0); requestAnimationFrame(() => pages[0].classList.add("in"));

/* Vuốt ngang để lật (bỏ qua khi đang gõ chữ trong ô nhập) */
(() => { let x0 = null, y0 = 0;
  book.addEventListener("touchstart", e => { if (e.touches.length > 1 || e.target.closest("input,textarea,select")) { x0 = null; return } x0 = e.touches[0].clientX; y0 = e.touches[0].clientY }, { passive: true });
  book.addEventListener("touchend", e => { if (x0 == null) return; const t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; x0 = null;
    if (Math.abs(dx) < 55 || Math.abs(dx) < 1.5 * Math.abs(dy)) return;
    if (dx < 0) cur === 0 ? openCard() : flipTo(cur + 1); else flipTo(cur - 1) }, { passive: true });
  addEventListener("keydown", e => {
    if (e.target.closest && e.target.closest("input,textarea,select") || !gs.hidden || menu.classList.contains("open")) return;
    if (e.key === "ArrowRight") cur === 0 ? openCard() : flipTo(cur + 1); else if (e.key === "ArrowLeft") flipTo(cur - 1) }); })();

/* Lần đầu mở thiệp: tờ Lời mời hé góc một chút để khách biết là lật được */
let hinted = false;
function hintFlip() {
  if (hinted || reduceMotion) return; hinted = true;
  setTimeout(() => { if (busy || cur !== 1) return;
    const p = pages[1], nx = pages[2]; nx.classList.add("under"); p.classList.add("nudge");
    p.addEventListener("animationend", () => { p.classList.remove("nudge"); nx.classList.remove("under") }, { once: true });
    toast("Vuốt sang trái để lật trang", 2600) }, 2600);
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
function openCard() {
  /* Đã mở rồi (khách bấm "Về đầu thiệp" rồi bấm lại): chỉ chuyển sang trang Lời mời */
  if (opened) { if (musicWanted && bgm.paused) playMusic(); flipTo(1); return }
  opened = true;
  playMusic();
  document.body.classList.remove("locked");
  setTimeout(() => flipTo(1), 60);
  setTimeout(petals, reduceMotion ? 0 : 900);
  hintFlip();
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
