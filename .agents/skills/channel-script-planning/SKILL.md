---
name: channel-script-planning
description: Lập dàn ý một tập kể chuyện hài từ file research, gồm khung kể, câu hỏi lớn, các phần, chỗ cười. Dùng khi chủ kênh gửi mã tập như 'TP-01' và nói 'lập dàn ý', 'lập outline', 'chia phần', 'chuẩn bị viết kịch bản'. Không viết lời kể (dùng channel-script-write), không duyệt dàn ý có sẵn (dùng channel-script-planning-review).
---

# Lập dàn ý

Kết quả là `working-space/episodes/scenario/{ID}/outline.md`. Người viết kịch bản đọc file này mà không có cuộc trò chuyện này, nên mọi lựa chọn phải nằm trong file. Không viết câu kể nào ở đây.

## Đọc trước

- `working-space/rules/channel-rules.md`: R1, R2, R5, R7, R12.
- `working-space/channel_planning/deep-research/{ID}.md`. Thiếu thì dừng và báo.
- Dòng của `{ID}` trong bảng planning: khung kể đã chốt ở đó.
- `outline.md` của hai tập gần nhất, để không lặp câu mở, kiểu kết, câu đùa chính (R12.7).

## Nghĩ theo thứ tự

1. **Câu hỏi lớn.** Một câu người lạ cũng tò mò, đáp án nằm trong truyện và chưa lộ ở đầu.
2. **Chi tiết mở màn.** Chỗ vô lý mạnh nhất mà kể ra không làm lộ đáp án.
3. **Các phần, 5 đến 8.** Mỗi phần có đúng một việc xảy ra làm nhân vật khác đi. Phần chỉ tả tình cảnh thì gộp vào phần khác. Mỗi phần còn đăng riêng trên TikTok, dài khoảng 150 đến 550 tiếng và xem riêng vẫn hiểu (R12.6). Theo khung:
   - *Leo hạng:* mỗi phần một bậc; ghi rõ leo bằng cái gì. Có ít nhất một lần rớt.
   - *Kẻ xấu tự kể:* mỗi phần một lời chối, chối sau khó tin hơn chối trước. Ghi chỗ báo phóng tác (30 giây đầu) và chỗ nói truyện gốc kể khác ở đâu.
   - *Vì sao:* mỗi phần loại một đáp án dễ nghĩ hoặc thêm một mảnh của đáp án thật.
4. **Cài sớm, trả muộn.** Hai hoặc ba chi tiết nhắc sớm, về sau quay lại đúng lúc không ai ngờ. Ghi phần cài và phần trả.
5. **Chỗ cười.** Mỗi phần ghi 3 đến 5 chỗ, lấy từ `Chỗ vô lý sẵn có` trước, rồi mới tới quy ra đời thường. Ghi *điều buồn cười là gì*, không ghi câu đùa.
6. **Chỗ lặng.** Đoạn khổ nào kể nghiêm túc.
7. **Ý kiến cuối tập.** Một ý kiến thật, người xem cãi được. Nêu 2 phương án và chọn một.

## Dạng file

```
# TP-01 – Tên tập
**Khung:** Leo hạng
**Câu hỏi lớn:** ...
**Mở bằng:** ... (c12)
**Đáp án:** ... (c40, c41), ở phần 7
**Cài sớm, trả muộn:** thổi loa: cài phần 1, trả phần 7
**Ý kiến cuối:** ...
**Khác hai tập trước ở:** ...

## Phần 1. Tên phần
> **Trạng thái: sẵn sàng**
- **Mở lại:** người lướt tới phần này đầu tiên cần biết gì, gói trong nửa câu
- **Việc xảy ra:** ...
- **Câu hỏi nhỏ:** ... (trả lời ở cuối phần này)
- **Chi tiết dùng:** c01, c02, c05
- **Chỗ cười:** ...
- **Chỗ lặng:** không có
- **Hình cần:** nhân vật, nơi chốn, đồ vật mới xuất hiện
- **Độ dài:** khoảng 300 tiếng
- **Treo:** việc còn bỏ ngỏ ở cuối phần, khiến người ta muốn nghe phần sau

## Bảng sẵn sàng
| Phần | Trạng thái | Còn thiếu / chú ý |
```

Trạng thái chỉ có ba giá trị: `sẵn sàng`, `sẵn sàng, có giới hạn` (ghi rõ câu nào phải bỏ hoặc nói dè), `chưa sẵn sàng` (ghi điều duy nhất còn thiếu). Phần dựa vào chi tiết `chưa kiểm chứng` là chưa sẵn sàng. Tổng độ dài 1.800 đến 2.700 tiếng; hết chuyện thì dừng, không kéo.

Chạy `uv run .agents/skills/channel-script-planning-review/scripts/check_outline.py <outline.md>` tới khi thoát 0. Ghi một dòng vào `LOG.md` của tập. Không đổi Status.

Báo chủ kênh: câu hỏi lớn, danh sách phần mỗi phần một dòng, ý kiến cuối đã chọn, và chỗ cần họ quyết.
