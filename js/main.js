/* Thiệp cưới · mẫu "chibi hoa hồng" — hiệu ứng & chức năng (không cần sửa) */
const C = window.CONFIG;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const pad = n => String(n).padStart(2, "0");
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const WD = ["Chủ nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
const filled = v => v && !String(v).includes("…");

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
C.lunarShort = (() => { const [l, m] = solar2lunar(wed.getDate(), wed.getMonth() + 1, wed.getFullYear()); return `${pad(l)}/${pad(m)} âm lịch` })();
$$("[data-k]").forEach(el => { const v = C[el.dataset.k]; if (v != null) el.textContent = v; if (el.classList.contains("addr") && !filled(v)) el.hidden = true });

/* Tên khách: thêm vào cuối link, ví dụ .../#Anh-Tuấn */
try { const h = decodeURIComponent(location.hash.slice(1)).trim(); if (h) $$("[data-guest]").forEach(el => el.textContent = h.replace(/-/g, " ")) } catch (e) { }


const mapUrl = k => C[k.replace("Addr", "Map")] || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(C[k]);
const zaloUrl = p => filled(p) ? "https://zalo.me/" + String(p).replace(/\D/g, "") : null;
function gcal(e, S) { const st = new Date(`${e.date}T${e.time}:00+07:00`), en = new Date(st.getTime() + 3 * 3600e3), f = x => x.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  return "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(`${e.name} · ${C.namesShort}`) + "&dates=" + f(st) + "/" + f(en) +
    "&location=" + encodeURIComponent(C[S.addrKey]) + "&details=" + encodeURIComponent("Thiệp cưới · " + C.namesShort + " · " + S.place) }

/* Ảnh GIF bật mặc định (thêm ?gif=0 để tắt).
   Bìa: cô dâu chú rể bước đi thật (GIF từ video), đến nơi thì đứng yên. Tham dự, Cảm ơn: GIF thay cho hiệu ứng CSS */
try {
  if (new URLSearchParams(location.search).get("gif") !== "0") {
    document.body.classList.add("use-gif");
    /* Ảnh bước đi (GIF) chồng lên ảnh đứng; gần tới nơi thì GIF mờ dần, ảnh đứng hiện dần (CSS) */
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      [[".from-left", "co-dau-di.gif", 333, 480], [".from-right", "chu-re-di.gif", 211, 480]].forEach(([sel, gif, gw, gh]) => {
        const wrap = $(sel + " .waddle"), still = wrap.querySelector(".chibi"), g = still.cloneNode();
        g.src = "assets/images/chibi/" + gif; g.width = gw; g.height = gh; g.alt = ""; g.className = "chibi gif-walk";
        still.classList.add("still"); wrap.appendChild(g);
      });
    const w = $(".wave-stage .chibi"); w.src = "assets/images/chibi/vay-tay.gif"; w.width = 358; w.height = 440;
    const b = $(".bower .chibi"); b.src = "assets/images/chibi/cui-chao.gif"; b.width = 335; b.height = 480;
    $(".bower .smile").remove();
  }
} catch (e) { }

/* ===== Trang, mục lục, điều hướng ===== */
const pages = $$(".page");
const go = id => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }) };
$("#menuList").innerHTML = pages.map(p => `<li><button type="button" data-go="${p.id}">${esc(p.dataset.title)}</button></li>`).join("");
pages.forEach((p, i) => {
  const prev = pages[i - 1], next = pages[i + 1], nav = document.createElement("div"); nav.className = "pg-nav";
  nav.innerHTML = (prev ? `<button type="button" class="prev" data-go="${prev.id}">${esc(prev.dataset.title)}</button>` : "<span></span>") +
    (next ? `<button type="button" class="next" data-go="${next.id}">${esc(next.dataset.title)}</button>` : `<button type="button" class="next" data-go="bia">Về đầu thiệp</button>`);
  p.appendChild(nav);
});
const menu = $("#menu"), menuBtn = $("#menuBtn");
const setMenu = on => { menu.classList.toggle("open", on); menuBtn.setAttribute("aria-expanded", on) };
menuBtn.onclick = () => setMenu(!menu.classList.contains("open"));
menu.onclick = e => { if (e.target === menu || e.target.closest(".menu-in") === null) setMenu(false) };
document.addEventListener("click", e => { const b = e.target.closest("[data-go]"); if (!b) return; setMenu(false); go(b.dataset.go) });

/* Mỗi trang "dựng" hình khi lướt tới */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target) } }), { threshold: .22 });
/* Các khối trong một trang hiện lần lượt */
pages.forEach(p => p.querySelectorAll(".pop-in").forEach((el, i) => el.style.setProperty("--d", (.12 + i * .14).toFixed(2) + "s")));
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Cánh hoa hồng rơi nhẹ */
function petals() {
  if (reduceMotion) return;
  const box = $("#petals"), n = innerWidth < 500 ? 9 : 13;
  box.innerHTML = Array.from({ length: n }, () => {
    const r = Math.random;
    return `<i style="left:${(r() * 96).toFixed(1)}%;--s:${(9 + r() * 8).toFixed(1)}px;--t:${(11 + r() * 9).toFixed(1)}s;--d:${(-r() * 16).toFixed(1)}s;--x:${((r() - .5) * 120).toFixed(0)}px"></i>`;
  }).join("");
}

/* ===== Mở thiệp ===== */
let opened = false;
function openCard() {
  if (opened) return; opened = true;
  playMusic();
  $("#opener").classList.add("open"); document.body.classList.add("entering");
  /* Bìa bắt đầu "dựng" khi khe cửa vừa hé, nên từng phần hiện ra theo cánh cửa */
  setTimeout(() => pages.forEach(p => io.observe(p)), reduceMotion ? 0 : 450);
  setTimeout(petals, reduceMotion ? 0 : 1400);
  setTimeout(() => { $("#opener").classList.add("gone"); document.body.classList.remove("locked") }, reduceMotion ? 0 : 1900);
  setTimeout(() => { $("#opener").remove(); document.body.classList.remove("entering") }, reduceMotion ? 50 : 2700);
}
$("#opener").onclick = openCard;
$("#opener").onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openCard() } };
$("#opener").focus();

/* ===== Nhạc nền (chỉ phát được sau một lần chạm) ===== */
const bgm = $("#bgm"), musicBtn = $("#musicBtn"); let musicWanted = true, fadeT = null;
const setMusicUI = on => { musicBtn.classList.toggle("playing", on); musicBtn.classList.toggle("off", !on) };
function playMusic() { clearInterval(fadeT); bgm.volume = 0; const pr = bgm.play(); if (pr) pr.catch(() => setMusicUI(false));
  fadeT = setInterval(() => { bgm.volume = Math.min(.6, bgm.volume + .03); if (bgm.volume >= .6) clearInterval(fadeT) }, 100) }
bgm.addEventListener("play", () => setMusicUI(true)); bgm.addEventListener("pause", () => setMusicUI(false));
musicBtn.onclick = () => { if (bgm.paused) { musicWanted = true; playMusic() } else { musicWanted = false; bgm.pause() } };
document.addEventListener("visibilitychange", () => { if (document.hidden) bgm.pause(); else if (musicWanted && opened) playMusic() });

/* ===== Đếm ngược ===== */
(function tick() {
  const ms = wed - new Date();
  if (ms <= 0) { const cd = $("#cd"); cd.className = "cd done pop-in"; cd.textContent = "Hôm nay là ngày vui của chúng mình!"; return }
  const s = INT(ms / 1000); $("#cdD").textContent = INT(s / 86400); $("#cdH").textContent = pad(INT(s % 86400 / 3600)); $("#cdM").textContent = pad(INT(s % 3600 / 60)); $("#cdS").textContent = pad(s % 60);
  setTimeout(tick, 1000);
})();

/* ===== Ảnh ===== */
const photo = (src, i) => src ? `<div class="ph" style="background-image:url('${esc(src)}')"></div>`
  : `<div class="ph"><div><div class="mk">囍</div><div class="hint">${i == null ? "Ảnh cưới" : "Ảnh " + pad(i + 1)}</div></div></div>`;
/* Chưa có ảnh cưới thì dùng ảnh chibi của hai bạn */
$("#savePhoto").innerHTML = C.savePhoto ? photo(C.savePhoto)
  : `<div class="ph chibi-ph"><img src="assets/images/chibi/couple-stand.webp" alt="Chibi cô dâu chú rể" width="768" height="1100" loading="lazy"></div>`;
const ALB = (C.album && C.album.length) ? C.album : Array(6).fill("");
let cur = 0;
function showAlbum(i) { cur = (i + ALB.length) % ALB.length; $("#albumMain").innerHTML = photo(ALB[cur], cur);
  $$("#thumbs button").forEach((b, j) => b.setAttribute("aria-current", j === cur)) }
$("#thumbs").innerHTML = ALB.map((s, i) => `<button type="button" aria-label="Ảnh ${i + 1}">${photo(s, i)}</button>`).join("");
$("#thumbs").style.gridTemplateColumns = `repeat(${Math.min(ALB.length, 6)},1fr)`;
$$("#thumbs button").forEach((b, i) => b.onclick = () => showAlbum(i));
showAlbum(0);
const lb = $("#lb");
function lbShow(i) { cur = (i + ALB.length) % ALB.length; $("#lbPhoto").innerHTML = photo(ALB[cur], cur); $("#lbCount").textContent = `${pad(cur + 1)} / ${pad(ALB.length)}` }
const lbOpen = () => { lbShow(cur); lb.hidden = false; document.documentElement.style.overflow = "hidden" };
const lbClose = () => { lb.hidden = true; document.documentElement.style.overflow = ""; showAlbum(cur) };
$("#albumMain").onclick = lbOpen; $("#albumMain").onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); lbOpen() } };
$("#lb .prev").onclick = () => lbShow(cur - 1); $("#lb .next").onclick = () => lbShow(cur + 1);
lb.onclick = e => { if (e.target === lb || e.target.closest("[data-close]")) lbClose() };
(() => { let x0 = null; lb.addEventListener("touchstart", e => x0 = e.touches[0].clientX, { passive: true });
  lb.addEventListener("touchend", e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) lbShow(cur + (dx < 0 ? 1 : -1)); x0 = null }) })();


/* ===== Nhà trai / Nhà gái ===== */
let SIDE = "trai";
function renderMain(S) {
  const e = S.events[S.main], ed = new Date(e.date + "T00:00:00");
  $("#mainEvent").innerHTML = `<div class="ev-name">${esc(e.name)}</div>
    <div class="ev-big"><div class="ev-day">${pad(ed.getDate())}</div><div class="ev-meta"><span>${WD[ed.getDay()]}</span><span>Tháng ${pad(ed.getMonth() + 1)} · ${ed.getFullYear()}</span><b>${esc(e.time)}</b></div></div>
    <div class="ev-lunar">${lunarText(ed)}</div>
    <div class="ev-place"><b>${esc(S.place)}</b>${esc(C[S.addrKey])}</div>
    <div class="links"><a target="_blank" rel="noopener" href="${esc(mapUrl(S.addrKey))}">Xem đường đi →</a><a target="_blank" rel="noopener" href="${esc(gcal(e, S))}">Lưu vào lịch</a></div>`;
}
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
  $("#timeline").innerHTML = html;
}
/* Lịch tháng cưới: khoanh ngày chính, viền nét đứt các ngày tiệc khác */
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
    renderMain(S); renderTimeline(S); renderCalendar(S);
    $("#rEvent").innerHTML = S.events.map((e, i) => `<option${i === S.main ? " selected" : ""}>${esc(e.name)}</option>`).join("") + (S.events.length > 1 ? "<option>Cả hai</option>" : "");
    $$("[data-s=who]").forEach(el => el.textContent = S.who);
  };
  $$(".tabs button").forEach(b => b.setAttribute("aria-selected", b.dataset.side === k));
  if (animate) { $$(".swap").forEach(s => s.classList.add("out")); setTimeout(() => { paint(); $$(".swap").forEach(s => s.classList.remove("out")) }, 220) } else paint();
  try { const u = new URL(location.href); u.searchParams.set("nha", k); history.replaceState(null, "", u) } catch (e) { }
}
$$(".tabs button").forEach(b => b.onclick = () => { if (b.dataset.side !== SIDE) applySide(b.dataset.side, true) });
applySide((() => { try { const q = new URLSearchParams(location.search).get("nha"); return q === "gai" ? "gai" : "trai" } catch (e) { return "trai" } })());

/* ===== Sao chép + thông báo ===== */
function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("show"), 1900) }
async function copy(t) { try { await navigator.clipboard.writeText(t); toast("Đã sao chép ♡") } catch (e) { toast("Không sao chép được — quý khách chép tay giúp nhé") } }
const setZalo = (a, phone) => { const u = zaloUrl(phone); a.hidden = !u; if (u) a.href = u };

/* ===== Lời chúc ===== */
$("#wishOpen").onclick = () => { $("#wishOpen").hidden = true; $("#wishForm").hidden = false; $("#wName").value = $("#wName").value || ($("#rName").value || ""); $("#wMsg").focus() };
$("#wishForm").onsubmit = e => {
  e.preventDefault();
  const name = $("#wName").value.trim(), msg = $("#wMsg").value.trim();
  $("#wishText").textContent = "“ " + msg; $("#wishFrom").textContent = "— " + name;
  $("#wishForm").hidden = true; $("#wishSent").hidden = false;
  const text = `💌 Lời chúc gửi ${C.namesShort}\n${msg}\n— ${name}`;
  $("#wishCopy").onclick = () => copy(text);
  setZalo($("#wishZalo"), C[C.sides[SIDE].phoneKey]);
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
};
$("#rsvpEdit").onclick = () => { $("#rsvpSent").hidden = true; $("#rsvpForm").hidden = false };

/* ===== Quà mừng ===== */
const gs = $("#giftSheet"); let lastFocus = null;
$$("[data-gift]").forEach(b => b.onclick = () => {
  const S = C.sides[b.dataset.gift], g = S.gift, no = C[g.no], qr = C[b.dataset.gift === "trai" ? "groomQR" : "brideQR"];
  $("#gWho").textContent = b.dataset.gift === "trai" ? "Nhà trai" : "Nhà gái";
  $("#gTitle").textContent = g.title;
  $("#gQR").innerHTML = qr ? `<img src="${esc(qr)}" alt="Mã QR chuyển khoản cho ${esc(g.who)}">` : `<div class="ph">Mã QR<br>${esc(g.who)}</div>`;
  $("#gBank").textContent = filled(C[g.bank]) ? C[g.bank] : "Thông tin đang cập nhật";
  $("#gName").textContent = C[g.name] || "";
  $("#gNo").textContent = filled(no) ? no : "";
  $("#gCopy").hidden = !filled(no); $("#gCopy").onclick = () => copy(no);
  lastFocus = b; gs.hidden = false; gs.querySelector(".x").focus();
});
const closeGift = () => { gs.hidden = true; if (lastFocus) lastFocus.focus() };
gs.onclick = e => { if (e.target === gs || e.target.closest("[data-close]")) closeGift() };
addEventListener("keydown", e => {
  if (e.key !== "Escape" && !(e.key.startsWith("Arrow") && !lb.hidden)) return;
  if (!lb.hidden) { if (e.key === "Escape") lbClose(); if (e.key === "ArrowLeft") lbShow(cur - 1); if (e.key === "ArrowRight") lbShow(cur + 1); return }
  if (!gs.hidden) closeGift(); else if (menu.classList.contains("open")) setMenu(false);
});
