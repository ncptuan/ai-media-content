# Thư viện hình ảnh: Lemo-Opuscar giúp được gì

Ghi ngày 26/12/2026, sau khi đọc tài liệu và mã trong `~/lemo-opuscar` (commit `439b98a`, trùng bản ghim ở [lemo.pin](../../../tools/ci/lemo.pin)). Đã vẽ thử một khung hình tĩnh cùng ngày: [khung-thu-2.jpg](../../../episodes/scenario/TP-02/hinh-thu/khung-thu-2.jpg), chủ kênh đã duyệt làm kiểu hình cho cả 8 tập. Chưa thử chuyển động.

## Kết luận

**Dùng tiếp Lemo-Opuscar.** Repo đang dùng nó để dựng hình và ghép tiếng. Thư viện không có sẵn nhân vật của kênh, nhưng có sẵn bộ vẽ để làm ra nhân vật.

**Đề nghị:** giữ giấy và nét mực hiện có của kênh, thêm bộ vẽ nhân vật của phong cách Sci-Fi Sitcom Toon. Chỉ mượn mã vẽ; không dùng nhân vật, bảng màu hay cổng dịch chuyển của phim mẫu.

## Phần nào lấy từ đâu

| Phần | Lấy từ | Tình trạng |
|---|---|---|
| Dựng từng khung hình, ghép tiếng, chỉnh âm lượng | Lemo-Opuscar, `core/render/` | Repo đang dùng |
| Khung ngang 1920×1080 | Mặc định của Lemo-Opuscar | Trang dựng của repo còn là khung dọc, phải làm trang ngang |
| Giấy, nét mực, chữ viết tay, đồ vật đơn giản | [page.html](../../../tools/render/page.html) của repo | Có sẵn |
| Mắt, miệng, bàn tay, tay chân mềm, nét rung nhẹ | `styles/scifi-toon/demo/toon.js` và `chars.js` | Có sẵn, phải chuyển sang trang của mình |
| Nhép miệng theo giọng | Không làm | Chủ kênh chọn chỉ kể trên hình, nhân vật không nói (26/12/2026). Nếu sau này cần: `styles/scifi-toon/demo/voice.py` |
| Nhân vật và bối cảnh từng truyện | Tự vẽ bằng mã, mỗi tập một ít | Chưa có |

## Các phong cách đã xem

Thư viện có 99 phong cách. Đã xem ảnh mẫu của 9 phong cách gần nhất; bảng này là những cái đáng cân nhắc.

| Phong cách | Hợp ở đâu | Vướng ở đâu |
|---|---|---|
| **Sci-Fi Sitcom Toon** (chọn làm nền) | Hài bằng nét mặt và khoảng lặng; toàn bộ vẽ bằng mã | Màu sắc rực, xa nét mực của kênh, nên chỉ lấy bộ vẽ |
| Comic History Cartoon | Gần chủ đề nhất: rối giấy cãi nhau, giọng kể hài | Bắt buộc có công cụ tạo ảnh để vẽ nhân vật. Máy này không có Codex CLI |
| Marker on Paper | Nền giấy, nét bút gần kênh nhất | Người que không nét mặt; màu đỏ mang nghĩa khác |
| Stick-figure Explainer | Dáng người chuyển động mượt | Quy định không vẽ mặt, nên khó diễn hài |
| Mid-century Cartoon | Nhân vật gọn, dễ nhìn | Hợp hướng dẫn sản phẩm hơn kể chuyện |

## Giấy phép

Theo file `LICENSE` của thư viện:

- **Phim làm ra là của mình**, kể cả phim kiếm tiền, và không bắt buộc ghi công.
- **Mã theo giấy phép MIT.** Chép `toon.js` hay `chars.js` vào repo thì phải giữ kèm dòng bản quyền và nội dung giấy phép.
- **Tài liệu (`STYLE.md`...) thì khác:** được đọc và sửa để làm phim của mình, không được chia sẻ lại hay bán. Đừng chép vào repo công khai.
- **Font, nhạc, mẫu tiếng của bên thứ ba** giữ giấy phép riêng; dùng cái nào thì ghi vào `CREDITS`.

## Phải thử khi bắt đầu dựng

1. Một khung hình tĩnh trên nền giấy: đã vẽ, đã duyệt. Người kể không có hình (chủ kênh bỏ sau khung thử 1).
2. Nét mặt của nhân vật: đã có 8 kiểu trong [công cụ dựng](../../../tools/render/toon/readme.md).
3. Giọng kể chạy trên hình: đã dựng đoạn mẫu 32 giây ngày 27/12/2026, chờ chủ kênh xem có đủ sinh động không.
4. Font chữ đủ dấu tiếng Việt: dùng Patrick Hand, đã hiện đúng dấu trong đoạn mẫu. Font đi kèm phim mẫu là bản cắt chỉ có chữ Latin cơ bản, nên không dùng lại.
