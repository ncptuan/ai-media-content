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
| TP-01 | 1 | chưa chấm | **"AI sẽ thay thế con người, ai cũng mất việc"** (tập thử nghiệm của chủ kênh; lập trường dự kiến: AI lấy việc cũ và mở việc mới) | Việc làm và công nghệ | Chưa quét. Cần: phiên bản mạnh nhất của phía "lần này khác" và của phía "như các cuộc cách mạng trước" | Chưa mở nguồn. Hướng tìm (chưa kiểm chứng): nghiên cứu về nghề mới theo thời kỳ, số việc làm sau khi tự động hoá ngành ngân hàng, giai đoạn chuyển đổi đau của cách mạng công nghiệp | Dai (dự kiến nhiều tháng) | ⏸ tạm hoãn | |

## Đợt thử 8 tập: kể lại chuyện ai cũng biết, giọng hài

Chủ kênh duyệt ngày 2026-12-26: kênh thử hướng này trong 8 tập, TP-01 tạm hoãn. Danh sách tập lấy từ báo cáo, đã chốt cùng ngày. Lý do chọn, mốc đi tiếp và mốc dừng: [báo cáo, mục 10](../docs/research-ngach-giai-tri-viral/research-ngach-giai-tri-viral.md#10-khuyến-nghị).

**Chưa sản xuất tập nào.** Giọng đọc: Phạm Tuyên, của VieNeu-TTS ([số đo và lưu ý](../docs/research-ngach-giai-tri-viral/digests/giong-doc.md)). Workflow bản mới dựng xong ngày 2026-12-27, nên tám tập đã mở thành `⬜` theo đúng thứ tự đã chốt. TP-02 là tập chạy thử thật, chỉ chạy khi chủ kênh bảo ([kế hoạch, mục 6](../docs/ke-hoach-dart-media.md)).

| ID | # | Câu chuyện | Khung kể | Lưu ý | Status | Link |
|---|---|---|---|---|---|---|
| TP-02 | 1 | Xuân Tóc Đỏ leo rank: từ thằng nhặt banh lên vĩ nhân | Leo hạng | Mới đọc nguyên văn chương 1, 2, 3, 5, 19, 20 | ⬜ chưa làm (đã có đoạn mở đầu để thử giọng) | [đoạn mở đầu](../episodes/scenario/TP-02/nghe-thu/ghi-chu.md) |
| TP-03 | 2 | Vì sao Zeus phải lật ghế của cha mình | Một câu "vì sao" | | ⬜ chưa làm | |
| TP-04 | 3 | Bá Kiến kể lại chuyện Chí Phèo | Kẻ xấu tự kể | Được cho nhân vật nói lời tự nghĩ ra; nói rõ là phóng tác ngay đầu tập | ⬜ chưa làm | |
| TP-05 | 4 | Hòa Thân leo rank: từ thị vệ lên tham quan số một | Leo hạng | Người thật: tách sử với phần đùa | ⬜ chưa làm | |
| TP-06 | 5 | Vì sao thợ mộc nào cũng nhắc tên Lỗ Ban | Một câu "vì sao" | Bỏ phần bùa chú | ⬜ chưa làm | |
| TP-07 | 6 | Dì ghẻ kể lại chuyện Tấm Cám | Kẻ xấu tự kể | Bỏ đoạn trả thù; nói rõ là phóng tác như TP-04 | ⬜ chưa làm | |
| TP-08 | 7 | Tôn Ngộ Không: từ giữ ngựa lên Tề Thiên Đại Thánh | Leo hạng | Không đùa về Phật | ⬜ chưa làm | |
| TP-09 | 8 | Vì sao cả Asgard ghét Loki mà không ai đuổi được | Một câu "vì sao" | Vẽ riêng, không giống Marvel | ⬜ chưa làm | |

## Ghi chú
- Bảng được tạo từ khung của kênh cũ; các tập PS-xx đã bỏ, vẫn còn ở repo `ai-historical-video`.
- Chạy quét chủ đề bằng mẫu `template-deep-recon-find-topics.md`, rồi thêm dòng mới ở đây (ID tiếp theo là TP-10).
