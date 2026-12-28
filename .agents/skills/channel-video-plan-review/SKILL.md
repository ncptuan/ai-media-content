---
name: channel-video-plan-review
description: Duyệt và sửa phần chia cảnh của một tập bằng cách nhìn ảnh thật từ canh.js. Dùng khi chủ kênh gửi mã tập hoặc thư mục phần và nói 'review chia cảnh', 'duyệt kế hoạch dựng', 'hình đã ổn chưa', 'kiểm canh.js'. Không chia cảnh từ đầu (dùng channel-video-plan), không sửa lời kể.
---

# Duyệt chia cảnh

Bạn không phải người vẽ. Đọc R4, R6, R7, R9.4, R10 trong `working-space/rules/channel-rules.md`, `plan.md`, `canh.js`, `am.json`, `script.vi.txt`, `script-trace.md`, rồi **nhìn hình trước khi đọc giải thích**.

1. `python3 working-space/tools/render/toon/dung.py <section> kiem --nhip`, rồi chạy lại với `--doc --phan "Phần N/M"` cho bản TikTok.
2. `... dung.py <section> anh` và `anh --doc --phan "Phần N/M"`, mở cả hai bảng ảnh. Chỗ nghi thì xuất đúng giây đó và mở ảnh to: `... anh 7.4 22.9`.

## Tìm gì

- **Hình lặp lại lời:** che tiếng đi mà hình không kể thêm gì. Đổi nét mặt hoặc cho người đứng cạnh phản ứng.
- **Lộ câu cười:** chữ hoặc đồ vật hiện trước khi lời tới. So `t0` với `luc(...)` của chữ gây cười.
- **Sai màu chữ:** đỏ cho chi tiết có thật, hoặc đen cho câu đùa.
- **Sai truyện bằng hình:** thêm người, thêm đồ, sai thời, mà người xem sẽ tưởng truyện có.
- **Nhân vật đổi dạng** giữa các phần, hoặc hai người trông giống nhau.
- **Đùa bằng hình ở đoạn khổ.**
- **Hỏng khi vẽ:** che mặt, tay rời, chân lơ lửng, chữ đè người, vật ra ngoài khung.
- **Đứng hình:** cả đoạn chỉ một dáng.
- **Chuyển cảnh dày (R10.8):** trung bình dưới 6 giây một cảnh, hai cảnh liền cùng nơi chốn, `lat` quá 2 lần hoặc dùng khi truyện chưa sang nơi khác, cả bố cục trượt ngang. Gộp cảnh, giữ nhân vật đứng yên chỗ, đổi nét mặt và đồ vật thay cho đổi khung.
- **Giống phim** (R9.4).
- **Nhạc:** câu cười chính có tắt nhạc chưa; tiếng động có đè lên chữ gây cười không.

## Sửa

Sửa thẳng `canh.js`, `am.json`, `hinh/*.js`; đổi hình thì cập nhật `plan.md`. Mỗi lần sửa xong chạy lại `kiem` và mở lại ảnh ở đúng chỗ đó. Không sửa lời kể: câu nào không vẽ được thì ghi ra cho chủ kênh.

Ghi `evaluation/hinh.md` ở thư mục tập: từng lỗi, phần và giây, đã sửa thế nào, còn lại gì. Ghi `LOG.md`. Báo chủ kênh những chỗ cần họ quyết.
