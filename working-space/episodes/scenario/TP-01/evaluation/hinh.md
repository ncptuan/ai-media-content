# TP-01 – Duyệt chia cảnh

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
