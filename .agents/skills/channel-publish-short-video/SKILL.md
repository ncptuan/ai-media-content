---
name: channel-publish-short-video
description: Cắt 2 đến 3 khúc buồn cười của một tập thành Shorts dọc, hình xếp lại cho khung dọc. Dùng khi chủ kênh gửi mã tập như 'TP-01' và nói 'làm Shorts', 'xuất short', 'cắt video dọc'. Không ghép video dài (dùng channel-publish-long-video).
---

# Làm Shorts

Khúc nào được cắt nằm trong `shorts.json` của tập, đánh dấu từ lúc viết kịch bản.

1. **Xem lại lựa chọn.** Đọc lời của từng khúc như người chưa xem tập: câu đầu có hiểu được không, có cười không, có kết không. Khúc nào hụt thì dời đầu hoặc cuối một, hai câu trong `shorts.json` và ghi vì sao.
2. **Nhìn khung dọc** trước khi dựng: `python3 working-space/tools/render/toon/dung.py <section> anh --doc --tu a --den b`. Người và chữ phải nằm trong khoảng giữa; YouTube che khoảng 15% phía dưới và mép phải. Lệch thì sửa `doc` hoặc `o(ngang, dọc)` trong `canh.js`.
3. **Dựng:** `python3 .agents/skills/channel-publish-short-video/scripts/build_shorts.py {ID}` (thêm số để làm riêng một khúc).

Sửa `canh.js` cho khung dọc mà làm đổi khung ngang thì phải dựng lại phần đó và ghép lại video dài. Ra `working-space/publish/media/{ID}/short/short_NN/video.mp4`.

Báo chủ kênh từng khúc: tên, độ dài, câu mở, câu kết, và khúc nào nên đăng trước.
