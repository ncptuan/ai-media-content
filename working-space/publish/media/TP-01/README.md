# TP-01: gói đăng

Làm ngày 27/12/2026, trước khi có video (chạy tự động, chủ kênh chưa duyệt).

| File | Nội dung |
|---|---|
| `long/title.txt` | Tiêu đề video dài |
| `long/description.txt` | Mô tả, mốc chương chưa điền |
| `bia/bia.jpg` | Ảnh bìa 1280×720 (nguồn: `bia/bia.js`, `hinh/`) |
| `tiktok/phan_01..08/caption.txt` | Caption TikTok của từng phần |

## Tiêu đề dự phòng

1. Từ nhặt banh lên vĩ nhân: đường leo rank của Xuân Tóc Đỏ
2. Số Đỏ: Xuân Tóc Đỏ leo rank kiểu gì mà ảo vậy?

## Việc còn lại

- **CHỜ BẠN:** điền link sách ở dòng `Mua sách: [BẠN ĐIỀN LINK]`. Không dùng link thì xoá cả dòng này và dòng hoa hồng.
- Sau khi dựng video và có `long/moc.json`: chạy `python3 .agents/skills/channel-publish-pack/scripts/dien_moc.py TP-01`, rồi chạy `check_pack.py TP-01` (không kèm `--truoc-dung`).
- Duyệt video và gói đăng rồi mới đổi Status của TP-01 thành `✅ xong`.
- Đăng TikTok đúng thứ tự `phan_01` đến `phan_08`, đề xuất mỗi ngày một phần (nhịp tạm đặt, bạn đổi được). Caption không đặt link.
- Video dọc của từng phần chưa dựng; chữ "Phần N/M" trên hình do công cụ tự thêm.
- Thư mục `short/` còn lại từ gói cũ, không dùng nữa (luật 2.1.0 đã bỏ Shorts). Xoá được nếu bạn đồng ý.
- Khi đăng, nếu YouTube Studio hỏi về nội dung tạo bằng AI hoặc nội dung đã chỉnh sửa thì bật khai báo.
- Chủ kênh tự bấm đăng.
