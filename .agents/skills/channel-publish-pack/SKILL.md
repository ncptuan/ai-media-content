---
name: channel-publish-pack
description: Làm gói đăng của một tập, gồm tiêu đề, mô tả, ảnh bìa vẽ tay cho YouTube và caption TikTok của từng phần. Dùng khi chủ kênh gửi mã tập như 'TP-01' và nói 'chuẩn bị đăng', 'làm ảnh bìa', 'viết tiêu đề và mô tả', 'gói đăng'. Không dựng video. Không bao giờ tự đăng.
---

# Gói đăng

Kết quả nằm trong `working-space/publish/media/{ID}/`: `long/title.txt`, `long/description.txt`, `bia/bia.js`, `bia/bia.jpg`, `tiktok/phan_NN/caption.txt`, `README.md`.

Đọc R1.4, R2, R8.2, R9 trong `working-space/rules/channel-rules.md`, `outline.md`, các `script.vi.txt`, `long/moc.json` nếu đã dựng, research (tác giả, bản đã theo), `CREDITS.md` ở gốc repo.

## Tiêu đề

Viết 8 câu, chọn 1, ghi 2 câu dự phòng vào `README.md`. 20 đến 70 ký tự. Có tên truyện hoặc nhân vật mà ai cũng biết, cộng một điều vô lý có thật. Không hứa điều video không trả, không viết hoa cả câu, không lộ đáp án của câu hỏi lớn.

## Ảnh bìa

`bia/bia.js` là một cảnh tĩnh, dùng chung nhân vật của tập nên phải chép `hinh/*.js` của tập sang `publish/media/{ID}/hinh/`:

```js
export const BIA = { ve(t, o) { nguoi({ x: 1300, y: 1040, s: 1.5, kieu: XUAN, t, khoa: [{ t: 0, the: 'chong_nanh', mat: 'dac_y' }] }); },
                     chu(t, o) { chu('thua mà lời?', 120, 420, 220, t, 0); } };
```

Vẽ ở khung 1920×1080, chạy `python3 working-space/tools/render/toon/dung.py working-space/publish/media/{ID}/bia bia`. Một khuôn mặt to với một nét mặt rõ, một đồ vật, tối đa 4 chữ và chữ không lặp lại tiêu đề. Mở `bia.jpg`, rồi thu nhỏ còn 320 px và nhìn lại: đọc được chữ và nét mặt thì mới xong.

## Mô tả

Theo thứ tự, dưới 5000 ký tự:

1. Hai câu đầu: điều vô lý và câu hỏi lớn, vì chỉ phần này hiện ra trước khi bấm "xem thêm".
2. Khung Kẻ xấu tự kể: một dòng nói rõ đây là lời phóng tác, việc xảy ra theo truyện gốc.
3. Mốc chương: viết đúng một dòng `[MỐC CHƯƠNG]`. Có `moc.json` rồi thì chạy `python3 .agents/skills/channel-publish-pack/scripts/dien_moc.py {ID}` để điền; không gõ mốc giờ bằng tay, và không dòng nào khác bắt đầu bằng mốc giờ.
4. `Truyện gốc: <tên truyện>, <tác giả>` và bản đã đọc kèm link.
5. Link sách của đúng truyện này: `Mua sách: [BẠN ĐIỀN LINK]`, kèm câu "Kênh có thể nhận hoa hồng khi bạn mua qua link này". Không tự tìm hay bịa link.
6. `Giọng đọc tạo bằng máy (VieNeu-TTS)`. Không nhắc tên Phạm Tuyên.
7. Công cụ và font theo `CREDITS.md`.
8. Tối đa 5 hashtag.

## Caption TikTok

Mỗi phần một file `tiktok/phan_NN/caption.txt` (NN trùng `section_NN`), dưới 2200 ký tự, không có link:

```
<một câu móc của riêng phần này, không lộ câu cười và không lộ đáp án>
<tên truyện hoặc nhân vật> · Phần 3/8
Truyện gốc: <tên truyện>, <tác giả>
Giọng đọc tạo bằng máy (VieNeu-TTS)
#... (tối đa 5)
```

Khung Kẻ xấu tự kể thì thêm một dòng nói đây là phóng tác. Video dọc dựng ở giai đoạn sau, chữ "Phần N/M" trên hình do công cụ tự thêm.

## Xong khi

`python3 .agents/skills/channel-publish-pack/scripts/check_pack.py {ID}` thoát 0 (chưa dựng video thì thêm `--truoc-dung`). `README.md` ghi việc còn lại cho chủ kênh: các chỗ CHỜ BẠN, tiêu đề dự phòng, nhịp đăng các phần TikTok theo thứ tự, và nhắc bật khai báo nội dung tạo bằng AI trong YouTube Studio nếu trang đăng hỏi.

Chủ kênh duyệt video và gói đăng rồi mới đổi Status thành `✅ xong`. Chủ kênh tự bấm đăng.
