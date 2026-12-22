# Phase 01 – Planning: luận điểm đang được quan tâm

> Luật kênh: [channel-rules.md](../rules/channel-rules.md) (đang viết lại, xem [trending-channel-assessment.md](../docs/trending-channel-assessment.md)) · mẫu tìm chủ đề: [template-deep-recon-find-topics.md](../docs/template-deep-recon-find-topics.md)
> Tạo: 2026-12-22. Đây là **slate để chọn**, chưa phải tập nào. Mỗi dòng là một **luận điểm đang lan truyền** (thay cho "câu chuyện hãng" của kênh cũ). Kết quả quét chủ đề chỉ để chọn đề; tập được chọn vẫn phải qua research riêng.

**Status:** `⬜ chưa làm` → `🔎 đang research` → `✍️ có kịch bản` → `🎬 đang dựng` → `✅ xong`. `⏸ tạm hoãn` = workflow tự động bỏ qua, chỉ chạy khi chủ kênh chỉ định tay. `⌛ hết hạn` = chủ đề đã nguội, không làm nữa.
**Link:** điền đường dẫn nội bộ khi có (research, script, video…). Để trống = chưa có.

## Tiêu chí xếp hạng
Điểm 1–5 mỗi tiêu chí, tổng tối đa 20:
- **Nóng và dai**: đang hot, và còn bàn được ít nhất vài tuần (không chỉ vài ngày).
- **Tranh luận**: có hai phía thật, người tử tế đứng cả hai bên (R5), không tạo giả.
- **Dẫn chứng**: số liệu, nghiên cứu, tiền lệ kiểm chứng được; nguồn đơn lẻ hoặc chỉ ý kiến thì trừ điểm.
- **Góc nhìn mới**: chủ kênh nói được điều chưa có nhiều người nói, và có (hoặc sẽ chốt được) lập trường.

Cổng loại (thiếu một điều là không vào bảng): có tín hiệu quan tâm kiểm tra được (link kèm ngày); không nhắm vào cá nhân bình thường; không thuộc đề tài tạm không làm (xem `CLAUDE.md`).

## Bảng theo dõi

**ID** (TP-NN) là mã cố định của mỗi luận điểm: dùng để gọi tên và tham chiếu. Thứ hạng (#) có thể đổi giữa các phiên bản, ID thì không bao giờ đổi hay tái sử dụng. **Hạn dùng** là ngày dự kiến chủ đề nguội; quá hạn thì chuyển `⌛ hết hạn`.

| ID | # | Điểm | Luận điểm đang hot | Mảng | Hai phía tranh luận | Dẫn chứng có thể dùng | Hạn dùng | Status | Link |
|---|---|---|---|---|---|---|---|---|---|
| TP-01 | 1 | chưa chấm | **"AI sẽ thay thế con người, ai cũng mất việc"** (tập thử nghiệm của chủ kênh; lập trường dự kiến: AI lấy việc cũ và mở việc mới) | Việc làm và công nghệ | Chưa quét. Cần: phiên bản mạnh nhất của phía "lần này khác" và của phía "như các cuộc cách mạng trước" | Chưa mở nguồn. Hướng tìm (chưa kiểm chứng): nghiên cứu về nghề mới theo thời kỳ, số việc làm sau khi tự động hoá ngành ngân hàng, giai đoạn chuyển đổi đau của cách mạng công nghiệp | Dai (dự kiến nhiều tháng) | ⬜ chưa làm | |

## Ghi chú
- Bảng được tạo từ khung của kênh cũ; các tập PS-xx đã bỏ, vẫn còn ở repo `ai-historical-video`.
- Chạy quét chủ đề bằng mẫu `template-deep-recon-find-topics.md`, rồi thêm dòng mới ở đây (ID tiếp theo là TP-02).
