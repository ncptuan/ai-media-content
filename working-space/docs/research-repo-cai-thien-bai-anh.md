# Repo nào giúp bài ảnh du lịch đẹp hơn?

Ngày: 30/12/2026. Dành cho dự án `personal-social-content` (AG-03 là bài của dự án đó, không phải của kênh Dart Media). Viết tiếp file `docs/planning/08-thu-vien-ngoai.md` bên đó.

## 1. Kết luận

**Có repo giúp được, nhưng nên sửa cách dàn trang trước, chưa cần cài gì.** Ba lỗi dễ thấy nhất của AG-03 đến từ luật dàn trang và khâu chọn ảnh của mình.

1. **Học trước:** [guizang-social-card-skill](https://github.com/op7418/guizang-social-card-skill), phần luật đặt chữ lên ảnh. Nó nói đúng lỗi của AG-03.
2. **Thử sau, nếu màu vẫn chưa ưng:** [lookroom](https://github.com/roydude/lookroom), để Claude chỉnh màu riêng cho từng ảnh.
3. **Không cần:** các mô hình AI chấm ảnh đẹp, và các bộ làm carousel chữ kiểu quảng cáo.

Đây là chẩn đoán của mình khi nhìn bài đã dựng. Bạn mới nói "chưa vừa ý", chưa nói chỗ nào, nên mục 5 có câu hỏi để kiểm lại.

## 2. AG-03 yếu ở đâu

| Thấy gì | Vì sao | Cần repo không? |
|---|---|---|
| Trời xám đen, nặng nề, trái với kiểu "Nắng gắt" | `make_post.py` luôn phủ dải đen (đậm nhất 82%) sau chữ. Đo 400 dòng trên cùng của ảnh 2: độ sáng từ 228 còn 117 | Không, sửa luật |
| Ba ảnh trông như một | Cùng khuôn: nhãn vàng, chữ trắng đậm, góc trên trái | Không, thêm 3–4 kiểu trang |
| Chữ ảnh 1 đè lên mái nhà, xuống dòng giữa câu ("Nghe / nói vậy") | Code chỉ biết "trên" hoặc "dưới", không biết chỗ nào trống | Không, sửa luật |
| Ảnh 3 bệt, thiếu nét | Ảnh gốc đã mềm: điểm nét 397, ảnh 2 là 1.955. Máy có số này nhưng không dùng để loại | Không, thêm mốc chặn |
| Mây mất lớp, ngả vàng | Kiểu màu cộng sáng và ấm như nhau cho mọi ảnh, trời nhiều mây bị đẩy gần trắng | Có thể |
| Ảnh 2 và 3 cùng một ý "bỏ lỡ" | Bài thiếu cú kết. Brief định kết bằng ảnh khác | Không, sửa bước viết |

**Đã thử nhanh:** bỏ dải đen, dùng chữ đen trên nền trời sáng. Ở ảnh 2 và 3, chữ đọc rõ (tương phản khoảng 16:1) và trời sáng trở lại. Ảnh 1 thì không: chữ nằm nửa trên mái tối, nửa trên trời sáng nên màu nào cũng khó đọc. Phải dời chữ xuống khoảng trời trống giữa mái và người.

## 3. Các repo đáng xem

Số sao và ngày cập nhật lấy từ GitHub ngày 30/12/2026. Mình đọc README và một số tài liệu, **chưa cài hay chạy repo nào**.

| Repo | Giúp gì | Vướng gì | Đề nghị |
|---|---|---|---|
| [guizang-social-card-skill](https://github.com/op7418/guizang-social-card-skill) · 8.704 sao · 10/2026 | Skill Claude làm bộ ảnh mạng xã hội kiểu tạp chí, 28 kiểu trang, có mục du lịch và bản đồ. Có luật tìm vùng trống, tránh chủ thể, hạn chế phủ tối | AGPL-3.0: chép code hay tài liệu vào repo công khai thì phần đó phải theo AGPL. Khung 3:4, mình dùng 4:5. Font chính cho tiếng Trung. README tự nhận không mạnh về màu phim | **Học ý, tự viết luật của mình** |
| [lookroom](https://github.com/roydude/lookroom) · 0 sao · 12/2026 | Claude viết công thức màu cho từng ảnh, code áp vào ảnh, không vẽ lại. Dùng được từ dòng lệnh, xuất được LUT (bảng màu) | Mới tạo 14/12/2026, chưa có ai kiểm chứng. MIT | **Thử trên máy**, chưa đưa vào workflow |
| [Fuji-Recipe-Converter](https://github.com/sadziu/Fuji-Recipe-Converter) · 41 sao · 10/2026 | Đổi công thức màu Fuji thành LUT, hợp với máy X-E4 của bạn | Chạy trên trình duyệt, nên làm LUT bằng tay một lần. LUT vẫn áp như nhau cho mọi ảnh. MIT | Dùng nếu muốn đổi hẳn kiểu màu |
| [pycubelut](https://github.com/yoonsikp/pycubelut) · 109 sao · 12/2026 | Áp file LUT vào ảnh bằng Python | Chỉ là công cụ áp. MIT | Đi kèm dòng trên |
| [instagram-carousel-skill](https://github.com/alandaitch/instagram-carousel-skill) · 21 sao · 09/2026 | 6 mẫu trang HTML, đúng cỡ 1080×1350 | Nhắm vào bài nhiều chữ theo chủ đề, cần thêm Open Carrusel để dựng. MIT | Chỉ xem mẫu |
| [Image-Adaptive-3DLUT](https://github.com/HuiZeng/Image-Adaptive-3DLUT) · 964 sao · 12/2023 | AI tự chọn bảng màu theo từng ảnh | Code cũ, phải cài PyTorch và biên dịch thêm. Khó giữ một kiểu màu cho cả kênh. Apache-2.0 | Để sau |

**Không dùng:**

- [aesthetic-predictor-v2-5](https://github.com/discus0434/aesthetic-predictor-v2-5) (AGPL) và [IQA-PyTorch](https://github.com/chaofengc/IQA-PyTorch) (chỉ cho phi thương mại): chấm ảnh đẹp. Mình đã có điểm nét và Claude xem ảnh.
- [spektrafilm](https://github.com/andreavolpato/spektrafilm) (GPL-3.0): giả lập phim rất kỹ, nhưng chưa phải chỗ đang yếu.
- [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN): làm nét bằng AI, có thể tự thêm chi tiết không có thật, trái luật "Thật" của kênh. Bỏ ảnh mềm tốt hơn.
- [lightroom-ai-bridge](https://github.com/aslanoov/lightroom-ai-bridge): cần Lightroom trên Mac, không chạy trên GitHub.

Phần video vẫn theo file 08: Remotion. Lần này mình không xét lại.

## 4. Nên làm gì

**Bước 1: sửa luật, không cài gì.**
- Bỏ dải đen mặc định. Claude chỉ ra vùng trống của ảnh, code đo độ sáng rồi chọn chữ đen hay trắng. Không vùng nào đọc được thì đưa chữ ra ngoài ảnh.
- Thêm kiểu trang: ảnh tràn không chữ, ảnh có viền sáng với chữ bên ngoài, hai ảnh ghép. Mỗi bài dùng ít nhất hai kiểu.
- Ngắt dòng theo câu.
- Chặn ảnh mềm. Mốc điểm nét phải thử trên cả chuyến, vì ảnh sương hay trời trống vốn điểm thấp.
- Ảnh cuối phải thêm điều mới, không lặp ý ảnh trước.
- Giảm sáng và ấm ở vùng trời để giữ mây.

**Bước 2: dựng lại AG-03**, đặt cạnh bản cũ để bạn chọn.

**Bước 3: chỉ khi màu vẫn chưa ưng**, thử lookroom trên 6 ảnh khác nhau (trời mây, nắng gắt, trong nhà, đồ ăn, đêm, có người) và so với kiểu "Nắng gắt" đã chỉnh.

## 5. Cần bạn trả lời

Nhìn AG-03, điều nào làm bạn chưa ưng nhất?

1. **Hình:** màu, dải tối, kiểu chữ. Làm theo mục 4.
2. **Chuyện:** không buồn cười, xem xong không có gì. Khi đó sửa bước chọn ý và viết trước, không repo nào ở trên giúp được.
3. **Định dạng:** ảnh tĩnh kém hấp dẫn. Khi đó nên làm phần video, vì chuyến này có 73 clip chưa dùng.
