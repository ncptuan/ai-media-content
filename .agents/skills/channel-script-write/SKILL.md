---
name: channel-script-write
description: Viết lời kể hài cho mọi phần của một tập từ dàn ý đã duyệt, thành file sẵn sàng thu giọng. Dùng khi chủ kênh gửi mã tập như 'TP-01' và nói 'viết kịch bản', 'viết lời', 'viết hết các phần'. Cần outline.md từ channel-script-planning. Không dùng để chấm (channel-script-viewer-review, channel-script-honesty-check) hay sửa theo góp ý (channel-script-apply-review).
---

# Viết kịch bản

Đây là bước quyết định tập hay hay dở. Viết như đang kể cho một người bạn thân nghe một chuyện có thật mà vô lý, không phải viết bài rồi thêm câu đùa vào.

## Đọc trước

1. `working-space/rules/channel-rules.md`: R2, R5, R7, R8, R12. Luật thắng khi đụng với file này.
2. `outline.md` của tập (thiếu, hoặc chưa có bảng sẵn sàng, thì dừng) và `working-space/channel_planning/deep-research/{ID}.md`.
3. **Giọng mẫu:** `working-space/episodes/scenario/TP-01/nghe-thu/script.vi.txt`. Học nhịp và thái độ, không chép câu đùa.
4. Kịch bản của hai tập gần nhất, để không lặp (R12.7).
5. `working-space/tools/voice/tu_tranh.json`: chữ giọng máy đọc sai.

Chỉ viết phần `sẵn sàng` và `sẵn sàng, có giới hạn`. Phần khác thì nêu ra và bỏ qua.

## Cách viết ra câu buồn cười

Với mỗi phần, làm đủ ba bước rồi mới ghi file:

1. **Kể trơn trước.** Viết phần đó bằng câu ngắn, đúng truyện, chưa đùa. Đọc lại: người chưa đọc truyện có theo được không?
2. **Tìm chỗ đáng cười trong chính câu trơn đó.** Theo thứ tự R7: vô lý sẵn, quy ra đời thường, cãi lại nhân vật, nhắc lại chi tiết cũ. Chỗ nào truyện đã đủ vô lý thì kể thẳng và dừng, đừng thêm.
3. **Cắt.** Từ gây cười nằm cuối câu. Bỏ câu giải thích sau câu đùa. Bỏ câu đùa mà truyện không tiến thêm.

| Chưa được | Được | Vì sao |
|---|---|---|
| Xuân rất nghèo, thật là trớ trêu khi anh bị phạt nhiều hơn số tiền mình có. | Đồn phạt Xuân một đồng tám. Trong túi có chín xu. Tức là phải gom đủ hai mươi anh Xuân thì mới chuộc nổi một anh Xuân. | Số thật, quy ra hình ảnh, từ gây cười ở cuối |
| Đoạn này hài lắm nha: ông thầy bói bị khách đòi tiền. | Khen tương lai tôi khá lắm, mà vừa đoán xong tôi mất việc. | Không báo trước; để nhân vật tự vô lý |
| Anh ta flex cực căng, đúng chuẩn chill guy. | Xem bói được khen số đẹp, mất việc một cái là Xuân quay xe, đòi lại một hào. | Một từ lóng, đặt cạnh chuyện xưa |

Đoạn khổ: câu ngắn, không lóng, không đùa, rồi `[beat]`. Kể xong mới đùa lại từ câu của phần sau, đừng quay ngoắt.

## File lời: `script/section_NN/script.vi.txt`

Mỗi dòng một hơi kể, một đến ba câu. Không dòng trống, không tiêu đề:

```
Narrator: [wry] Đồn phạt Xuân một đồng tám. Trong túi có chín xu. [beat]
```

- Thẻ cảm xúc, đúng một thẻ mỗi dòng: `clear`, `warmly`, `gentle`, `soft`, `quiet`, `steady`, `serious`, `sad`, `smiling`, `tired`, `unsure`, `relieved`, `curious`, `tense`, `firm`, `wry`. Giọng máy không đọc thẻ, nhưng bước chia cảnh dùng nó để chọn nét mặt.
- `[beat]` ở cuối dòng: nghỉ thêm 0,3 giây. Dùng sau câu cười và sau đoạn khổ.
- Câu dẫn và câu cười của nó nằm chung một dòng, vì mỗi dòng được đọc liền một hơi.
- Số viết bằng chữ. Không dấu ngoặc kép. Lời nhân vật viết sau dấu hai chấm.
- Tên nước ngoài: viết theo cách đọc được, hoặc giữ tên gốc và thêm cách đọc vào bảng chung `working-space/tools/voice/pronounce.json`, để tập sau đọc giống. Không tạo `pronounce.json` riêng trong thư mục tập, không sửa mục đã có.
- Phần 1: chi tiết vô lý trước, câu hỏi lớn trong 30 giây đầu, nêu tên truyện và tác giả ngay sau đó.
- Từ phần 2: câu đầu gắn nửa câu nhắc ai, ở bước nào vào việc mới ("Xuân, thằng nhặt banh vừa được giải cứu khỏi bóp, ..."), theo `Mở lại` trong dàn ý. Đừng tóm tắt phần trước thành một đoạn.
- Trừ phần cuối: câu cuối để một việc chưa xong, theo `Treo` trong dàn ý. Không nói "theo dõi phần sau".
- Đọc lại từng phần như người chưa nghe phần nào: ai, đang làm gì, vì sao đáng xem.
- Phần cuối: đáp án, trả các chi tiết đã cài, ý kiến, một câu hỏi cho người xem. Mời xem tập sau tối đa một câu.

## File nguồn: `script/section_NN/script-trace.md`

```
| dòng.câu | loại | mã | ghi chú |
|---|---|---|---|
| 1.1 | theo truyện | c12 | |
| 1.2 | theo truyện + đùa thêm | c13 | đùa: "gom hai mươi anh Xuân" |
| 1.3 | đùa thêm | | |
```

Mỗi câu một dòng. `loại`: `theo truyện`, `đùa thêm`, `ý kiến`, `chuyển`, ghép bằng ` + ` khi một câu có cả hai. Bước vẽ hình dựa vào đây để chọn chữ đen hay chữ đỏ.

## Xong khi

`python3 .agents/skills/channel-script-write/scripts/check_script.py working-space/episodes/scenario/{ID}` hết LỖI (tập chạy thử vài phần thì thêm `--thu`). Mỗi dòng XEM: sửa hoặc nói vì sao để vậy.

Đủ mọi phần thì đổi Status của tập thành `✍️ có kịch bản`. Ghi `LOG.md`. Báo chủ kênh: số phần, số tiếng, câu mở và câu kết của từng phần, câu nào bạn thấy chưa chắc duyên. Không tự chấm bài mình: bước chấm là phiên khác (R11.1).
