/*
 * Nhận lời chúc và xác nhận tham dự từ thiệp cưới, ghi vào Google Sheet "Thông tin cưới".
 *
 * Cài một lần:
 *  1. Mở file Google Sheet → Tiện ích mở rộng → Apps Script.
 *  2. Xoá hết code mẫu, dán toàn bộ file này vào, bấm Lưu.
 *  3. Bấm Triển khai → Triển khai mới → chọn loại "Ứng dụng web":
 *       Thực thi với tư cách: Tôi
 *       Người có quyền truy cập: Bất kỳ ai
 *     Bấm Triển khai, cho phép quyền truy cập khi Google hỏi.
 *  4. Sao chép "URL ứng dụng web" (dạng https://script.google.com/macros/s/.../exec)
 *     và dán vào ô sheetUrl trong js/config.js.
 *
 * Sửa code sau này: Triển khai → Quản lý các bản triển khai → sửa bản đang chạy → Phiên bản: "Phiên bản mới".
 * Làm vậy thì URL giữ nguyên.
 */
const TABS = { rsvp: "Xác nhận tham dự", wish: "Lời chúc" };

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const tab = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TABS[d.type]);
    if (!tab) return out({ ok: false, error: "type" });
    const row = d.type === "rsvp"
      ? [new Date(), txt(d.name), txt(d.side), txt(d.attend), txt(d.event), txt(d.people), txt(d.note), txt(d.guest)]
      : [new Date(), txt(d.name), txt(d.side), txt(d.message), txt(d.guest)];
    tab.appendRow(row);
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false });
  } finally {
    lock.releaseLock();
  }
}

/* Giới hạn độ dài và không để chữ khách gõ bị hiểu thành công thức */
function txt(v) {
  v = String(v == null ? "" : v).trim().slice(0, 1500);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
