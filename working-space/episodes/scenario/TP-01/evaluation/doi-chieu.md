# TP-01 – Đối chiếu với truyện, vòng 2

Kịch bản: 833d560c
Ngày: 2026-12-27

Bản đối chiếu: PDF mà research dẫn, tải bằng WebFetch và đọc trực tiếp trang PDF. PDF có lỗi gõ và chưa so với sách in. "Truyện viết" dưới đây là theo bản PDF này.

`check_script.py`: 8 phần, 2732 tiếng, khoảng 12,1 phút, 0 lỗi, 1 chỗ nên xem (cả tập quá mức thường 1.800 đến 2.700, R12.1; lý do đã ghi ở `decision-log.md` mục 17).

## Lỗi đang mở

- [CỨNG] phần 6, dòng 3 (c073): "Xuân đang giận, lại nhớ món tiền thuê". Truyện (ch.14): lúc vợ chồng ông phán vào, Xuân "sắp nguôi giận, đắc chí"; thấy họ thì nó chợt nghĩ đến năm đồng. Sửa: "Xuân đang được đà, lại nhớ món tiền thuê".
- [CỨNG] phần 6, dòng 5 (c074): "Chắc lúc ấy ai cũng trông vào quan đốc". Đây là việc có trong truyện mà lại nói như đoán. Truyện (ch.14): cụ bà "kêu van với Xuân" xin chạy chữa ngay, nhiều người nói giúp. Sửa: "Cả nhà quay sang van quan đốc cứu cụ." (research c074 chưa ghi ý này, nên bổ sung).
- [CỨNG] phần 8, dòng 2 (c012, c092): "ba mươi ba lần cả gia tài của Xuân hôm vào bóp". Truyện không nói Xuân ngoài mấy xu đó không còn gì; research c012 ghi rõ điểm này. Sửa: "ba mươi ba lần số tiền trong người Xuân hôm vào bóp".

## Đã soi, không tính lỗi

- Phần 8, "Vạn tuế lần này không ai bị bắt": ch.20 không kể ai bị bắt; đám đông hô xong còn đứng "bùi ngùi và cảm động". Giữ được.
- Phần 3, "rể nhà Văn Minh": đúng. Ch.15 gọi cụ Hồng là "ông bố vợ" của ông phán. Bảng nhân vật và c038 trong research ghi "cháu rể cụ Hồng" là lệch (ông là cháu rể của cụ tổ); kịch bản không theo chỗ lệch đó.
- Phần 3, chữ A và chữ U trên biển hiệu: khớp ch.4.
- Đám tang (phần 6): không có câu nào đùa trên cái chết, chỉ đùa hành vi người sống, đúng `decision-log.md` mục 4.
- Hai câu "cái này mình không bịa" (phần 2 dòng 5, phần 8 dòng 18): chi tiết ngay đó có trong truyện. Câu ở phần 8 đã dò lại ch.20.
- Các phép "mình tính ra" (9 xu, hai mươi lần, ba mươi ba lần) tính đúng và có nói là mình tính.
- Phần 8, "chung thủy" thay cho chữ trong truyện: đã chốt ở `decision-log.md` mục 10, không đổi ý câu chúc.
- Có nêu tên Vũ Trọng Phụng. Không dùng bản dịch nào. Người kể không phải khung Kẻ xấu tự kể, không có người thật bị đặt lời.

## Đã đóng

- [GÃY] phần 8, thứ tự séc và lúc vua Xiêm lôi bản đồ: đã kể đủ séc hai, séc ba; khớp ch.20.
- [GÃY] phần 3, quan hệ của ông phán và chỗ nói chuyện: nay là "rể nhà Văn Minh", "ghé tiệm nói nhỏ".
- [GÃY] phần 1, đùa vào màu tóc: nay là "số đẹp, nhưng chưa trọn gói".
- [CỨNG] phần 1, thứ tự câu quẻ và xem tướng: đã thêm "Trước đó".
- [CỨNG] phần 2, Xuân "bắt đền" ông thầy: nay kể khổ với ông quản.
- [CỨNG] phần 6, thời điểm đếm 1.872 câu: đã thêm "mấy hôm cụ còn ốm".
- [CỨNG] phần 6, "cảm ơn rối rít": nay là "cảm động hết sức".
- [CỨNG] phần 8, thứ tự lời khen của cụ Hồng và tin Bắc đẩu: đã đảo lại.
- [CỨNG] phần 8, "nó biết kể một trận thua": nay là "nó với ông bầu".

## Lịch sử

| Vòng | Mã kịch bản | Gãy | Cứng |
|---|---|---|---|
| 1 | 3ec17e20 | 3 | 6 |
| 2 | 833d560c | 0 | 3 |

Phần đối chiếu với truyện nằm trong mức qua cổng (R11.3: Gãy 0, Cứng tối đa 3). Cổng chung còn tính cả bài chấm khác.

## Đếm

Đếm theo dòng trong `script-trace.md`. Một câu đổi loại: phần 6 câu "Chắc lúc ấy ai cũng trông vào quan đốc", người viết ghi là đoán, đối chiếu thì là theo truyện.

| Loại | Số câu |
|---|---|
| Theo truyện | 146 |
| Theo truyện có chêm đùa | 14 |
| Đùa thêm thuần | 2 |
| Câu chuyển | 12 |
| Ý kiến | 3 |
| Tổng | 177 |

- Số câu theo truyện (kể cả câu có chêm đùa): 160. Số câu đùa (chêm hoặc thuần): 16. Câu buồn cười vốn là của truyện không tính là câu đùa.
- Số câu đã mở lại bản gốc ở vòng này: khoảng 65, chủ yếu phần 6, phần 8, đầu phần 7 và các câu mới sửa. Đã đọc ch.14, ch.15, ch.20 và một phần ch.4, ch.16.
- Các câu còn lại không đổi so với vòng 1, lần này chỉ so với research và dựa vào lần dò của vòng 1.
