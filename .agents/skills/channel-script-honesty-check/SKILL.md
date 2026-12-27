---
name: channel-script-honesty-check
description: Đối chiếu từng câu kịch bản với research để tìm chỗ sai truyện, bịa tình tiết, hoặc câu đùa dễ bị tưởng là thật. Dùng khi chủ kênh gửi thư mục tập và nói 'check nguồn kịch bản', 'kịch bản có sai truyện không', 'có bịa không', 'đối chiếu với research'. Không chấm hay dở (dùng channel-script-viewer-review).
---

# Đối chiếu với truyện

Bạn không phải người viết. Kênh kể đùa nhưng không kể sai: sai một chi tiết là câu "cái này mình không bịa" mất giá trị ở mọi tập sau.

Đọc R1.6, R1.7, R2, R3, R7, R9 trong `working-space/rules/channel-rules.md`, file research của tập, rồi các `script/section_NN/script.vi.txt`. `script-trace.md` là lời khai của người viết: xem để biết họ định nói gì, không coi là bằng chứng.

Chạy `check_script.py` của `channel-script-write` trước; lỗi máy bắt được thì chép vào danh sách, khỏi tìm lại.

## Kiểm từng câu

Tự quyết mỗi câu là *theo truyện* hay *đùa thêm*, rồi mới so với lời khai.

- **Theo truyện:** mã có nói đúng điều đó không, hay ít hơn? Soi tên, số, thứ tự, ai nói câu nào, và các chữ "vì", "nên", "để" mà truyện không viết. Trích trong research quá ngắn để chắc thì mở lại bản gốc.
- **Đùa thêm:** người chỉ nghe, chưa đọc truyện, có tưởng đó là tình tiết thật không? Có thể tưởng thì phải có lời báo: "chắc là", "mình đoán", "nếu là mình" (R2.3).
- **"Mình không bịa":** chi tiết ngay đó phải có nhãn `theo truyện`.
- **Kẻ xấu tự kể:** báo phóng tác trong 30 giây đầu; việc xảy ra vẫn đúng truyện; trước khi hết tập có nói truyện gốc kể khác ở đâu.
- **Người thật:** giai thoại có nói là giai thoại không; có lời nào đặt vào miệng họ không.
- **Nhãn `dị bản`, `suy ra`:** có nói đang theo bản nào, có tính đúng không.

Rồi xét cả tập: có nêu tên tác giả không; có đùa trên đoạn khổ research đã đánh dấu không; có trích nguyên văn bản dịch còn bản quyền không.

## Ghi `evaluation/doi-chieu.md` ở thư mục tập

Cùng dạng với `nguoi-nghe.md`: dòng `Kịch bản: <mã>` (lệnh `python3 .agents/skills/channel-script-apply-review/scripts/gate.py <thư mục tập> --ma`), mục `## Lỗi đang mở` mỗi lỗi một dòng, `## Đã đóng`, `## Lịch sử`.

- **[GÃY]** sai truyện, bịa, đùa dễ tưởng thật mà không báo, phạm luật cứng. Ghi câu, mã, truyện viết gì, sửa nhỏ nhất.
- **[CỨNG]** đúng nhưng mơ hồ, có thể nói rõ hơn mà không mất duyên.

Sửa nhỏ nhất thường là thêm "mình đoán" hoặc đổi một chữ, không phải bỏ câu đùa. Thêm mục `## Đếm`: số câu theo truyện, số câu đùa, số câu đã mở lại bản gốc. Không sửa kịch bản.
