---
name: channel-publish-long-video
description: Ghép các phần đã dựng của một tập thành video YouTube ngang và đo mốc chương. Dùng khi chủ kênh gửi mã tập như 'TP-01' và nói 'xuất video dài', 'ghép video', 'dựng bản YouTube'. Không làm bản TikTok từng phần (dùng channel-publish-tiktok), không dựng từng phần (dùng channel-video-render).
---

# Ghép video dài

```sh
python3 .agents/skills/channel-publish-long-video/scripts/build_long.py {ID}
```

Ra `working-space/publish/media/{ID}/long/video.mp4` và `moc.json`. Không thêm intro, outro: luật R12.2 cấm chào và giới thiệu kênh.

Lệnh dừng khi thiếu video của phần nào, và báo LỖI khi độ dài hoặc âm lượng lệch chuẩn. Ghép xong, xuất một khung ngay trước và ngay sau mỗi chỗ nối (theo `moc.json`) và nhìn: không khung đen, không chữ viết dở.

Báo chủ kênh: đường dẫn, độ dài, bảng mốc chương. Dài hơn 12 phút hoặc ngắn hơn 8 phút thì nói ra, không tự cắt. Video phần nào đổi thì phải ghép lại và chạy lại `channel-publish-pack`, vì mốc chương đổi theo.

Không đổi Status: `✅ xong` do bước gói đăng đặt sau khi chủ kênh duyệt video.
