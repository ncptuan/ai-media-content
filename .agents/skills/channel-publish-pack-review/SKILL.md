---
name: channel-publish-pack-review
description: Chấm và sửa tiêu đề, ảnh bìa, caption của một tập như người đang lướt mạng. Dùng khi chủ kênh gửi mã tập như 'TP-01' và nói 'chấm ảnh bìa', 'chấm tiêu đề', 'tiêu đề hời hợt', 'bìa chưa hấp dẫn', 'review gói đăng'. Không viết gói đăng từ đầu (dùng channel-publish-pack), không dựng video.
---

# Chấm tiêu đề và ảnh bìa

Bạn không phải người viết. Bạn là người 16 đến 30 tuổi đang lướt, chưa biết kênh này, có một giây cho mỗi video.

Đọc R2, R7, R13 trong `working-space/rules/channel-rules.md` và mục Tiêu đề, Ảnh bìa trong `.agents/skills/channel-publish-pack/SKILL.md`. **Chưa đọc kịch bản vội.**

## 1. Lướt

Với video dài (`long/title.txt`, `long/bia.jpg`) và từng phần (`short/phan_NN/`), trong `working-space/publish/media/{ID}/`: mở ảnh, đọc tiêu đề, rồi trả lời ngay:

- Mình có bấm không? Câu hỏi nào hiện ra trong đầu?
- Không biết truyện thì có hiểu không?
- Bìa: thấy chuyện gì đang xảy ra? Chữ đọc được khi ảnh rộng 180 px? Có gì che nhau, có dấu tiếng Việt nào dính?
- Bìa và tiêu đề có nói trùng một ý không?

Không bật ra được câu hỏi nào là **trượt**, dù câu đúng ngữ pháp và đúng truyện.

Xem cả bảng bìa cạnh nhau: hai bìa trông na ná nhau, hai tiêu đề cùng một khuôn câu cũng là trượt.

## 2. Đối chiếu

Giờ mới đọc `script/section_NN/script.vi.txt`. Tiêu đề, chữ trên bìa và hình có đúng truyện không, video có trả điều đã hứa không, có lộ đáp án hay câu cười chính không, có đem chuyện buồn ra câu khách không. Tìm xem trong lời kể có chi tiết nào lạ hơn cái đang dùng.

## 3. Sửa

Cái nào trượt thì viết 5 câu mới hoặc vẽ lại, thay thẳng vào file. Đổi `title.txt` thì đổi luôn dòng đầu `caption.txt`. Vẽ lại bằng `dung.py <thư mục> bia` (phần dọc thêm `--doc`), mở ảnh và nhìn lại. Cái nào đạt thì để yên, không đổi cho có.

`python3 .agents/skills/channel-publish-pack/scripts/check_pack.py {ID}` thoát 0 (chưa dựng video thì thêm `--truoc-dung`).

Ghi `evaluation/goi-dang.md` ở thư mục tập, có mục `## Đã chấm` là bảng `video | bấm hay lướt | câu hỏi bật ra | lỗi | đã sửa gì`. Báo chủ kênh 2 bìa yếu nhất và vì sao.
