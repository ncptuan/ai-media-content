---
name: channel-video-plan
description: Chia cảnh cho từng phần của tập kể chuyện hài, gồm nhân vật, nét mặt, bối cảnh, chữ trên hình, tiếng động, viết ra canh.js. Dùng khi chủ kênh gửi mã tập như 'TP-01' và nói 'chia cảnh', 'lập kế hoạch dựng', 'vẽ cảnh', 'storyboard'. Làm được trước khi thu giọng. Không dựng video (dùng channel-video-render), không sửa lời kể.
---

# Chia cảnh

Kết quả mỗi phần: `script/section_NN/{canh.js, am.json, plan.md}`; cả tập: `hinh/nhan_vat.js`, `hinh/bang_hinh.md`. Hình phải làm câu chuyện buồn cười hơn, không minh hoạ lại lời.

## Đọc trước

- `working-space/rules/channel-rules.md`: R4, R6, R7, R9.4, R10.
- `working-space/tools/render/toon/readme.md`, và các file `nguoi.js`, `do_vat.js`, `giay.js` cạnh nó: đó là những thứ gọi được.
- **Mẫu đã duyệt:** `working-space/episodes/scenario/TP-01/doan-mau/{canh.js, am.json}`.
- Kịch bản đã qua cổng, `script-trace.md` (câu nào theo truyện, câu nào đùa), `outline.md` (mục Hình cần), research (tả ngoại hình, nơi chốn).

## Bước 1. Bảng hình của tập

`hinh/bang_hinh.md` liệt kê nhân vật, nơi chốn, đồ vật, mỗi thứ dùng ở phần nào. `hinh/nhan_vat.js` xuất ra các kiểu nhân vật để mọi phần dùng chung:

```js
import { TOC, THE, MAT } from './nguoi.js';
export const XUAN = { da: '#D9A273', dad: '#BF8557', toc: 'vuot', mau_toc: '#C8683A', mau_tocd: '#A64F28', ao: '#F7F3E6', aod: '#DAD3C0', quan: '#B9AE8C', giay: '#F7F3E6' };
```

- Nhìn bóng dáng là biết ai: khác nhau ở kiểu tóc, màu áo, món đồ. Theo tả trong truyện, không theo phim (R9.4).
- Thiếu kiểu tóc, tư thế, nét mặt thì thêm vào `TOC`, `THE`, `MAT` ngay trong `nhan_vat.js`. Đồ vật và nơi chốn mới để ở `hinh/vat_rieng.js`. Không sửa file của công cụ.
- Tên file trong `hinh/` không trùng với file có sẵn của công cụ.
- Vẽ một ảnh thử có đủ nhân vật chính và nhìn trước khi chia cảnh.

## Bước 2. Chia cảnh từng phần

**Ít cảnh, mỗi cảnh sống lâu (R10.8).** Mỗi cảnh thường 6 đến 12 giây, gồm 1 đến 3 câu; phần 90 giây có tối đa 15 cảnh, nên nhắm 9 đến 12. Tập TP-01 đổi cảnh khoảng 4,5 giây một lần và chủ kênh xem thấy nhức đầu.

- Chỉ mở cảnh mới khi truyện sang nơi khác hoặc một việc khác. Hai cảnh liền cùng nơi chốn thì gộp làm một.
- Trong một cảnh, làm mới hình bằng `khoa` (nét mặt, tư thế), nhân vật đi vào hay đi ra, đồ vật bật lên, chữ mới. Giữ chỗ đứng của nhân vật còn ở lại.
- Chữ và đồ vật của câu trước mà không cần nữa thì cho biến mất (chỉ vẽ khi `t < ...`), để cảnh dài không bị chật.
- Chuyển cảnh để mặc định: cảnh cũ mờ đi, cảnh mới hiện ra tại chỗ. `chuyen: 'lat'` (đẩy trang sang trái) tối đa 2 lần mỗi phần, chỉ khi sang nơi khác hay lúc khác. `chuyen: 'cat'` (đổi ngay) cho cú bất ngờ của câu cười.
- Không cho cả bố cục trượt ngang trong cảnh.

Với mỗi câu, chọn **hình thêm được gì**:

| Kiểu | Ví dụ |
|---|---|
| Lời một đằng, mặt một nẻo | Lời khen vĩ nhân, mặt Xuân ngơ ngác |
| Cho thấy thứ lời không nói | Bảng tỉ số, túi có đúng chín xu |
| Vẽ đúng nghĩa đen câu ví von | Cân thua và lời, bên lời nặng trĩu |
| Phản ứng của người đứng cạnh | Tuyết giật mình khi Xuân bật lên bục |

Không tìm được thì giữ cảnh cũ và chỉ đổi nét mặt; đừng vẽ thêm cho có.

- Mọi giây viết trong `canh.js` (ví dụ `+ .5`) tự chạy chậm theo nhịp chung của kênh, đừng nhân thêm.
- Mốc giờ luôn ghi bằng chữ: `luc(câu, 'cụm chữ')`, `cau(n)`. Câu đếm từ 1 trong phần. Không gõ số giây.
- **Câu cười:** nét mặt đổi đúng lúc hoặc ngay sau chữ gây cười; chữ đỏ không hiện trước lời (R6.7).
- Chữ đen cho theo truyện, chữ đỏ cho đùa thêm, tra theo `script-trace.md`. Tối đa 8 chữ, và không chép lại nguyên câu đang đọc.
- Không quá 5 giây mà hình không có gì mới. 3 giây đầu của phần phải có nhân vật hoặc tình huống.
- Đoạn khổ: ít chuyển động, không chữ đỏ, không tiếng động vui.
- Nhân vật không nhép miệng, không có người kể trên hình.
- **Khung dọc:** mọi phần đều có bản TikTok trọn phần, nên **mọi cảnh** phải có `doc: [tâm ngang, độ phóng]` và dùng `o(ngang, dọc)` để đặt chữ, đồ vật. Dải trên cùng (y dưới 300) dành cho chữ "Phần N/M"; 20% phía dưới và mép phải bị TikTok che.

`am.json`: `tat_nhac` cho mỗi câu cười chính và cho cả đoạn khổ; `tieng` ở chỗ có va chạm, đồ vật xuất hiện, số bật lên. Hai tiếng cách nhau ít nhất nửa giây.

`plan.md`: bảng `câu | lời rút gọn | cảnh, nhân vật và nét mặt | chữ trên hình (đen/đỏ) | tiếng`, để chủ kênh đọc được.

## Bước 3. Nhìn rồi mới xong

```sh
python3 working-space/tools/render/toon/dung.py <section> kiem --nhip     # hết LỖI; mỗi XEM sửa hoặc nói vì sao
python3 working-space/tools/render/toon/dung.py <section> anh      # mở build/bang-ngang.jpg và NHÌN
python3 working-space/tools/render/toon/dung.py <section> kiem --doc --phan "Phần 3/8"  # bản TikTok, cũng hết LỖI
python3 working-space/tools/render/toon/dung.py <section> anh --doc --phan "Phần 3/8"   # mở build/bang-doc.jpg và NHÌN
```

Chưa có giọng thì hai lệnh này tự ước lượng mốc giờ. Khi nhìn bảng ảnh, tìm: người bị đồ vật che mặt, chân lơ lửng, tay cầm không trúng, chữ đè lên mặt, hai cảnh liền giống hệt nhau. Chuyển cảnh thì xuất ảnh ngay sau mốc đổi cảnh 0,2 giây để xem lúc hai cảnh chồng lên nhau có rối không. Thấy là sửa.

Ghi `LOG.md`. Báo chủ kênh: số cảnh và số giây trung bình mỗi cảnh, nhân vật và nơi chốn mới vẽ, chỗ nào hình còn yếu.
