---
name: channel-script-apply-review
description: Áp góp ý trong evaluation/ hoặc của chủ kênh vào kịch bản rồi chạy cổng kịch bản. Dùng khi chủ kênh gửi thư mục tập và nói 'áp review', 'sửa kịch bản theo review', 'sửa theo góp ý', 'kịch bản qua cổng chưa'. Không viết bài chấm mới.
---

# Áp góp ý

Đọc R2, R7, R12 trong `working-space/rules/channel-rules.md`, `evaluation/nguoi-nghe.md` và `evaluation/doi-chieu.md` của tập (và ý kiến chủ kênh nếu có). Chỉ sửa `script.vi.txt`, `script-trace.md`, `shorts.json` và `working-space/tools/voice/pronounce.json`.

## Thứ tự ưu tiên khi góp ý đụng nhau

Chủ kênh, rồi `doi-chieu.md`, rồi `nguoi-nghe.md`. Không bỏ một câu đúng truyện chỉ để câu đùa gọn hơn.

## Cách sửa

- Sửa hết [GÃY] trước, rồi tới [CỨNG].
- Câu "Thay:" là gợi ý. Dùng nếu nó đúng giọng kể; không thì viết câu khác giải được cùng lỗi, và ghi lại.
- Tìm chỗ sửa bằng câu trích, không bằng số dòng.
- Đọc lại hai câu trước và hai câu sau: câu đùa còn có câu dẫn không, đại từ còn trỏ đúng người không.
- Đừng làm phẳng: sửa cho an toàn mà mất chỗ cười thì tìm cách khác. Cắt cả câu thường tốt hơn thêm lời rào.
- Câu nào đổi thì cập nhật dòng tương ứng trong `script-trace.md`. Thêm hay bớt câu thì soát lại số câu trong `shorts.json`.
- Góp ý cần chi tiết research không có: không tự thêm, ghi vào danh sách thiếu.

## Kiểm và qua cổng

1. `python3 .agents/skills/channel-script-write/scripts/check_script.py <thư mục tập>` hết LỖI.
2. Kịch bản đã đổi nên bài chấm cũ hết hiệu lực. Hai bước chấm chạy lại ở **phiên khác**, rồi mới chạy:
   `python3 .agents/skills/channel-script-apply-review/scripts/gate.py <thư mục tập>`
3. Tối đa 3 vòng sửa cho cả tập. Đạt rồi, hoặc đã sửa 2 vòng, thì một người nghe mới (không mở file chấm cũ) chấm lại từ đầu; họ tìm ra lỗi thì dùng vòng sửa còn lại. Hết 3 vòng mà vẫn CHƯA ĐẠT thì dừng và báo `[CHƯA ĐẠT]` kèm lỗi còn mở, không sửa tiếp.

Ghi `LOG.md`: vòng mấy, đã sửa gì. Báo chủ kênh: sửa nào áp nguyên, sửa nào viết khác đi và vì sao, góp ý nào không áp được.
