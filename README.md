# Thiệp cưới · Xuân Vinh & Thanh Hằng (mẫu chibi hoa hồng)

Thiệp cưới online một trang, xây quanh bộ ảnh chibi của cô dâu chú rể: nền ngà, đỏ hồng của bó hoa, vàng ánh kim của vương miện, chữ viết tay. Mở thiệp bằng phong bì có con dấu sáp chữ Hỷ; cô dâu chú rể bước vào cổng hoa, cánh hồng rơi nhẹ, mỗi trang có chuyển động riêng (mời tay, vẫy chào, cúi chào nhắm mắt cười).

## Cấu trúc

| File | Nội dung |
|---|---|
| `index.html` | Trang thiệp và bộ hình minh hoạ |
| `css/style.css` | Giao diện |
| `js/config.js` | **Thông tin thiệp**: tên, ngày giờ, địa chỉ, tài khoản, ảnh… Thường chỉ cần sửa file này |
| `js/main.js` | Hiệu ứng và chức năng (không cần sửa) |
| `assets/audio/background.mp3` | Nhạc nền. Muốn đổi bài thì thay file khác cùng tên |
| `assets/images/chibi/` | Ảnh chibi đã tách nền (webp) và ảnh xem trước khi chia sẻ link `og-cover.jpg` |
| `assets/images/` | Nơi để ảnh cưới và mã QR |

## Các trang

Mở đầu (chạm con dấu để mở phong bì, nhạc bắt đầu phát) → Bìa → Ngày chung đôi (ảnh + đếm ngược) → Lời mời → Hai bên gia đình → Thời gian & địa điểm → Lịch trình ngày vui → Album ảnh → Trang phục dự tiệc → Lời chúc → Xác nhận tham dự → Quà mừng cưới → Lời cảm ơn.

Hai trang "Thời gian & địa điểm" và "Lịch trình" có tab **Nhà trai / Nhà gái**. Lịch trình được tạo tự động từ `sides.*.events` trong `config.js`.

## Thêm ảnh

1. Chép ảnh vào `assets/images/`.
2. Ghi đường dẫn vào `js/config.js`:
   ```js
   savePhoto: "assets/images/hero.jpg",
   album: ["assets/images/album-01.jpg", "assets/images/album-02.jpg"],
   groomQR: "assets/images/qr-chu-re.jpg", brideQR: "assets/images/qr-co-dau.jpg",
   ```
   Mục nào để trống `""` sẽ hiện khung ảnh mẫu (riêng `savePhoto` để trống sẽ hiện ảnh chibi).

Những mục ghi `…` (số tài khoản, số điện thoại) đang bị ẩn trên thiệp. Điền số thật vào là chúng hiện ra, kèm nút "Mở Zalo".

## Gửi link cho khách

- Khách nhà gái: thêm `?nha=gai` vào link (mặc định là nhà trai).
- Gửi đích danh: thêm tên vào cuối link, dùng dấu gạch nối thay khoảng trắng, ví dụ `https://ten-mien/?nha=gai#Anh-Tuấn`.

## Xem thử trên máy

Mở `index.html` bằng Chrome hoặc Edge, hoặc chạy:

```
python -m http.server 5178
```

rồi vào http://localhost:5178.

## Đưa lên web miễn phí

GitHub Pages: vào **Settings → Pages**, chọn nhánh `main`, thư mục `/ (root)`.

## Ảnh chibi

| File | Dùng ở |
|---|---|
| `bride.webp`, `groom.webp` | Bìa (hai người bước vào), Hai bên gia đình |
| `couple-invite.webp` | Lời mời |
| `couple-wave.webp` | Xác nhận tham dự |
| `couple-stand.webp` + `couple-smile.webp` | Ngày chung đôi; Lời cảm ơn (hai ảnh chuyển qua lại thành động tác cúi chào, nhắm mắt cười) |

Muốn thay ảnh, giữ nguyên tên file và nền trong suốt. Hai ảnh `couple-stand` và `couple-smile` phải cùng khung, cùng kích thước để khớp nhau.
