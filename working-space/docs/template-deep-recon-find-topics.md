# Mẫu gọi bmad-deep-recon để tìm chủ đề cho kênh bình luận

> Mẫu này của hướng bình luận đang tạm hoãn. Kênh kể chuyện hài tìm tập bằng skill `channel-find-episodes`.

Viết cho: chủ kênh, dùng lại mỗi đợt tìm chủ đề. Ngày lập: 2026-12-22.

## 1. Cách workflow hiểu yêu cầu

`bmad-deep-recon` chọn kiểu nghiên cứu từ câu bạn gõ, rồi chạy theo "gói" của kiểu đó. Để tìm chủ đề, câu gõ nên làm cho nó hiểu ba điều:

| Điều cần nói rõ | Vì sao | Từ khoá nên có trong câu |
|---|---|---|
| **Quyết định bạn đang cần** là "chọn chủ đề nào làm tập tiếp theo" | Deep recon luôn phục vụ một quyết định. Nói ra thì nó dùng chế độ **select** (chọn giữa các ứng viên): lọc bằng tiêu chí, chấm điểm, nêu phương án thứ hai và lập luận phản đối | "chọn", "xếp hạng", "select" |
| **Người ta đang bàn gì** (không phải "sự thật là gì") | Đây là nghiên cứu tiếng nói công chúng, gần với kiểu `user-voice`: đọc diễn đàn, bình luận, tìm điều khiến người ta tranh cãi | "người dùng nói gì", "đang bàn", "user voice" |
| **Chạy ngay hay chỉ soạn prompt** | Hỏi để chọn **Run** (chạy tìm web ngay) hay **Draft** (soạn prompt để bạn dán vào ChatGPT, Gemini, Perplexity) | "chạy luôn" hoặc "soạn prompt" |

Hai lưu ý để kết quả đáng tin:
- **Quy tắc "tường lửa":** deep recon không coi tài liệu của repo (luật kênh, kế hoạch) là bằng chứng, chỉ dùng để quyết định hỏi gì. Vì vậy **tiêu chí của kênh phải được viết thẳng vào câu gõ** (mục 3), nó sẽ không tự đọc từ `channel-rules.md`.
- **Có chỗ nó không đọc được:** Facebook, TikTok và nhóm kín thường đòi đăng nhập hoặc chặn truy cập. Nó phải ghi là "không đọc được", không được bịa. Nguồn dễ đọc hơn: Google Trends, mục đọc nhiều của báo, Voz, Tinh tế, Reddit, YouTube (tiêu đề và số lượt xem). Nếu bạn có thể dán thêm ảnh chụp hoặc link bài đang hot trên Facebook/TikTok thì đưa vào mục 3.

## 2. Câu gõ ngắn (dùng khi vội)

```
/bmad-deep-recon  Chạy luôn (Run), kiểu user-voice, chế độ select.
Quyết định: chọn 5 chủ đề xã hội đang được người Việt quan tâm nhất tuần này để làm video bình luận có dẫn chứng.
Mảng: việc làm và công nghệ, tiền bạc và giá cả.
Chỉ lấy chủ đề có tín hiệu trong 14 ngày gần nhất, có hai phía tranh luận thật, có số liệu kiểm chứng được.
Mỗi ứng viên kèm link và ngày của bằng chứng đang hot. Nguồn nào không đọc được thì nói rõ.
```

## 3. Mẫu đầy đủ (sao chép, điền các chỗ trong `[ ]`)

```
/bmad-deep-recon

DỊCH VỤ: Run (chạy tìm web ngay trong phiên này).
KIỂU: user-voice (người ta đang nói gì) + chế độ select (chọn giữa các ứng viên).
THƯ MỤC KẾT QUẢ: working-space/channel_planning/topic-scan/[YYYY-MM-DD]-[mảng]/

1. QUYẾT ĐỊNH
Mình cần chọn [số] chủ đề để làm video bình luận cho kênh. Kênh phân tích một luận điểm đang
viral bằng số liệu và lịch sử, rồi nêu lập trường "theo mình". Kết quả là bảng xếp hạng để mình chọn,
không phải bài tổng hợp.

2. PHẠM VI
- Thị trường: người xem Việt Nam, tiếng Việt. [Có/không] tham khảo thêm tranh luận quốc tế khi chủ đề toàn cầu.
- Mảng ưu tiên: [việc làm và công nghệ / tiền bạc, giá cả, nhà ở / giáo dục và bằng cấp / ...]
- Khoảng thời gian tín hiệu: [14] ngày gần nhất. Tín hiệu cũ hơn chỉ tính nếu chủ đề còn được bàn lại.
- Loại bỏ: [chính trị đảng phái, tôn giáo, chữa bệnh y tế, vụ án đang điều tra, đời tư cá nhân,
  chủ đề đã làm: ...]

3. TIÊU CHÍ BẮT BUỘC (cổng: thiếu một điều là loại)
a. Có tín hiệu quan tâm cụ thể và kiểm tra được: link kèm ngày (bài nhiều bình luận, chủ đề tăng trên
   Google Trends, tiêu đề đọc nhiều, video nhiều lượt xem).
b. Có hai phía thật sự: người tử tế đứng cả hai bên. Không lấy chuyện đúng sai đã rõ hoặc tin đồn.
c. Có dẫn chứng kiểm chứng được: số liệu công khai, nghiên cứu, tiền lệ. Chỉ có ý kiến thì loại.
d. Không nhắm vào một cá nhân bình thường. Người của công chúng chỉ tính khi chủ đề là phát ngôn công khai.
e. Chưa quá bão hoà: ghi rõ các video đã có về chủ đề và điều mình có thể thêm.

4. TIÊU CHÍ CHẤM (trọng số, cộng tối đa 20; bạn có thể đổi)
- Độ nóng và độ dai (1-5): đang hot, và còn bàn được trong ít nhất [4] tuần.
- Độ tranh luận (1-5): mức độ chia phe thật.
- Độ chắc của dẫn chứng (1-5): có nguồn mạnh, tránh nguồn đơn lẻ.
- Góc nhìn mới (1-5): mình nói được điều chưa có nhiều người nói.

5. NGUỒN NÊN QUÉT
Google Trends Việt Nam; mục đọc nhiều của VnExpress, Tuổi Trẻ, Thanh Niên, Dân Trí; Voz và Tinh tế;
Reddit (r/vietnam và các mục liên quan); YouTube/TikTok (tiêu đề, số lượt xem, bình luận nổi bật
nếu đọc được); [thêm nguồn khác]. Nguồn không đọc được thì ghi rõ, không suy đoán nội dung.

6. ĐẦU RA MONG MUỐN
Một bảng, mỗi dòng một ứng viên, gồm các cột:
- Chủ đề (một câu, dạng luận điểm đang lan truyền, ví dụ "AI sẽ thay thế con người")
- Mảng
- Bằng chứng đang hot (link, ngày, loại tín hiệu)
- Hai phía tranh luận (một câu mỗi phía, phía mạnh nhất)
- Dẫn chứng có thể dùng (số liệu/nghiên cứu/tiền lệ kèm nguồn)
- Điểm yếu hoặc rủi ro (nhạy cảm, dẫn chứng mỏng, đã bão hoà)
- Điểm theo mục 4 và tổng
Sau bảng: top [5] có lý do, ứng viên thứ hai và điều kiện để nó thắng, các ứng viên đã loại và lý do,
và danh sách những gì không đọc được hoặc chưa kiểm chứng.

7. KHÔNG LÀM
Không đưa lập trường thay mình. Không kết luận từ trí nhớ: mọi con số phải kèm nguồn đã mở trong lần chạy này.
```

## 4. Ví dụ đã điền (cho đợt đầu)

```
/bmad-deep-recon

DỊCH VỤ: Run. KIỂU: user-voice + select.
THƯ MỤC KẾT QUẢ: working-space/channel_planning/topic-scan/2026-12-23-viec-lam-tien-bac/

1. QUYẾT ĐỊNH: chọn 5 chủ đề cho 5 video đầu của kênh bình luận có dẫn chứng.
2. PHẠM VI: người xem Việt Nam; mảng việc làm và công nghệ, tiền bạc và giá cả; tín hiệu 14 ngày
   gần nhất; loại bỏ chính trị đảng phái, tôn giáo, y tế chữa bệnh, vụ án đang điều tra, đời tư.
3-7. như mẫu, trọng số mặc định.
Gợi ý ứng viên mình đã nghĩ tới (kiểm chứng, đừng mặc định chọn): "AI sẽ thay thế con người".
```

Nên cho nó một ứng viên có sẵn như vậy: nó sẽ kiểm tra ứng viên đó theo cùng tiêu chí, nhờ đó bạn biết tiêu chí có hợp lý không.

## 5. Sau khi chạy xong

1. Mở file kết quả trong thư mục đã đặt. Đọc mục "không đọc được hoặc chưa kiểm chứng" **trước**.
2. Bấm vào vài link bằng chứng đang hot để xác nhận tín hiệu là thật (làm tay 2-3 link).
3. Chuyển các ứng viên bạn muốn giữ vào bảng planning bằng skill xếp hạng (sau khi sửa: `trend-to-planning`, xem kế hoạch giai đoạn 3 trong [trending-channel-assessment.md](trending-channel-assessment.md)). Cho mỗi ứng viên một ID và cột **hạn dùng**.
4. Với ứng viên được chọn, chạy research riêng (bước hồ sơ luận điểm), không dùng lại kết quả quét này làm nguồn kịch bản: quét chỉ để chọn đề, chưa đủ chặt để làm claim.

## 6. Mẹo

- **Đợt đầu** chạy mức nhanh; thấy tiêu chí hợp thì mới nâng độ sâu. Deep recon có "núm" điều chỉnh mức kỹ, mặc định đã là nhanh.
- **Hỏi lại mỗi tuần:** đổi mục "khoảng thời gian" và "chủ đề đã làm" rồi chạy lại; cùng một mẫu, không viết lại.
- **Muốn tự chạy trên ChatGPT, Gemini, Perplexity:** gõ như mẫu nhưng đổi dòng đầu thành `DỊCH VỤ: Draft`. Nó soạn sẵn prompt tối ưu để bạn dán, rồi bạn đưa báo cáo về và gõ `process this research report` để nó rút gọn kèm trích dẫn.
- **Chưa có lập trường** về chủ đề nào thì đừng ép: cột "hai phía" là để bạn đọc rồi mới chọn phe.
- **Muốn ý tưởng thô trước** (chưa biết mảng nào): dùng `bmad-forge-idea` hoặc `bmad-brainstorming` để nghĩ, rồi mới chạy deep recon; deep recon tốn lượt chạy nên dành cho lúc đã có hướng.
