/* ============================================================
   THÔNG TIN THIỆP — chỉ cần sửa ở đây
   (Các mục ghi "…" là thông tin mẫu, cần thay trước khi gửi)
   ============================================================ */
window.CONFIG = {
  bride: "Thanh Hằng", brideFull: "Tạ Thị Thanh Hằng",
  groom: "Xuân Vinh",  groomFull: "Phạm Xuân Vinh",
  weddingISO: "2027-02-28T15:30:00+07:00",   // ngày giờ Tiệc đãi khách (bìa, đếm ngược, lịch tháng)
  weekday: "Chủ nhật", city: "Hà Nội", rsvpBy: "21.02.2027",

  brideFather: "Tạ Minh Tiến", brideMother: "Phí Thị Tuyến", brideAddr: "Ngọc Bài, Xã Kiều Phú, Tp. Hà Nội",
  groomFather: "Phạm Văn Quyết", groomMother: "Đỗ Thị Châm", groomAddr: "Tân Thịnh, TT. Kép, Tp. Bắc Ninh", groomMap: "https://goo.gl/maps/1FDgqYHNHwwGNDHS8",

  groomPlace: "Tư gia nhà trai", bridePlace: "Tư gia nhà gái",

  /* Thông tin riêng từng bên (tab Nhà trai / Nhà gái) */
  sides: {
    trai: {
      who: "nhà trai", place: "Tư gia nhà trai", addrKey: "groomAddr",
      contactLabel: "Zalo chú rể", phoneKey: "groomPhone",
      gift: { title: "Mừng cưới chú rể", who: "chú rể", bank: "groomBank", name: "groomAccName", no: "groomAccNo" },
      main: 0,   // sự kiện chính: trang "Thời gian & địa điểm", đếm ngược, lịch tháng
      /* time: giờ cụ thể "HH:MM"; không có giờ cụ thể thì để trống time, ghi timeText (hiện trên thiệp) và timeShort (cột giờ ở lịch trình)
         rsvp: false = không đưa vào ô "Dự tiệc" khi xác nhận tham dự */
      events: [
        { name: "Tiệc đãi khách", date: "2027-02-28", time: "15:30", welcome: "Mừng cưới cùng họ hàng, làng xóm và bạn bè" },
        { name: "Lễ Ăn Hỏi & Đón Dâu", date: "2027-03-01", time: "09:45", welcome: "Ăn hỏi gộp đón dâu, rước dâu về nhà trai", rsvp: false }
      ]
    },
    gai: {
      who: "nhà gái", place: "Tư gia nhà gái", addrKey: "brideAddr",
      contactLabel: "Zalo cô dâu", phoneKey: "bridePhone",
      gift: { title: "Mừng cưới cô dâu", who: "cô dâu", bank: "brideBank", name: "brideAccName", no: "brideAccNo" },
      main: 0,
      events: [
        { name: "Tiệc đãi khách", date: "2027-02-28", time: "15:30", welcome: "Mừng cưới cùng họ hàng, làng xóm và bạn bè" },
        { name: "Lễ Ăn Hỏi & Đón Dâu", date: "2027-03-01", time: "09:45", welcome: "Ăn hỏi gộp đón dâu, nhà trai đến rước dâu", rsvp: false }
      ]
    }
  },

  brideBank: "VPBank", brideAccName: "TA THI THANH HANG", brideAccNo: "0915257926",
  groomBank: "TPBank", groomAccName: "PHAM XUAN VINH",   groomAccNo: "01650977803",
  bridePhone: "0915257926", groomPhone: "0374914138",

  /* Ảnh mã QR ngân hàng: đặt file vào assets/images rồi ghi đường dẫn, ví dụ "assets/images/qr-chu-re.jpg".
     Để trống "" thì hộp mừng cưới hiện khung "Mã QR đang cập nhật". */
  groomQR: "oldstyle/img/qr-chu-re.png", brideQR: "oldstyle/img/qr-co-dau.png",

  /* Ghi lời chúc và xác nhận tham dự vào Google Sheet "Thông tin cưới".
     Dán URL ứng dụng web của Apps Script (cách cài: tools/google-sheet.gs).
     Để trống "" thì thiệp soạn sẵn tin nhắn để khách sao chép gửi qua Zalo như cũ. */
  sheetUrl: "https://script.google.com/macros/s/AKfycbyvsx7yfDAvnBXIhJrMlpM72VVC-QORjlvYWEz7g1ae2OQKk2-FO-or6Moo_g5IEFKK/exec"
};
