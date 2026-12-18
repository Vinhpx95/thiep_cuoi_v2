# Thiệp cưới · Xuân Vinh & Thanh Hằng (mẫu giấy cắt cổ điển)

Thiệp cưới online một trang theo phong cách giấy cắt: nền giấy kem, đỏ đô, chữ serif. Nhân vật là cô dâu mặc áo dài trắng, chú rể mặc áo dài đỏ và đội khăn đóng. Mở thiệp bằng nút "Mở thiệp" hoặc vuốt lên; nhạc sáo trúc bắt đầu phát, thiệp mở ra như một cuốn sách: kéo mép giấy (góc giấy cuộn theo ngón tay) hoặc bấm "Trang sau" để lật từng trang, có cánh hoa giấy rơi nhẹ. Thiệp được làm cho điện thoại trước; trên máy tính, thiệp hiện thành một tấm ở giữa nền đỏ đô.

## Cấu trúc

| File | Nội dung |
|---|---|
| `index.html` | Trang thiệp |
| `js/config.js` | **Thông tin thiệp**: tên, ngày giờ, địa chỉ, tài khoản, mã QR… Thường chỉ cần sửa file này |
| `oldstyle/style.css` | Giao diện |
| `oldstyle/app.js` | Hiệu ứng và chức năng (không cần sửa) |
| `oldstyle/img/` | Ảnh minh hoạ (webp) và ảnh xem trước khi gửi link `og-cover.jpg` |
| `oldstyle/audio/sao-truc.mp3` | Nhạc nền. Muốn đổi bài thì thay file khác cùng tên |
| `oldstyle/index.html` | Chuyển link cũ `/oldstyle/` về link chính |
| `assets/images/` | Nơi để ảnh mã QR |

## Các trang

Bìa → Lời mời → Hai bên gia đình → Thời gian & địa điểm (đếm ngược, lịch tháng) → Thông tin tiệc cưới (lịch trình) → Lời chúc → Xác nhận tham dự → Quà mừng cưới → Lời cảm ơn.

Các trang thời gian, tiệc và xác nhận tham dự có tab **Nhà trai / Nhà gái**. Lịch trình được tạo tự động từ `sides.*.events` trong `config.js`.

Lời chúc và hồi đáp tham dự được soạn sẵn để khách sao chép và gửi qua Zalo. Những mục ghi `…` (số tài khoản, số điện thoại) đang ẩn trên thiệp; điền số thật vào là chúng hiện ra, kèm nút "Mở Zalo".

## Gửi link cho khách

- Khách nhà gái: thêm `?nha=gai` vào link (mặc định là nhà trai).
- Gửi đích danh: thêm tên vào cuối link, dùng dấu gạch nối thay khoảng trắng, ví dụ `https://vinhpx95.github.io/thiep_cuoi_v2/?nha=gai#Anh-Tuấn`.

## Xem thử trên máy

```
python -m http.server 5178
```

rồi vào http://localhost:5178.

## Đưa lên web

GitHub Pages: **Settings → Pages**, nhánh `main`, thư mục `/ (root)`.
