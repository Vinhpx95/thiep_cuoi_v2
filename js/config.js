/* ============================================================
   THÔNG TIN THIỆP — chỉ cần sửa ở đây
   (Các mục ghi "…" là thông tin mẫu, cần thay trước khi gửi)
   ============================================================ */
window.CONFIG = {
  bride: "Thanh Hằng", brideFull: "Tạ Thị Thanh Hằng",
  groom: "Xuân Vinh",  groomFull: "Phạm Xuân Vinh",
  weddingISO: "2026-12-27T11:00:00+07:00",   // ngày giờ Lễ Thành Hôn (dùng cho đếm ngược)
  weekday: "Chủ nhật", city: "Hà Nội", rsvpBy: "20.12.2026",

  brideFather: "Tạ Minh Tiến", brideMother: "Phí Thị Tuyến", brideAddr: "Ngọc Bài, Xã Kiều Phú, Tp. Hà Nội",
  groomFather: "Phạm Văn Quyết", groomMother: "Đỗ Thị Châm", groomAddr: "Tân Thịnh, TT. Kép, Tp. Bắc Ninh", groomMap: "https://goo.gl/maps/1FDgqYHNHwwGNDHS8",

  groomPlace: "Tư gia nhà trai", bridePlace: "Tư gia nhà gái",

  /* Thông tin riêng từng bên (tab Nhà trai / Nhà gái) */
  sides: {
    trai: {
      who: "nhà trai", place: "Tư gia nhà trai", addrKey: "groomAddr",
      contactLabel: "Zalo chú rể", phoneKey: "groomPhone",
      gift: { title: "Mừng cưới chú rể", who: "chú rể", bank: "groomBank", name: "groomAccName", no: "groomAccNo" },
      main: 1,   // sự kiện chính (dùng cho đếm ngược)
      events: [
        { name: "Tiệc thân mật", sub: "Tối hôm trước", date: "2026-12-26", time: "16:00", welcome: "Kính mời dùng bữa cơm thân mật" },
        { name: "Lễ Thành Hôn", sub: "Tiệc cưới", date: "2026-12-27", time: "11:00", welcome: "Đón khách từ 10:00" }
      ]
    },
    gai: {
      who: "nhà gái", place: "Tư gia nhà gái", addrKey: "brideAddr",
      contactLabel: "Zalo cô dâu", phoneKey: "bridePhone",
      gift: { title: "Mừng cưới cô dâu", who: "cô dâu", bank: "brideBank", name: "brideAccName", no: "brideAccNo" },
      main: 1,
      events: [
        { name: "Tiệc thân mật", sub: "Tối hôm trước", date: "2026-12-26", time: "16:00", welcome: "Kính mời dùng bữa cơm thân mật" },
        { name: "Lễ Vu Quy", sub: "Tiệc cưới", date: "2026-12-27", time: "08:00", welcome: "Đón khách từ 07:00" }
      ]
    }
  },

  brideBank: "Ngân hàng …", brideAccName: "TA THI THANH HANG", brideAccNo: "…",
  groomBank: "Ngân hàng …", groomAccName: "PHAM XUAN VINH",   groomAccNo: "…",
  bridePhone: "…", groomPhone: "…",

  /* Ảnh mã QR ngân hàng: đặt file vào assets/images rồi ghi đường dẫn, ví dụ "assets/images/qr-chu-re.jpg".
     Để trống "" thì hộp mừng cưới hiện khung "Mã QR đang cập nhật". */
  groomQR: "", brideQR: ""
};
