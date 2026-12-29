# TP-02 – Đối chiếu với truyện, vòng 1
Kịch bản: 7b031ec3
Ngày: 2026-12-29

## Lỗi đang mở
- [CỨNG] phần 2, dòng 1 và 3: "Trời, ông vua đang nhốt cả đàn con", "nhưng hết làm vua". Mã c03 (dị bản), c58. Đầu tập nói kể theo Hesiod, mà đoạn thơ đã mở không gọi Trời là vua; chữ "vua đầu tiên" là của Apollodorus (A 1.1.1), Hesiod gọi Cronus là "vua trước". Sửa nhỏ nhất: dòng 1 thành "Trời, ông bố đang nhốt cả đàn con", dòng 3 thành "Ông bố ác không chết, nhưng hết thời. Ghế giờ là của Cronus."
- [CỨNG] phần 4, dòng 10: "Hiểu ra đó là ba ông một mắt, bị ông Trời nhốt từ đời trước." Mã c30, c06, c08. Hesiod chỉ ghi Zeus thả "anh em của cha mình", bị "cha" trói, không nêu tên (H 492). Đây là cách hiểu, nhưng "Hiểu ra" nghe không ra lời báo, nhất là khi phần 2 vừa kể theo sách đời sau là chính Cronus nhốt lại các chú. Sửa nhỏ nhất: "Mình hiểu đó là ba ông một mắt, bị ông Trời nhốt từ đời trước."
- [CỨNG] phần 7, dòng 10: "Còn đứa con trai được báo sẽ làm vua thì không bao giờ ra đời." Mã c51 (suy ra). Câu này nói như truyện viết thẳng, lời báo "theo những đoạn mình đọc" chỉ đến ở câu sau. Sửa nhỏ nhất: "Còn theo những đoạn mình đọc, đứa con trai được báo sẽ làm vua không hề ra đời, và không ai lật được Zeus nữa."
- [CỨNG] phần 1, dòng 7 và 8: "Út nhất là Cronus", ngay sau đó "Rồi thêm ba ông một mắt, và ba ông ... trăm tay". Mã c04, c06, c07. Cronus là út của mười hai Titan, sáu người con kia sinh sau; người nghe dễ thấy "út nhất" chỏi với "rồi thêm". Sửa nhỏ nhất: "Út trong mười hai đứa là Cronus".

## Đã đóng

## Đếm
- Máy kiểm (`check_script.py`): 7 phần, 1992 tiếng, khoảng 9,8 phút, 0 lỗi, 0 chỗ nên xem.
- 177 câu: 118 câu theo truyện, 23 câu đùa thêm (kể cả câu ghép đùa với truyện), 36 câu chuyển, hỏi hoặc ý kiến.
- Số câu đã mở lại bản gốc để soát: 10 (phần 2 dòng 1 và 8, phần 3 dòng 9, hai câu ở phần 4 dòng 10, phần 5 dòng 5 và 14, phần 6 dòng 4 và 7, phần 7 dòng 5). Các câu còn lại đối chiếu với file research.
- Giới hạn khi mở bản gốc: lệnh tải bằng `curl` bị từ chối, nên đọc trang Hesiod trên Theoi qua công cụ đọc web. Công cụ này chỉ trả tóm tắt và trích ngắn, không đọc được nguyên đoạn. Câu của Apollodorus chủ yếu dựa vào research.

## Đã soát, không thành lỗi
- "Cái này mình không bịa" dùng 2 lần (phần 3 dòng 10, phần 4 dòng 7), cả hai chi tiết đều theo truyện (c22, c28).
- c59 (Cronus ở Tartarus cùng các Titan), research ghi chưa mở lại: trích ngắn từ Theoi khớp với câu ở phần 6 dòng 4.
- Metis đang mang thai khi bị nuốt (phần 7 dòng 5): Hesiod có nói, không chỉ sách đời sau.
- Các chi tiết lấy từ sách đời sau đều có lời báo; suy đoán "câu báo thù" đã nói "mình nghĩ"; ý kiến cuối đã nói "Theo mình".
- Có nêu tên Hesiod. Không trích nguyên văn bản dịch. Không thấy đùa trên đoạn khổ research đã đánh dấu. Không có người thật.
- Sách đời sau (Apollodorus) không được gọi tên trong lời kể. Lúc làm gói đăng nên ghi trong mô tả.

## Lịch sử
| Vòng | Mã kịch bản | Gãy | Cứng |
| --- | --- | --- | --- |
| 1 | 7b031ec3 | 0 | 4 |
