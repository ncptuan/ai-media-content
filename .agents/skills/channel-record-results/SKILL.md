---
name: channel-record-results
description: Ghi số liệu YouTube Studio chủ kênh dán vào bảng kết quả và chấm hướng đi của kênh. Dùng khi chủ kênh dán số của một tập (hiển thị, tỉ lệ bấm, view, giữ chân) hoặc nói 'ghi số TP-01', 'chấm kết quả', 'kênh chạy sao rồi'. Không tìm tập mới (dùng channel-find-episodes).
---

# Ghi kết quả

Bốn số mỗi tập, lấy ở YouTube Studio: lượt hiển thị, tỉ lệ bấm (%), lượt xem, giữ chân trung bình (%). Cần thêm ngày đăng và ngày đo. Thiếu số nào thì hỏi đúng số đó, không đoán. Chủ kênh gửi ảnh chụp thì đọc số từ ảnh và nhắc lại cho họ trước khi ghi.

```sh
python3 .agents/skills/channel-record-results/scripts/ket_qua.py ghi TP-01 --dang 2027-01-10 --do 2027-01-24 --hien-thi 21000 --bam 4.1 --xem 6200 --giu 38
python3 .agents/skills/channel-record-results/scripts/ket_qua.py cham
```

Bảng nằm ở `working-space/channel_planning/ket_qua.md`. Script chấm theo mốc ở mục 3 của `working-space/docs/ke-hoach-dart-media.md`, chỉ tính tập đã đo sau 14 ngày.

Trả lời ngắn: tập này so với các tập trước ra sao, và kết luận của script. Dưới 8 tập thì nói rõ là còn sớm; không suy ra vì sao một tập thắng từ một con số. Hiển thị thấp là chưa được giới thiệu; bấm thấp là tiêu đề và ảnh bìa; giữ chân thấp là kịch bản.
