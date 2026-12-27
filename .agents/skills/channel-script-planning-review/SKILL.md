---
name: channel-script-planning-review
description: Duyệt và sửa dàn ý của một tập cho tới khi mọi phần đủ điều kiện viết. Dùng khi chủ kênh gửi outline.md hoặc mã tập và nói 'review outline', 'duyệt dàn ý', 'dàn ý đã viết được chưa', 'phần nào chưa đủ điều kiện'. Không lập dàn ý mới (dùng channel-script-planning), không viết lời kể.
---

# Duyệt dàn ý

Bạn không phải người lập dàn ý này. Sửa ở dàn ý rẻ hơn nhiều so với sửa ở kịch bản, nên tìm cho ra chỗ sẽ làm tập nhạt hoặc rối, và sửa luôn chỗ nào research cho phép.

Đọc R1, R2, R5, R7, R12 trong `working-space/rules/channel-rules.md`, file research của tập, `outline.md`, và dàn ý của hai tập gần nhất.

## Tìm gì

- **Lộ đáp án.** Phần mở hoặc tên phần đã nói mất câu trả lời.
- **Phần không có việc.** Không ai khác đi sau phần đó. Gộp hoặc bỏ.
- **Hai phần cười cùng một kiểu,** hoặc cả tập chỉ có một kiểu cười.
- **Chỗ cười phải bịa mới có.** Đổi sang chỗ vô lý có sẵn trong research.
- **Đùa trên đoạn khổ,** hoặc đoạn khổ bị bỏ qua không nói.
- **Người chưa đọc truyện bị lạc.** Nhân vật xuất hiện không có vai trò; quan hệ chưa giải thích.
- **Cài mà không trả,** hoặc trả ngay sau khi cài.
- **Giống tập trước** ở câu mở, kiểu kết, câu đùa chính.
- **Khung Kẻ xấu tự kể** thiếu chỗ báo phóng tác hoặc thiếu chỗ nói truyện gốc kể khác.
- **Ý kiến cuối** ai cũng gật thì không ai bình luận. Nhưng gây gổ cho có cũng không được.
- **Phần xem riêng không hiểu** (R12.6): thiếu `Mở lại`, hoặc cuối phần không có gì treo.
- Mã chi tiết dùng sai chỗ, hoặc nói quá điều research ghi. Nghi thì mở lại bản gốc.

## Sửa và chốt

Sửa thẳng vào `outline.md`, giữ dạng file. Chi tiết thiếu thì mở bản gốc và thêm vào research theo cách của `channel-slate-research`. Chọn lựa thuộc về chủ kênh (ý kiến cuối, bỏ hẳn một đoạn truyện) thì nêu phương án và khuyến nghị, hỏi một lượt.

Cuối file thêm `## Đã duyệt`: ngày, đã đổi gì và vì sao, mỗi thứ một dòng. Chạy `uv run .agents/skills/channel-script-planning-review/scripts/check_outline.py <outline.md> --all-ready` tới khi thoát 0. Ghi `LOG.md`.
