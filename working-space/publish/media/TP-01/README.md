# TP-01: gói đăng

Làm ngày 27/12/2026, trước khi có video (chạy tự động, chủ kênh chưa duyệt).

| File | Nội dung |
|---|---|
| `long/title.txt` | Tiêu đề video dài |
| `long/description.txt` | Mô tả, mốc chương chưa điền |
| `bia/bia.jpg` | Ảnh bìa 1280×720 (nguồn: `bia/bia.js`, `hinh/`) |
| `short/short_01..03/title.txt` | Tiêu đề Shorts, theo thứ tự trong `shorts.json` |

## Tiêu đề dự phòng

1. Từ nhặt banh lên vĩ nhân: đường leo rank của Xuân Tóc Đỏ
2. Số Đỏ: Xuân Tóc Đỏ leo rank kiểu gì mà ảo vậy?

## Việc còn lại

- **CHỜ BẠN:** điền link sách ở dòng `Mua sách: [BẠN ĐIỀN LINK]`. Không dùng link thì xoá cả dòng này và dòng hoa hồng.
- Sau khi dựng video và có `long/moc.json`: chạy `python3 .agents/skills/channel-publish-pack/scripts/dien_moc.py TP-01`, rồi chạy `check_pack.py TP-01` (không kèm `--truoc-dung`).
- Duyệt video và gói đăng rồi mới đổi Status của TP-01 thành `✅ xong`.
- Thứ tự đăng Shorts (đề xuất): `short_01` (đòi tiền bói), `short_02` (đấu thơ), `short_03` (trận đấu). `short_03` lộ một phần đáp án của câu hỏi lớn nên để sau cùng.
- Khi đăng, nếu YouTube Studio hỏi về nội dung tạo bằng AI hoặc nội dung đã chỉnh sửa thì bật khai báo.
- Chủ kênh tự bấm đăng.
