# Dựng hoạt hình kể chuyện

Từ giọng đã đọc và một file cảnh, dựng ra video ngang 1920x1080 hoặc dọc 1080x1920, có nhạc và tiếng động. Cần thư viện vẽ Lemo-Opuscar ở `~/lemo-opuscar` (đổi chỗ bằng `LEMO_DIR`), đúng bản ghim trong `tools/ci/lemo.pin`.

## Lệnh

Chạy từ `working-space/`:

```sh
D=episodes/scenario/TP-01/doan-mau
python3 tools/render/toon/dung.py $D anh                          # bảng ảnh kiểm, 2 giây một ảnh
python3 tools/render/toon/dung.py $D anh 7.4 22.9 --doc           # ảnh tại giây chỉ định, khung dọc
python3 tools/render/toon/dung.py $D video                        # video ngang có tiếng
python3 tools/render/toon/dung.py $D video --doc --tu 8.2 --den 15.4   # dựng riêng một khúc
```

Kết quả nằm trong `<đoạn>/build/`, không commit. Xem bảng ảnh trước khi dựng video.

Trước khi nhìn ảnh, cho máy kiểm chữ (quá dài, quá nhỏ, tràn khung, đè nhau) và chỗ hình đứng im:

```sh
python3 tools/render/toon/dung.py $D kiem          # thêm --doc cho khung dọc
python3 tools/render/toon/dung.py <thư mục có bia.js> bia     # ảnh bìa ngang 1280x720; thêm --doc: bìa dọc 1080x1920
```

Chưa thu giọng thì `kiem` và `anh` vẫn chạy, mốc giờ ước lượng từ `script.vi.txt`.

## Thư mục một đoạn cần có

| File | Từ đâu |
|---|---|
| `voice.mp3`, `voice-parts/timing.json`, `words.json` | Công cụ giọng (`tools/voice`) và căn chữ (`tools/align`) |
| `canh.js` | Viết tay hoặc do bước chia cảnh: các cảnh, nhân vật làm gì ở chữ nào |
| `am.json` | Tiếng động ở chữ nào, nhạc tắt trước chữ nào |

Mốc giờ luôn ghi bằng **chữ được đọc**: `luc(3, 'Ảo')` là lúc đọc chữ "Ảo" ở câu 3. Đọc lại giọng thì hình tự theo; gõ sai chữ thì báo lỗi, không dựng lệch.

**Nhịp:** cả hoạt hình chạy ở 0,9 lần (`NHIP` trong `trang.js`), chữ vẫn khớp lời. Giây viết trong `canh.js` là trước khi làm chậm.

**Chuyển cảnh:** mặc định cảnh cũ mờ đi, cảnh mới hiện ra tại chỗ. Ghi vào cảnh `chuyen: 'lat'` để đẩy trang sang trái, `chuyen: 'cat'` để đổi ngay. `kiem --nhip` báo LỖI khi trung bình dưới 6 giây một cảnh hoặc lật quá 2 lần (R10.8).

Hình dùng chung cả tập (nhân vật, đồ vật riêng) để ở `<tập>/hinh/*.js`, tên file không trùng với file của công cụ.

## Bộ có sẵn

- `nguoi.js`: nhân vật. 8 nét mặt (`thuong`, `dac_y`, `ngac_nhien`, `so`, `do_nguoi`, `buon`, `lo_mo`, `me`), 9 tư thế (`buong`, `xiu`, `chong_nanh`, `vay`, `gio_hai_tay`, `giat_minh`, `ngoi_bet`, `chia_xu`, `viet`), 3 kiểu tóc. Thêm nhân vật là thêm một "kiểu": màu da, tóc, áo, quần.
- `do_vat.js`: sân quần vợt, phòng giam, đám đông, sách, bàn học, huy chương, đồng xu...
- `giay.js`: nền giấy, `chu` (chữ đen, viết dần), `chuDo` (chữ đỏ đùa thêm, bật lên).
- `bia_chung.js`: đồ nghề ảnh bìa, gồm `nen_tia` (nền màu có tia), `chu_to` (chữ to viền dày, tự thu nhỏ cho vừa), `nhan` (nhãn "Phần N/M") và bộ màu.
- `am_thanh.py`: nhạc nền và tiếng `nay`, `bup`, `chuong`, `uych`, `sat`, `giay`, `xu`, `but`, `reo`.

Khung dọc xếp lại chứ không cắt khung ngang: mỗi cảnh có `doc: [tâm ngang, độ phóng]`, và `o(chỗ ở khung ngang, chỗ ở khung dọc)` để đặt chữ hay đồ vật.
