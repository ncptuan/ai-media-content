---
name: channel-publish-pack
description: Làm gói đăng của một tập, gồm tiêu đề, mô tả, ảnh bìa cho video dài, và tiêu đề, bìa dọc, caption cho từng phần (TikTok, YouTube Shorts). Dùng khi chủ kênh gửi mã tập như 'TP-01' và nói 'chuẩn bị đăng', 'làm ảnh bìa', 'viết tiêu đề và mô tả', 'gói đăng'. Không chấm lại gói đã viết (dùng channel-publish-pack-review), không dựng video. Không bao giờ tự đăng.
---

# Gói đăng

Kết quả nằm trong `working-space/publish/media/{ID}/`: `long/title.txt`, `long/description.txt`, `long/{bia.js, bia.jpg}`, mỗi phần `short/phan_NN/{title.txt, caption.txt, bia.js, bia.jpg}` (NN trùng `section_NN`), và `README.md`. Video dọc dựng sau cũng nằm trong `short/phan_NN/`, một bản cho cả TikTok và Shorts. Chỉ có hai nơi: thứ gì của video ngang YouTube thì vào `long/`, của từng phần thì vào `short/phan_NN/`. Không tạo thư mục riêng cho bìa hay cho từng nền tảng.

Đọc R1.4, R2, R7, R8.2, R9, R13 trong `working-space/rules/channel-rules.md`, `outline.md`, các `script.vi.txt`, `long/moc.json` nếu đã dựng, research (tác giả, bản đã theo), `CREDITS.md` ở gốc repo.

## Tiêu đề

Người lướt quyết trong một giây, và phần lớn chưa biết kênh. Tiêu đề phải làm họ hỏi "ủa, sao lại thế?".

Cho **video dài và từng phần**, làm đủ ba bước:

1. **Nhặt mồi trong lời kể của đúng video đó:** việc ngược đời nhất, con số lạ nhất, câu nói lạ nhất. Ghi ra 3 cái.
2. **Viết 8 câu**, dùng ít nhất 4 kiểu dưới đây. Mỗi phần viết riêng, không chép một khuôn cho cả tập.
3. **Chọn** câu mà người chưa đọc truyện vẫn hiểu và vẫn muốn bấm. Ghi 2 câu dự phòng cho mỗi video vào `README.md`.

| Kiểu | Ví dụ ở TP-01 |
|---|---|
| Hành động và hậu quả lệch nhau | Đi đòi 1 hào tiền bói, bị phạt 1 đồng 8 |
| Việc không ai làm | Bỏ 10 đồng thuê người nói thẳng mặt mình bị mọc sừng |
| Lên hay xuống quá nhanh, có con số | 5 tháng, từ thằng nhặt banh thành vĩ nhân |
| Dùng sai công cụ | Không biết làm thơ, đấu thi sĩ bằng quảng cáo thuốc cảm |
| Kế hoạch khó hiểu, chưa nói để làm gì | Kém xa hai nhà vô địch, rủ họ mặc giống hệt mình |

- 20 đến 70 ký tự, phần gây tò mò nằm trong 40 ký tự đầu vì điện thoại cắt đuôi.
- Có người, có việc cụ thể. Tên nhân vật quen thì dùng tên; tên lạ thì dùng vai ("ông này", "thi sĩ").
- **Yếu, viết lại:** tả chung chung ("Xuân Tóc Đỏ leo rank"), tóm tắt nội dung, câu hỏi mà không ai thắc mắc, "bạn sẽ bất ngờ", "sự thật về".
- Đúng truyện từng chữ, video phải trả điều đã hứa. Không lộ đáp án câu hỏi lớn, không lộ câu cười chính. Đoạn khổ hay có người mất thì không đem làm mồi.

## Ảnh bìa

Video dài một bìa ngang, **mỗi phần một bìa dọc**. Mẫu đã làm: `working-space/publish/media/TP-01/long/bia.js` và `short/phan_0*/bia.js`. Chép `hinh/*.js` của tập sang `publish/media/{ID}/hinh/` trước, vì bìa dùng chung nhân vật của tập.

```js
import { dien, XUAN, THAY_SO } from './nhan_vat.js';
import { nen_tia, chu_to, nhan, TIM, VANG } from './bia_chung.js';
const K = (the, mat) => [{ t: 0, the, mat }];
export const BIA = {
  ve(t) { nen_tia(TIM, '#8D70B8', 640, 1250); dien({ kieu: XUAN, x: 730, y: 2330, s: 2.25, t, khoa: K('giat_minh', 'ngac_nhien') }); },
  chu(t) { chu_to('SỐ ĐẸP?', 540, 505, 225, { nghieng: -.03 }); chu_to('MẤT VIỆC!', 540, 755, 225, { mau: VANG, nghieng: -.03 }); nhan('Phần 1/8', 540, 285, 76); },
};
```

```sh
python3 working-space/tools/render/toon/dung.py working-space/publish/media/{ID}/long bia                   # ngang, vẽ ở 1920x1080
python3 working-space/tools/render/toon/dung.py working-space/publish/media/{ID}/short/phan_01 bia --doc    # dọc, vẽ ở 1080x1920
```

- **Một tình huống, không phải một chân dung.** Nhìn là thấy có chuyện: hai người đối mặt, người sau song sắt, thua mà được tung hô.
- **Mặt to, nét mặt mạnh** (`s` từ 1.9; nhân vật phụ nhỏ hơn). Đừng dùng `thuong` cho nhân vật chính.
- **Nền màu đậm** bằng `nen_tia`, không dùng nền giấy. Hai phần liền nhau khác màu; tóc và áo nhân vật không chìm vào nền.
- **Chữ to 2 đến 5 tiếng** bằng `chu_to`, tối đa 2 dòng, một dòng vàng. Chữ thêm được một ý mà tiêu đề chưa nói, không chép lại tiêu đề.
- **Khung dọc:** TikTok cắt bìa còn tỉ lệ 3:4. Máy đã tự hạ cả bìa dọc xuống 190 px cho lọt khung, nên trong `bia.js` cứ đặt nhãn "Phần N/M" ở y 285, hai dòng chữ ở y 505 và 755, và giữ mặt nhân vật trong khoảng y 850 đến 1480. Đừng tự cộng thêm.
- Khung Kẻ xấu tự kể thì nhãn ghi thêm "· phóng tác".
- Tay nhân vật không che chữ, không chạm mặt người khác.

Vẽ xong thì **mở từng ảnh và nhìn**, rồi ghép các bìa dọc thành một bảng thu nhỏ (mỗi ảnh rộng khoảng 180 px) và nhìn lại: vẫn đọc được chữ, vẫn thấy nét mặt, và mỗi bìa khác hẳn nhau thì mới xong.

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

## Caption từng phần

`short/phan_NN/caption.txt`, dưới 2200 ký tự, không có link. Dòng đầu là đúng `title.txt`, vì TikTok chỉ có một ô caption:

```
<title.txt của phần này>
<một câu nói thêm, mở câu hỏi mà phần này trả lời>
<tên truyện hoặc nhân vật> · Phần 3/8
Truyện gốc: <tên truyện>, <tác giả>
Giọng đọc tạo bằng máy (VieNeu-TTS)
#... (tối đa 5)
```

Khung Kẻ xấu tự kể thì thêm một dòng nói đây là phóng tác.

## Xong khi

`python3 .agents/skills/channel-publish-pack/scripts/check_pack.py {ID}` thoát 0 (chưa dựng video thì thêm `--truoc-dung`). `README.md` ghi việc còn lại cho chủ kênh: các chỗ CHỜ BẠN, tiêu đề dự phòng, nhịp đăng các phần theo thứ tự, và nhắc bật khai báo nội dung tạo bằng AI trong YouTube Studio nếu trang đăng hỏi.

Chủ kênh duyệt video và gói đăng rồi mới đổi Status thành `✅ xong`. Chủ kênh tự bấm đăng.
