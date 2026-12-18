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
function lunarText(dt) { const [l, m, y, lp] = solar2lunar(dt.getDate(), dt.getMonth() + 1, dt.getFullYear()); return `Âm lịch: ${pad(l)} tháng ${pad(m)}${lp ? " nhuận" : ""} năm ${CAN[(y + 6) % 10]} ${CHI[(y + 8) % 12]}` }

/* ===== Thông tin chung ===== */
const wed = new Date(C.weddingISO);
C.dateDots = `${pad(wed.getDate())} · ${pad(wed.getMonth() + 1)} · ${wed.getFullYear()}`;
C.namesShort = `${C.groom} & ${C.bride}`;
$$("[data-k]").forEach(el => { const v = C[el.dataset.k]; if (v != null) el.textContent = v; if (el.classList.contains("addr") && !filled(v)) el.hidden = true });

/* Tên khách: thêm vào cuối link, ví dụ .../thiep_cuoi_v2/#Anh-Tuấn */
try { const h = decodeURIComponent(location.hash.slice(1)).trim(); if (h) { const g = h.replace(/-/g, " "); $$("[data-guest]").forEach(el => el.textContent = g) } } catch (e) { }

const mapUrl = k => C[k.replace("Addr", "Map")] || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(C[k]);
const zaloUrl = p => filled(p) ? "https://zalo.me/" + String(p).replace(/\D/g, "") : null;
function gcal(e, S) { const f = x => x.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  let dates;
  if (e.time) { const st = new Date(`${e.date}T${e.time}:00+07:00`); dates = f(st) + "/" + f(new Date(st.getTime() + 3 * 3600e3)) }
  else { const d = new Date(e.date + "T00:00:00Z"), n = new Date(d.getTime() + 864e5), g = x => x.toISOString().slice(0, 10).replace(/-/g, ""); dates = g(d) + "/" + g(n) } /* cả ngày */
  return "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(`${e.name} · ${C.namesShort}`) + "&dates=" + dates +
    "&location=" + encodeURIComponent(C[S.addrKey]) + "&details=" + encodeURIComponent("Thiệp cưới · " + C.namesShort + " · " + S.place) }

/* ===== Trang, mục lục, điều hướng =====
   Bìa là một màn riêng; bấm "Mở thiệp" thì bìa mờ đi và hiện cả thiệp thành một trang cuộn dài */
const pages = $$(".page"), cover = pages[0], book = $("#card");
$("#menuList").innerHTML = pages.map(p => `<li><button type="button" data-go="${p.id}">${esc(p.dataset.title)}</button></li>`).join("");

/* Dải trang trí ngăn cách các khối: dây kéo dài tới hai mép trang, giữa treo đèn lồng chữ Hỷ */
const LANTERN = `<svg class="cord" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><g fill="none">
  <path d="M0 14Q200 58 400 14" vector-effect="non-scaling-stroke" stroke="#4a0f17" stroke-opacity=".12" stroke-width="7" transform="translate(0 2.5)"/>
  <path d="M0 14Q200 58 400 14" vector-effect="non-scaling-stroke" stroke="#9a2633" stroke-width="5"/>
  <path d="M0 14Q200 58 400 14" vector-effect="non-scaling-stroke" stroke="#c2414c" stroke-width="2.2" transform="translate(0 -.8)"/>
  <path d="M0 14Q200 58 400 14" vector-effect="non-scaling-stroke" stroke="#f4c3c5" stroke-opacity=".55" stroke-width=".7" transform="translate(0 -1.3)"/></g></svg>
<svg class="lt" viewBox="0 0 58 112" aria-hidden="true">
  <defs><radialGradient id="ltg" cx="42%" cy="40%" r="62%"><stop offset="0" stop-color="#d4434c"/><stop offset=".65" stop-color="#a5262f"/><stop offset="1" stop-color="#7a1a24"/></radialGradient></defs>
  <path d="M29 2V15" stroke="#8e2a36" stroke-width="1.6"/><circle cx="29" cy="2.5" r="2.6" fill="#c9a15b"/>
  <rect x="18" y="14" width="22" height="7" rx="1.6" fill="#c9a15b"/>
  <ellipse cx="29" cy="45.5" rx="26" ry="25" fill="url(#ltg)"/>
  <g fill="none" stroke="#e9c98f" stroke-opacity=".45" stroke-width=".9"><ellipse cx="29" cy="45.5" rx="17" ry="25"/><ellipse cx="29" cy="45.5" rx="7.5" ry="25"/></g>
  <text x="29" y="54" text-anchor="middle" class="lt-hy">囍</text>
  <rect x="18" y="68" width="22" height="6.5" rx="1.6" fill="#c9a15b"/>
  <path d="M29 74.5V81" stroke="#8e2a36" stroke-width="1.6"/><circle cx="29" cy="82" r="2.6" fill="#c9a15b"/>
  <path d="M25.5 84h7l3.5 24h-14z" fill="#8e2a36"/><path d="M27 86l-1.6 21M29 86v21.5M31 86l1.6 21" stroke="#c2525b" stroke-width=".8"/></svg>
<svg class="bow" viewBox="0 0 80 50" aria-hidden="true">
  <defs><linearGradient id="bwg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8434e"/><stop offset=".6" stop-color="#a8283a"/><stop offset="1" stop-color="#86202c"/></linearGradient></defs>
  <path d="M38.5 18.5L30 36l3.6-1 1.8 3.4L41 20z" fill="#9a2633"/><path d="M41.5 18.5L50 36l-3.6-1-1.8 3.4L39 20z" fill="#86202c"/>
  <path d="M40 16C33 8 16 6 15 13.5c-.8 6.5 15 6 25 2.5z" fill="url(#bwg)"/><path d="M40 16C47 8 64 6 65 13.5c.8 6.5-15 6-25 2.5z" fill="url(#bwg)"/>
  <path d="M38 15C31 10 21 9.5 18.5 13M42 15c7-5 17-5.5 19.5-2" fill="none" stroke="#6a141e" stroke-opacity=".35" stroke-width=".8"/>
  <path d="M17.5 11.5c3-3.5 11-3.5 16-.5M62.5 11.5c-3-3.5-11-3.5-16-.5" fill="none" stroke="#f4c3c5" stroke-opacity=".5" stroke-width=".7"/>
  <rect x="37" y="12.5" width="6" height="7.5" rx="2.2" fill="#9a2633"/><rect x="38" y="13.5" width="4" height="2" rx="1" fill="#c8434e"/></svg>`;
pages.forEach((p, i) => { if (i < 2) return; const d = document.createElement("div"); d.className = "lantern-sep rv"; d.innerHTML = LANTERN; p.prepend(d) });

const menu = $("#menu"), menuBtn = $("#menuBtn");
const setMenu = on => { menu.classList.toggle("open", on); menuBtn.setAttribute("aria-expanded", on) };
menuBtn.onclick = () => setMenu(!menu.classList.contains("open"));
menu.onclick = e => { if (!e.target.closest(".menu-in")) setMenu(false) };
document.addEventListener("click", e => { const b = e.target.closest("[data-go]"); if (b) go(b.dataset.go) });

/* Hiện dần từng khối khi lướt tới (các khối vào cùng lúc thì hiện so le) */
requestAnimationFrame(() => cover.classList.add("in"));
const io = new IntersectionObserver(es => { let k = 0;
  es.forEach(e => { if (!e.isIntersecting) return; e.target.style.setProperty("--d", (Math.min(k++, 5) * .12).toFixed(2) + "s"); e.target.classList.add("in"); io.unobserve(e.target) }) },
  { threshold: .12, rootMargin: "0px 0px -5% 0px" });
pages.forEach(p => { if (p !== cover) p.querySelectorAll(".rv").forEach(el => io.observe(el)) });
/* Mục lục đánh dấu khối đang xem */
const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$("#menuList button").forEach(b => b.setAttribute("aria-current", String(b.dataset.go === e.target.id))) }), { rootMargin: "-45% 0px -50% 0px" });
pages.forEach(p => spy.observe(p));

/* ===== Mở thiệp / về bìa: mờ dần rồi hiện dần ===== */
let opened = false, showing = false;   /* opened: đã mở lần đầu (bật nhạc); showing: đang xem nội dung */
const FADE = reduceMotion ? 0 : 260;
function swap(open, after) {
  if (open === showing) { if (after) after(); return }
  showing = open;
  book.classList.add("fading");
  setTimeout(() => {
    document.documentElement.classList.toggle("is-open", open);
    document.body.classList.toggle("locked", !open);
    scrollTo({ top: 0, behavior: "instant" });
    if (after) after();
    book.offsetWidth; book.classList.remove("fading");   /* ép trình duyệt vẽ trạng thái mờ trước rồi mới hiện dần */
  }, FADE);
}
function openCard(after) {
  /* Lần đầu: bật nhạc; lần sau (khách quay lại bìa rồi mở lại): chỉ hiện lại nội dung */
  if (!opened) { opened = true; playMusic() } else if (musicWanted && bgm.paused) playMusic();
  swap(true, after);
}
function go(id) {
  setMenu(false);
  if (id === "bia") return swap(false);
  const el = document.getElementById(id); if (!el) return;
  if (!showing) openCard(() => el.scrollIntoView({ behavior: "instant", block: "start" }));
  else el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
}
$("#openBtn").onclick = () => openCard();
/* Ở bìa: vuốt lên, lăn chuột xuống hoặc phím mũi tên xuống cũng mở thiệp */
(() => { let y0 = null;
  cover.addEventListener("touchstart", e => { y0 = e.touches[0].clientY }, { passive: true });
  cover.addEventListener("touchend", e => { if (!showing && y0 != null && y0 - e.changedTouches[0].clientY > 50) openCard(); y0 = null }, { passive: true });
  cover.addEventListener("wheel", e => { if (!showing && e.deltaY > 20) openCard() }, { passive: true });
  addEventListener("keydown", e => { if (!showing && ["ArrowDown", "PageDown"].includes(e.key) && !menu.classList.contains("open")) { e.preventDefault(); openCard() } }); })();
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
  return `<div class="ev-name">${esc(e.name)}</div>${e.note ? `<div class="ev-note">${esc(e.note)}</div>` : ""}
    <div class="ev-big"><div class="ev-day">${pad(ed.getDate())}</div><div class="ev-meta"><span>${WD[ed.getDay()]}</span><span>Tháng ${pad(ed.getMonth() + 1)} · ${ed.getFullYear()}</span>${e.time ? `<b>${esc(e.time)}</b>` : `<b class="txt">${esc(e.timeText || "")}</b>`}</div></div>
    <div class="ev-lunar">${lunarText(ed)}</div>
    <div class="ev-place"><b>${esc(S.place)}</b>${esc(C[S.addrKey])}</div>
    <div class="links"><a class="go" target="_blank" rel="noopener" href="${esc(mapUrl(S.addrKey))}">${ICON_MAP}Chỉ đường</a><a target="_blank" rel="noopener" href="${esc(gcal(e, S))}">${ICON_CAL}Lưu vào lịch</a></div>`;
}
function renderMain(S) { $("#mainEvent").innerHTML = evCard(S.events[S.main], S) }
/* Trang lịch trình: sự kiện còn lại (không phải sự kiện chính) */
function renderParty(S) { $("#partyEvent").innerHTML = evCard(S.events.find((x, i) => i !== S.main) || S.events[S.main], S) }
function renderTimeline(S) {
  const evs = [...S.events].sort((a, b) => (a.date + (a.time || "00:00")).localeCompare(b.date + (b.time || "00:00")));
  let html = "", lastDate = "";
  evs.forEach(e => {
    const ed = new Date(e.date + "T00:00:00");
    if (e.date !== lastDate) { lastDate = e.date; html += `<div class="tl-day">${WD[ed.getDay()]} · ${pad(ed.getDate())}/${pad(ed.getMonth() + 1)}/${ed.getFullYear()}</div>` }
    const m = /đón khách từ\s*(\d{1,2}:\d{2})/i.exec(e.welcome || "");
    if (m) html += `<div class="tl-row"><time>${m[1]}</time><div><b>Đón khách</b><span>${esc(S.place)}</span></div></div>`;
    html += `<div class="tl-row"><time${e.time ? "" : ' class="txt"'}>${esc(e.time || e.timeShort || "")}</time><div><b>${esc(e.name)}</b><span>${esc([e.timeText, e.note].filter(Boolean).join(" · ") || (m ? e.sub : (e.welcome || e.sub)) || "")}</span></div></div>`;
  });
  $("#timeline").innerHTML = html;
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
    const rv = S.events.filter(e => e.rsvp !== false);
    $("#rEvent").innerHTML = rv.map(e => `<option${e === S.events[S.main] ? " selected" : ""}>${esc(e.name)}</option>`).join("") + (rv.length > 1 ? "<option>Cả hai</option>" : "");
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
/* Nút nhắn Zalo cô dâu / chú rể ở phần Xác nhận tham dự */
$$("[data-zalo]").forEach(a => setZalo(a, C[a.dataset.zalo]));
$("#zaloBox").hidden = !$$("[data-zalo]").some(a => !a.hidden);

/* ===== Gửi về Google Sheet (nếu đã cài sheetUrl trong config) ===== */
const guestOnLink = () => { const g = $("[data-guest]").textContent.trim(); return g === "Quý khách" ? "" : g };
async function toSheet(data) {
  const url = (C.sheetUrl || "").trim();
  if (!url) return false;
  try {
    /* Apps Script không trả CORS: gửi kiểu no-cors, chỉ lỗi mạng mới coi là thất bại */
    await fetch(url, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ ...data, guest: guestOnLink() }) });
    return true;
  } catch (_) { return false }
}
async function busy(btn, job) { const t = btn.textContent; btn.disabled = true; btn.textContent = "Đang gửi…"; try { return await job() } finally { btn.disabled = false; btn.textContent = t } }
/* Gửi được thì chỉ hiện lời cảm ơn; không thì để khách sao chép gửi Zalo như cũ */
function markSaved(box, ok, html) {
  let p = box.querySelector(".saved-msg");
  if (!p) { p = document.createElement("p"); p.className = "saved-msg"; box.prepend(p) }
  p.innerHTML = html; box.classList.toggle("saved", ok);
}

/* ===== Lời chúc ===== */
$("#wishOpen").onclick = () => { $("#wishOpen").hidden = true; $("#wishForm").hidden = false; $("#wName").value = $("#wName").value || $("#rName").value || ""; $("#wMsg").focus() };
$("#wishForm").onsubmit = async e => {
  e.preventDefault();
  const name = $("#wName").value.trim(), msg = $("#wMsg").value.trim();
  const ok = await busy(e.submitter || $("#wishForm button"), () => toSheet({ type: "wish", name, side: C.sides[SIDE].who, message: msg }));
  markSaved($("#wishSent"), ok, "<b>Cảm ơn quý khách!</b> Lời chúc đã được gửi tới cô dâu chú rể.");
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
$("#rsvpForm").onsubmit = async e => {
  e.preventDefault();
  const S = C.sides[SIDE], yes = attYes(), note = $("#rMsg").value.trim();
  const ok = await busy(e.submitter || $("#rsvpForm .btn"), () => toSheet({ type: "rsvp", name: $("#rName").value.trim(), side: S.who,
    attend: yes ? "Sẽ tham dự" : "Xin phép vắng", event: yes ? $("#rEvent").value : "", people: yes ? $("#rNum").value : "", note }));
  markSaved($("#rsvpSent"), ok, `<b>Xin cảm ơn quý khách!</b> Hồi đáp đã được gửi tới gia đình ${esc(S.who)}.` + (yes ? " Hẹn gặp quý khách trong ngày vui!" : ""));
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
