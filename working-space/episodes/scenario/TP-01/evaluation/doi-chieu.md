# TP-01 – Đối chiếu với truyện, vòng 1

Kịch bản: 3ec17e20
Ngày: 2026-12-27

Bản đối chiếu: PDF mà research dẫn, tải bằng WebFetch (lệnh curl bị từ chối quyền). PDF có lỗi gõ và chưa so với sách in. "Truyện viết" dưới đây là theo bản PDF này.

`check_script.py`: 8 phần, 2700 tiếng, khoảng 12 phút, 0 lỗi.

## Lỗi đang mở

- [GÃY] phần 8, dòng 3 (c112, c114): "séc đầu nó thắng sáu một. Vua Xiêm thấy người mình thua, liền lôi bản đồ". Truyện (ch.20): sau séc đầu vua Xiêm chỉ lộ vẻ giận. Xuân thua séc hai 5–7. Đến séc ba, trọng tài hô 15–30, vua Xiêm thấy tài tử của mình nắm phần thua mới lôi bản đồ. Sửa: "séc đầu nó thắng sáu một, mặt vua Xiêm sầm lại. Séc hai nó thua. Sang séc ba, thấy người mình lại yếu thế, vua Xiêm liền lôi bản đồ đòi đất ra ngắm." Cách này cũng giúp "bảy đều" ở dòng 6 hết đột ngột.
- [GÃY] phần 3, dòng 10 (c038): "ông phán dây thép, cháu rể trong nhà Văn Minh". Truyện: ông phán là chồng cô Hoàng Hôn, chị của Tuyết (ch.9), tức con rể cụ Hồng (ch.8 "con rể cụ"). Ông chỉ tự nói "có họ với ông Văn Minh" (ch.5). Sửa: "ông phán dây thép, con rể cụ Hồng". Cùng câu: "kéo Xuân ra nói chuyện riêng" nên là "ghé tiệm nói nhỏ với Xuân", vì lúc đó Xuân đang trông tiệm một mình.
- [GÃY] phần 1, dòng 10, câu sau: "Tức là số thì đẹp, chỉ lỗi mỗi bản màu." Đùa vào màu tóc, là đùa ngoại hình (R7, "KHÔNG ĐƯỢC"). Câu "tóc không được đen" là của truyện, giữ được. Sửa: "Tức là số đẹp, nhưng chưa trọn gói." (Bản người nghe có tính đây là một chỗ cười; đổi câu vẫn giữ được nhịp.)
- [CỨNG] phần 1, dòng 10–11 (c009, c134): kể xem tướng trước, rồi "Ông còn đọc hẳn một câu: tiếng tăm rậy khắp giang sơn". Truyện (ch.1) đọc câu quẻ trước, xem tướng sau. Sửa: "Trước đó ông còn đọc hẳn một câu".
- [CỨNG] phần 2, dòng 8 (c024): "Rồi nó bắt đền: ông khen tương lai tôi khá lắm". Truyện (ch.2): Xuân kể khổ với viên quản ("Lão kêu tương lai con khá lắm…"), ông thầy cũng đáp viên quản. Sửa: "Rồi nó kể khổ với viên quản: lão khen tương lai con khá lắm…".
- [CỨNG] phần 6, dòng 10 (c095): câu đếm 1.872 lần "biết rồi" đặt sau cáo phó, phường kèn. Truyện (ch.15): đếm trong mấy ngày nhốn nháo, trước khi cụ tổ mất. Sửa: "Riêng mấy hôm cụ còn ốm, thằng bồi đã đếm được…".
- [CỨNG] phần 6, dòng 15 (c080): "nay cảm ơn rối rít". Truyện: cụ bà "cảm động hết sức" và nói "may mà ông Xuân đã nghĩ hộ tôi". Sửa: "nay cảm động hết sức".
- [CỨNG] phần 8, dòng 15–16 (c124, c126): tin Bắc đẩu kể trước lời cụ Hồng khen. Truyện (ch.20): cụ Hồng khen "thua một cách đắc thắng" với cụ bà trước, quan hầu báo tin sau, rồi cụ mới tuyên bố gả Tuyết. Sửa: đưa câu khen lên trước dòng 15.
- [CỨNG] phần 8, dòng 21 (c120, c138): "nó biết kể một trận thua thành một sự hy sinh". Truyện: ông bầu mào đầu và nhắc, Xuân nói theo (dòng 9–10 đã kể đúng). Sửa: "nó với ông bầu biết kể…".

## Đã soi, không tính lỗi

- Đám tang (phần 6): không có câu nào đùa trên cái chết, chỉ đùa hành vi người sống, đúng lựa chọn đã ghi trong `decision-log.md`.
- Hai câu "cái này mình không bịa" (phần 2 dòng 5, phần 8 dòng 18): chi tiết ngay đó đều có trong truyện.
- Các phép "mình tính ra" (9 xu, hai mươi lần, ba mươi ba lần) đúng và có nói dè.
- Có nêu tên Vũ Trọng Phụng. Không dùng bản dịch nào.
- Phần 5, dòng 16 (thành tình nhân với bà Phó): ch.13 đã có lời Xuân ám chỉ, giữ được.

## Đã đóng

(chưa có)

## Lịch sử

| Vòng | Mã kịch bản | Gãy | Cứng |
|---|---|---|---|
| 1 | 3ec17e20 | 3 | 6 |

Chưa qua cổng (R11.3 cần Gãy 0, Cứng tối đa 3).

## Đếm

Đếm theo cách chia câu và nhãn của `script-trace.md`; soi lại thì không đổi loại câu nào:

| Loại | Số câu |
|---|---|
| Theo truyện | 145 |
| Theo truyện có chêm đùa | 15 |
| Đùa thêm thuần | 2 |
| Câu chuyển | 13 |
| Ý kiến | 3 |
| Tổng | 178 |

- Số câu đùa (có chêm hoặc thuần): 17. Câu buồn cười vốn là của truyện không tính vào đây.
- Số câu đã mở lại bản gốc: khoảng 160 (145 + 15). So theo đoạn truyện, không dò từng chữ, và PDF không được đọc hết mọi trang; chi tiết nằm ở trang chưa đọc thì dựa vào research.
- Chương đọc trọn hoặc phần lớn: 1–8, 10, 12–15, 18–20. Chương đọc một phần: 9, 11, 16, 17.
