# TP-01 – Đối chiếu với truyện, vòng 3

Kịch bản: 1187a8bd
Ngày: 2026-12-27

Bản đối chiếu: PDF mà research dẫn, tải bằng WebFetch rồi đọc trực tiếp trang PDF. PDF có lỗi gõ và chưa so với sách in. "Truyện viết" dưới đây là theo bản PDF này.

`check_script.py`: 8 phần, 2783 tiếng, khoảng 12,3 phút, 0 lỗi, 1 chỗ nên xem (cả tập quá mức thường 1.800 đến 2.700, R12.1).

## Lỗi đang mở

Không có.

## Đã soi, không tính lỗi

- Phần 6, "Cụ bà vội van quan đốc cứu cụ tổ": khớp ch.14 (cụ bà "kêu van với Xuân" xin chạy chữa ngay). Dòng c074 trong research vẫn chưa ghi ý này, nên bổ sung để câu có mã đỡ đủ. Đây là thiếu ở research, kịch bản đúng.
- Phần 6, "Xuân đang được đà": khớp ch.14 ("sắp nguôi giận, đắc chí").
- Phần 6, "mấy hôm cụ tổ còn ốm... cụ Hồng nói": khớp ch.15.
- Phần 6, bộ Ngây thơ: truyện viết Tuyết mặc để thiên hạ biết mình "chưa đánh mất cả chữ trinh". "Thấy cô vẫn còn ngây thơ" là cách nói kín (R7), không đổi ý. "Đúng như tên bộ đồ" nghe ra là lời bình của người kể, không thành tình tiết.
- Phần 8, lời diễn thuyết: "ta đã hy sinh danh vọng riêng của ta, nhường giải để giữ hoà bình" là rút gọn đoạn diễn văn dài ở ch.20, đủ ý: hy sinh, danh vọng riêng, nhường giải, hoà bình. "Ta phải tránh cho mi nạn chiến tranh" gần nguyên văn. Lời ông bầu mào đầu cũng khớp.
- Phần 8, "Vạn tuế lần này không ai bị bắt": ch.20 không kể ai bị bắt, đám đông còn đứng "bùi ngùi và cảm động". Giữ được.
- Phần 8, "Người ta từng chê nó hạ lưu, giờ lại xin nó từ vựng": nghe ra là câu đùa. "Cái này mình không bịa" đứng ngay sau việc hội xin ghi mấy câu chửi, việc này có trong truyện (c129).
- Phần 4, lời ông phán dặn thêm: khớp c137.
- Phần 3, "rể nhà Văn Minh": ch.15 gọi cụ Hồng là "ông bố vợ" của ông phán. Bảng nhân vật và c038 trong research ghi "cháu rể cụ Hồng" là lệch (ông là cháu rể của cụ tổ); kịch bản không theo chỗ lệch đó.
- Đám tang (phần 6): không có câu nào đùa trên cái chết, chỉ đùa hành vi người sống, đúng `decision-log.md` mục 4.
- Hai câu "cái này mình không bịa" (phần 2, phần 8): chi tiết ngay đó có trong truyện.
- Các phép "mình tính ra" (9 xu, hai mươi lần, ba mươi ba lần) tính đúng và có nói là mình tính.
- Phần 8, "chung thủy" thay cho chữ trong truyện: đã chốt ở `decision-log.md` mục 10.
- Có nêu tên Vũ Trọng Phụng. Không dùng bản dịch nào. Không phải khung Kẻ xấu tự kể, không có người thật bị đặt lời.

## Đã đóng

- [GÃY] phần 8, thứ tự séc và lúc vua Xiêm lôi bản đồ: khớp ch.20.
- [GÃY] phần 3, quan hệ của ông phán và chỗ nói chuyện: nay là "rể nhà Văn Minh", "ghé tiệm nói nhỏ".
- [GÃY] phần 1, đùa vào màu tóc: nay là "số đẹp, nhưng chưa trọn gói".
- [CỨNG] phần 6, "Xuân đang giận": nay là "đang được đà".
- [CỨNG] phần 6, "Chắc lúc ấy ai cũng trông vào quan đốc": nay là "Cụ bà vội van quan đốc cứu cụ tổ".
- [CỨNG] phần 8, "cả gia tài của Xuân": nay là "số tiền trong người Xuân".
- [CỨNG] phần 1, thứ tự câu quẻ và xem tướng: đã thêm "Trước đó".
- [CỨNG] phần 2, Xuân "bắt đền" ông thầy: nay kể khổ với ông quản.
- [CỨNG] phần 6, thời điểm đếm 1.872 câu: đã thêm "mấy hôm cụ tổ còn ốm".
- [CỨNG] phần 6, "cảm ơn rối rít": nay là "cảm động hết sức".
- [CỨNG] phần 8, thứ tự lời khen của cụ Hồng và tin Bắc đẩu: đã đảo lại.
- [CỨNG] phần 8, "nó biết kể một trận thua": nay là "nó với ông bầu".

## Lịch sử

| Vòng | Mã kịch bản | Gãy | Cứng |
|---|---|---|---|
| 1 | 3ec17e20 | 3 | 6 |
| 2 | 833d560c | 0 | 3 |
| 3 | 1187a8bd | 0 | 0 |

## Đếm

Đếm theo dòng trong `script-trace.md`.

| Loại | Số câu |
|---|---|
| Theo truyện | 147 |
| Theo truyện có chêm đùa | 16 |
| Đùa thêm thuần | 2 |
| Câu chuyển | 12 |
| Ý kiến | 3 |
| Tổng | 180 |

- Số câu theo truyện (kể cả câu có chêm đùa): 163. Số câu đùa (chêm hoặc thuần): 18. Câu buồn cười vốn là của truyện không tính là câu đùa.
- Số câu đã mở lại bản gốc ở vòng này: khoảng 30, gồm các câu mới sửa ở phần 6 và phần 8 cùng những câu quanh đó (đọc đoạn cuối ch.14, phần lớn ch.15, đoạn trận đấu đến sau diễn văn ở ch.20).
- Các câu còn lại, kể cả câu mới sửa ở phần 2, 4, 5, 7, so với research và dựa vào lần dò bản gốc của hai vòng trước.
