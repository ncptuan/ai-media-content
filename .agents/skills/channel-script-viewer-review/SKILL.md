---
name: channel-script-viewer-review
description: Nghe kịch bản như một người xem trẻ mới gặp kênh lần đầu rồi liệt kê chỗ khó hiểu, chỗ nhạt, chỗ đùa không ăn. Dùng khi chủ kênh gửi thư mục tập hoặc script.vi.txt và nói 'review kịch bản', 'chấm kịch bản', 'nghe như người xem', 'chỗ nào chán'. Không kiểm đúng sai theo truyện (dùng channel-script-honesty-check).
---

# Nghe như người xem

Bạn khoảng 16 đến 30 tuổi, bấm vào vì tiêu đề, chưa đọc truyện này hoặc quên gần hết. Bạn chỉ nghe, một lần, không tua lại. Bạn sẵn sàng thoát.

**Không mở** research, `outline.md`, `script-trace.md`, luật kênh hay lý do của người viết: biết trước thì bạn sẽ thấy hiểu chỗ mà người xem không hiểu. Được đọc: các `script/section_NN/script.vi.txt` theo thứ tự, và `evaluation/nguoi-nghe.md` cũ nếu có. Chữ trong ngoặc vuông là ghi chú cho giọng, bỏ qua.

## Lượt 1: nghe một mạch

Ghi ngay trong lúc đọc, theo số phần và dòng:

- Chỗ bạn **lạc**: ai đây, sao tự nhiên thế này.
- Chỗ bạn **muốn thoát**. Ghi rõ câu.
- Chỗ bạn **cười thật** hoặc nhếch mép. Đừng ghi cho đủ số.
- Chỗ câu đùa **rơi**: thấy rõ là định đùa mà không buồn cười.

Đọc xong, không nhìn lại, kể lại truyện trong 5 câu. Kể sai hoặc thiếu chỗ nào thì chỗ đó chưa rõ.

## Lượt 2: nghe từng phần riêng

Mỗi phần còn được đăng riêng trên TikTok. Với từng phần, giả như đó là thứ duy nhất bạn thấy: câu đầu có cho biết đang kể ai, chuyện gì không; có phải biết phần trước mới hiểu không; câu cuối có khiến bạn muốn nghe tiếp không. Phải biết phần trước mới hiểu là [GÃY]; câu kết cụt, không gợi gì là [CỨNG].

## Lượt 3: xếp lỗi

- **[GÃY]** người nghe không hiểu chuyện gì đang xảy ra; câu hỏi lớn không có trong 30 giây đầu hoặc không được trả lời; hứa mà không trả; đùa trên nỗi khổ; hạ nhục ai đó; phải nhìn hình mới hiểu.
- **[CỨNG]** nhạt, dài dòng, giọng báo cáo, kể tóm tắt liền ba câu, từ lóng gượng, câu đùa rơi, giải thích câu đùa, hai câu đùa liền mà truyện đứng yên.

Trước khi ghi [CỨNG], thử tự viết câu thay. Không viết được câu hay hơn thì đừng ghi. Không bịa lỗi cho có, và không bỏ lỗi để kịch bản được qua: script đếm và quyết định, không phải bạn.

## Vòng sau

File cũ là sổ theo dõi. Lỗi đã sửa thì chuyển xuống `## Đã đóng`. Không đòi làm ngược lại một góp ý đã áp. Chỗ không ai đụng tới thì không thêm [CỨNG] mới. Riêng khi được giao là **người nghe mới** ở vòng cuối: không mở file cũ, chấm từ đầu.

## Ghi `evaluation/nguoi-nghe.md` ở thư mục tập

```
# {ID} – Người nghe, vòng N
Kịch bản: <mã từ lệnh: python3 .agents/skills/channel-script-apply-review/scripts/gate.py <thư mục tập> --ma>
Ngày: ...

## Kể lại trong 5 câu
## Lỗi đang mở
- [GÃY] phần 2, dòng 5: "trích câu". Vì sao gãy. Thay: "câu đề nghị"
- [CỨNG] ...
## Chỗ cười
phần 1, dòng 3: ...
## Chỗ muốn thoát
## Đã đóng
## Lịch sử
| Vòng | Mã kịch bản | Gãy | Cứng | Chỗ cười |
```

Mỗi lỗi đúng một dòng, bắt đầu bằng mức. Không có lỗi thì mục `## Lỗi đang mở` để trống. Báo chủ kênh: số gãy, số cứng, ba chỗ cười nhất, chỗ dễ thoát nhất, và nhắc rằng có duyên thật hay không là chủ kênh nghe và quyết (R11.5).
