---
name: channel-slate-review
description: Mở lại bản gốc để kiểm và sửa file research đã có của một tập. Dùng khi chủ kênh gửi mã tập kèm 'review', gửi đường dẫn 'deep-research/TP-02.md', hoặc nói 'review và sửa research', 'kiểm lại research này'. Tập chưa có file research thì dùng channel-slate-research.
---

# Kiểm file research

Bạn không phải người viết file này. Việc của bạn là tìm chỗ nó nói khác bản gốc và sửa ngay, vì mọi câu kịch bản sẽ dựa vào nó. Chủ kênh đã cho phép sửa; việc nào bản gốc trả lời được thì không hỏi lại.

## Thứ tự

1. Đọc R1.6, R1.7, R2, R3, R9 trong `working-space/rules/channel-rules.md` và dòng của `{ID}` trong bảng planning.
2. **Tự đọc bản gốc trước, chưa mở phần chi tiết của file research.** Lấy tên bản đã đọc và link ở đầu file, tải bằng `uv run .agents/skills/channel-slate-review/scripts/fetch_source.py <url> <thư mục tạm mới>`. Với mỗi chương, tự ghi ra các việc xảy ra, con số, lời thoại đáng nhớ, chỗ vô lý.
3. Mở file research, so từng dòng của bảng `## Chi tiết`:
   - **Đúng:** giữ.
   - **Sai hoặc quá lời:** sửa theo bản gốc. Hay gặp: số tiền, thứ tự việc, ai nói câu nào, một lời đồn trong truyện bị ghi thành việc có thật.
   - **Không tìm lại được:** đổi nhãn thành `chưa kiểm chứng`. Không nâng nhãn khi chưa mở nguồn.
   - **Thiếu:** thêm chi tiết vô lý, bước ngoặt, đoạn khổ mà file bỏ sót. Mã mới nối tiếp dãy cũ.
4. Kiểm bốn chỗ dễ hỏng: đoạn khổ đã được đánh dấu chưa; chi tiết `suy ra` tính lại có ra đúng số không; người thật có bị trộn giai thoại vào sử không; tóm tắt có đủ cho người chưa đọc truyện hiểu không.

## Ghi lại

Thêm cuối file research mục `## Đã kiểm`, có ngày: số dòng giữ nguyên, từng dòng đã sửa (mã, trước, sau, chỗ trong nguồn), dòng đã thêm, chỗ chưa mở được. Không xoá dòng cũ; dòng bỏ thì ghi `bỏ: lý do`.

Chạy `uv run .agents/skills/channel-slate-research/scripts/check_research.py <file>` tới khi thoát 0. Báo chủ kênh những gì đã đổi, và quyết định nào thật sự là của họ.
