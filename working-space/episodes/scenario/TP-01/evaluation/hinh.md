# TP-01 – Duyệt chia cảnh

## Vòng 2: khung dọc cho TikTok (27/12/2026)

Theo yêu cầu của chủ kênh: cảnh nào của cả 8 phần cũng phải có khung dọc trọn vẹn, chừa dải trên cùng cho "Phần N/8", khung ngang giữ nguyên nếu không cần sửa. **Chưa có giọng:** mọi giây là ước lượng.

### Kết quả kiểm

- 171/171 cảnh trong 8 `canh.js` có khai bố cục dọc (`doc:`).
- `kiem` ngang và `kiem --doc --phan "Phần N/8"`, cả 8 phần, chạy lại sau khi sửa: 0 lỗi, 0 chỗ nên nhìn lại.
- Đã xem bảng ảnh dọc cả 8 phần (2 giây một ảnh). Ngoài chỗ sửa dưới đây, dải "Phần N/8" thoáng ở các ảnh đã xem.
- Bảng ảnh ngang đã xuất nhưng vòng này không xem lại. Mọi chỗ sửa đều chỉ đổi nhánh khung dọc.

### Đã sửa (chỉ khung dọc)

| Phần, giây | Lỗi | Sửa |
|---|---|---|
| 1, khoảng 77 | Đầu hai danh thủ trong bong bóng mơ che mất chữ "Chim", "Giao" | Đưa hai tên lên cao |
| 2, khoảng 29 | Song sắt sập từ trên xuống, quét qua chữ "Phần 2/8" | Khung dọc cho sập từ thấp hơn |
| 6, khoảng 51 | Thẻ đếm "… câu" đè đỉnh đầu thằng bồi | Đưa thẻ lên |
| 8, khoảng 83 | Tờ nghị định chạm tóc Văn Minh | Đưa tờ giấy lên |

### Nhân vật có đổi dáng giữa các phần không

Trên ảnh dọc không thấy nhân vật có tên nào đổi tóc, màu da hay dáng ngoài ý muốn. Xuân đổi đồ theo `hinh/bang_hinh.md` (cả đoạn hồi ức ở phần 4 và 8). Chỗ dễ thấy lạ vẫn là phần 5 cuối (đồ quần vợt), phần 6 (Âu phục), phần 7 (đồ quần vợt).

**Một chỗ ngược lại, hai vai cùng một dáng:** người áo tím đeo kính, có ria (`HOI_VIEN`, người của Hội Khai trí Tiến đức ở phần 8) còn được dùng làm người qua đường ở phần 6 (câu 7–8) và người đi đồn ở phần 7. Người xem có thể tưởng ông này có mặt từ trước. Chưa sửa vì phải đổi cả khung ngang, ngoài yêu cầu lần này.

### Còn lại

- **Chuyển cảnh ở khung dọc (lỗi công cụ, `tools/render/toon/trang.js`):** trong 0,3 giây chuyển cảnh, nền và đồ của cảnh mới tràn sang cảnh cũ (thấy ở phần 1 giây 23, phần 2 giây 29). Ngoài phạm vi bước này.
- Phần 4: quạt trần vẽ nhạt nằm sau vài dòng chữ ("bố của Văn Minh", "Xuân hứa làm"). Vẫn đọc được.
- Phần 5 giây 7: đuôi bong bóng nghĩ chạm tóc Xuân. Phần 8 giây 91: cuốn tự điển chạm nhẹ mũ Xuân. Không che mặt.
- Cảnh ngắn hơn 2 giây và chỗ chỉ thoáng qua giữa hai ảnh có thể còn sót. `kiem` không bắt được chữ đè người.
- Âm thanh chưa nghe được vì chưa có giọng.

## Vòng 1 (trước khi mọi cảnh có khung dọc; phần nói về Shorts và khung dọc đã cũ)

27/12/2026. Cả 8 phần. **Chưa có giọng:** mọi giây dưới đây và mọi mốc hình, tiếng là ước lượng, phải xem lại sau khi thu.

## Kết quả máy kiểm

- `kiem` khung ngang, 8 phần: 0 lỗi, 0 chỗ nên nhìn lại.
- `kiem --doc`: phần 2 (cả phần) và phần 8 (khúc 9,4–63,83 giây): 0 lỗi.
- `kiem --doc` phần 5 chạy cả phần: 16 lỗi "tràn ra ngoài khung hình", đều từ giây 43 trở đi, ngoài khúc Shorts (câu 1–10, chỉ phần này có bố cục dọc). Đã xem ảnh dọc giây 0–38 của phần 5.

## Đã sửa

| Phần, giây | Lỗi | Sửa |
|---|---|---|
| 1 (0–13), 7 (khoảng 55–80), 8 | Mũ trắng che gần hết tóc đỏ của Xuân | `hinh/nhan_vat.js`: `mu_trang` đội lui lên 30. Hải và Thụ đội cùng kiểu, lộ tóc đen |
| 3 (giây 45), 6 (đầu, khoảng 15–25, 55), 7 (khoảng 80) | Tuyết, vợ ông thợ may, vợ ông phán cùng kiểu tóc | Vợ ông thợ may búi trên đỉnh đầu (`bui_cao`), vợ ông phán tóc tết (`tet`); sửa `bang_hinh.md` |
| 1, giây 71 | Chữ đỏ "phạm vi hiện tại: sân banh" đè tóc Xuân | Đưa chữ lên |
| 2, giây 17 | "chạy KPI" đè mũ viên quản | Dời chữ sang trái |
| 3, giây 1–5 | "vợ chồng Văn Minh", "dì: bà Phó Đoan" đè tóc | Đưa chữ lên |
| 5, giây 7–10 | "quan đốc Xuân" đè tóc Xuân | Dời chữ sang trái |
| 5, giây 33 | "…mùi thuốc?" đè tóc Xuân | Đưa chữ lên |
| 6, giây 1 | "người ta chê:" đè búi tóc mới | Đưa chữ lên |
| 7, giây 15 | Biển "HY VỌNG BẮC KỲ" đè tóc Xuân | Thu thấp biển, đưa lên |
| 8, giây 117 | "ai kéo cũng được lợi" chạm mũ Xuân | Đưa chữ lên |
| 8, khoảng 39–67 | Đám đông che gần hết xe hơi | Hạ đám đông 70 px (chỉ trong `section_08/canh.js`) |
| 2, giây 0 | Tiếng "sắt" đè đúng chữ gây cười "quay xe" | `am.json`: dời sang chữ "đi tìm", giảm còn 0,35 |

## Nhân vật có đổi dáng giữa các phần không

Không thấy ai đổi tóc, màu da hay dáng người ngoài ý muốn. Xuân, bà Phó, Văn Minh, bà Văn Minh, cụ Hồng, cụ tổ, ông phán, thầy số, hai cảnh sát giữ nguyên qua các phần.

Đổi đồ có chủ ý: Xuân (tuổi thơ → áo cộc tay → Âu phục → đồ quần vợt → mũ quần trắng), Tuyết mặc bộ "Ngây thơ" ở đám tang.

Một chỗ chủ kênh có thể thấy lạ: cuối phần 5 Xuân mặc đồ quần vợt (đã là giáo sư), sang phần 6 lại mặc Âu phục, sang phần 7 lại đồ quần vợt. Đúng theo `bang_hinh.md`, giữ nguyên.

## Còn lại

- **Phần dọc, chuyển cảnh (lỗi của công cụ):** ở khung dọc, trong 0,3 giây chuyển cảnh, đồ vật của cảnh mới tràn ra ngoài tờ giấy và đè lên cảnh cũ. Thấy ở phần 2 giây 35 (cửa sổ che mặt viên quản). Sửa ở `tools/render/toon/trang.js`, ngoài phạm vi bước này. Nên sửa trước khi làm Shorts.
- Phần 8 khung dọc, đầu khúc Shorts: vợt của Xuân che một phần bảng tỉ số.
- `kiem` không bắt được chữ đè người. Đã soi bằng bảng ảnh 2 giây một ảnh nên chỗ chỉ thoáng qua giữa hai ảnh có thể còn sót.
- Các chỗ yếu người chia cảnh đã ghi trong `plan.md` (cảnh cụ tổ ngã, xe sư nhỏ, vài đoạn chủ yếu là thẻ chữ) vẫn còn.
- Âm thanh chưa nghe được: nhạc tắt và tiếng động phải nghe lại sau khi thu giọng. Nhiều tiếng động đặt đúng chữ đầu của cụm gây chú ý.

## Cần chủ kênh quyết

1. Mũ trắng đội lui và hai kiểu tóc mới: xem khi duyệt hình.
2. `shorts.json`: khúc "Được lệnh phải thua" dừng ở câu 18 nhưng "vi_sao" ghi kết bằng tiếng hô (câu 19–20). Khúc "Thơ thuốc cảm" ghi `den_cau` 10, trong khi nhật ký chia cảnh ghi "vi_sao" kết ở câu 9. Chưa sửa.
3. Phần 6, đám tang: chữ đỏ "quay xe cực gắt" nhắm vào việc cụ bà đổi thái độ, không nhắm vào người chết. Giữ nguyên; bỏ nếu thấy chạm R7.
