---
name: channel-video-render
description: Thu giọng rồi dựng video ngang cho mọi phần của một tập từ kịch bản và canh.js. Dùng khi chủ kênh gửi mã tập như 'TP-01' và nói 'thu giọng', 'render video', 'dựng video', 'dựng phần 2'. Không chia cảnh (dùng channel-video-plan), không ghép cả tập (dùng channel-publish-long-video).
---

# Thu giọng và dựng

Kết quả: `script/section_NN/build/video-ngang.mp4` cho mỗi phần, 1920×1080, 30 fps, −14 LUFS. Không commit file media.

Trước khi thu: `python3 .agents/skills/channel-script-apply-review/scripts/gate.py <thư mục tập>` phải ĐẠT và chủ kênh đã duyệt lời (R11.2). Chưa thì dừng và nói.

## 1. Thu giọng

Mỗi phần một lệnh:

```sh
python3 working-space/tools/voice/render_voice.py <section>/script.vi.txt --engine vieneu --out <section>/voice.mp3
```

Giọng tự được làm chậm còn 0,9 lần (R8.7), không thêm `--tempo`. Lệnh tự nghe lại và đọc lại dòng sai. Dòng cuối cùng vẫn bị báo lệch thì thử `--reroll <dòng>`; tối đa 3 lần, rồi đề nghị đổi chữ (R8.5) và thêm chữ đó vào `working-space/tools/voice/tu_tranh.json`. Không tự đổi lời đã duyệt.

## 2. Kiểm hình theo giọng thật

`canh.js` có thể đã viết với mốc giờ ước lượng. Có giọng rồi thì chạy lại cho từng phần:

```sh
python3 working-space/tools/render/toon/dung.py <section> kiem
python3 working-space/tools/render/toon/dung.py <section> anh
```

Mở bảng ảnh. Báo `câu N không có cụm "..."` nghĩa là lời đã đổi sau khi chia cảnh: sửa cụm chữ trong `canh.js` theo lời mới.

## 3. Dựng

```sh
python3 .agents/skills/channel-video-render/scripts/render_tap.py <thư mục tập>        # mọi phần
python3 .agents/skills/channel-video-render/scripts/render_tap.py <thư mục tập> 02     # riêng phần 2
```

Phần không đổi thì được bỏ qua. Một phút video mất khoảng hơn một phút để dựng trên máy chủ kênh.

Bản dọc từng phần cho TikTok do `channel-publish-tiktok` dựng.

## 4. Xem lại

Với mỗi phần, mở một khung ở 1 giây đầu, giữa, và cuối của **video đã dựng** (`ffmpeg -ss <giây> -i video-ngang.mp4 -frames:v 1 <ảnh>`). Khung cuối không được đang viết dở chữ. Bạn không nghe được, nên nói rõ với chủ kênh là phần tiếng chưa ai nghe: họ cần nghe các dòng giọng bị báo lệch và chỗ nhạc tắt trước câu cười.

Xong hết các phần thì đổi Status thành `🎬 đang dựng`, ghi `LOG.md`, báo độ dài từng phần và những dòng cần nghe lại.
