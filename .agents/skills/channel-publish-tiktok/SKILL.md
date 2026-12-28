---
name: channel-publish-tiktok
description: Dựng bản dọc của từng phần để đăng TikTok, mỗi phần một tập nhỏ. Dùng khi chủ kênh gửi mã tập như 'TP-01' và nói 'làm TikTok', 'xuất bản dọc', 'cắt từng phần', 'đăng từng phần'. Không ghép video dài YouTube (dùng channel-publish-long-video).
---

# Bản TikTok

Mỗi phần `section_NN` là một video dọc trọn vẹn. Lời và giọng giống hệt video dài, hình xếp lại cho khung dọc.

1. **Nhìn khung dọc** trước khi dựng: `python3 working-space/tools/render/toon/dung.py <section> anh --doc --phan "Phần 3/8"`. Người và chữ phải nằm trong khoảng giữa; TikTok che khoảng 20% phía dưới, mép phải và dải trên cùng. Chữ "Phần N/M" nằm ở trên, không để chữ khác đè lên. Lệch thì sửa `doc` hoặc `o(ngang, dọc)` trong `canh.js`.
2. **Dựng:** `python3 .agents/skills/channel-publish-tiktok/scripts/build_tiktok.py {ID}` (thêm số để làm riêng một phần).
3. **Xem như người lướt:** mở vài giây đầu của từng phần. Chưa xem phần trước mà không biết đang kể ai, ở bước nào, thì ghi ra cho chủ kênh. Không tự đổi lời đã duyệt.

Sửa `canh.js` cho khung dọc mà làm đổi khung ngang thì phải dựng lại phần đó và ghép lại video dài. Ra `working-space/publish/media/{ID}/short/phan_NN/video.mp4`, một bản dùng cho cả TikTok và YouTube Shorts; bìa, tiêu đề, caption của phần nằm cùng thư mục (`channel-publish-pack`).

Báo chủ kênh từng phần: độ dài, câu mở, câu kết. Đăng theo thứ tự phần.
