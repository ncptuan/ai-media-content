# TP-02 – Bảng hình của tập

Nhân vật lấy ở `nhan_vat.js` (`import * as N`), gọi bằng `N.dien({ kieu: N.TÊN, x, y, t, khoa })`. Đồ vật, nơi chốn lấy ở `vat_rieng.js` (`import * as V`); `W.` dưới đây là `do_vat.js` của công cụ. Cột "Phần" theo lời trong `script/section_NN/script.vi.txt`.

Truyện gần như không tả ngoại hình (research, mục Nhân vật), nên tóc, màu áo và món đồ là do mình chọn để dễ nhận. Không vẽ theo phim, trò chơi (R9.4).

## Nhân vật

### Ba đời vua

| Kiểu | Ai | Nhận bằng | Phần |
|---|---|---|---|
| `TROI` | Trời, ông nội | to nhất, tóc râu áo màu xanh đêm đầy sao | 1, 2, 3 (cha của Rhea), 6, 7 |
| `DAT` | Đất, bà nội | búi tóc cài lá, áo xanh lá | 1, 2, 3, 4, 5, 6, 7 |
| `CRONUS` | Cronus lúc là con út | bờm tóc đen, râu đen, áo mận | 1, 2 |
| `CRONUS_VUA` | Cronus từ khi lên ghế (bị đày xuống Tartarus ở phần 6 thì dùng lại `CRONUS`) | thêm vương miện | mở đầu, 2, 3, 4, 5, 6 |
| `ZEUS_NHO` (s khoảng .65) | Zeus còn bé | chỏm tóc vàng hai ngạnh | 3 |
| `ZEUS` | Zeus lớn | chỏm tóc vàng hai ngạnh, áo xanh dương, không râu | 4, 5, 6 |
| `ZEUS_VUA` | Zeus lên ghế | thêm vương miện nhỏ, áo dài | cuối 6, 7 |

### Người nhà

| Kiểu | Ai | Nhận bằng | Phần |
|---|---|---|---|
| `RHEA` | mẹ của Zeus | tóc dài nâu đỏ, áo hồng đất | 2, 3, 7 |
| `HESTIA`, `DEMETER`, `HERA` | ba chị | khăn trùm; tóc tết vàng; búi cao, giày vàng | 2, 4 |
| `HADES`, `POSEIDON` | hai anh | tóc thẳng tối, áo than; tóc xanh biển gợn sóng | 2, 4, 6 |
| `METIS` | vợ đầu của Zeus | đuôi ngựa cao, băng vàng, áo xanh ngọc | 4 (nhỏ), 7 |
| `ATHENA` | con gái Zeus | mũ giáp có mào xanh, giáp ngực | 7 |

### Người khác

| Kiểu | Ai | Phần |
|---|---|---|
| `MOT_MAT[0..2]` | ba ông một mắt: một mắt giữa trán, đầu trọc, ba râu khác màu | 1, 4 |
| `TRAM_TAY[0..2]` | ba ông trăm tay: quạt tay và vòng đầu nhỏ sau lưng, áo nâu, xám xanh, rêu | 1, 2, 5, 6 |
| `TITAN[0..2]` | Titan: to người, băng trán vàng, áo màu đất | 1, 5, 6 |
| `THAN[0..2]` | các thần làm nền | 5, 6 |
| `STYX`, `STYX_CON` (s .6) | nữ thần sông và các con | 5 |
| `NU_THAN` | nữ thần nuôi bé Zeus (không vẽ Amalthea thành con dê) | 3 |
| `LINH` | lính canh: mũ giáp mào đỏ gạch | 3 |
| `VO_CONG` | con gái Poseidon, gả cho một ông trăm tay | 6 |
| `HERMES` | người lấy gân về: mũ rộng vành | 6 |
| `NGUOI_RIU` | "có người" bổ rìu | 7 |

`STYX_CON`, `VO_CONG`, `NU_THAN` chỉ khác người khác ở tóc và màu áo: khi dùng nên đặt cạnh đúng người hay đồ vật của họ.

Không vẽ: cảnh nuốt con và nuốt Metis (chỉ cho thấy tã trống, chỗ đứng trống, hay người đã ở "trong bụng"), cảnh dùng liềm hạ cha, máu, gân bị cắt, Aphrodite.

## Nơi chốn

| Hàm | Nơi | Phần |
|---|---|---|
| `V.hon_mang(t)` | Hỗn Mang, xoáy nhạt | 1 |
| `V.troi_sao(t)` + `V.mat_dat()` | thuở đầu: trời đầy sao phủ trên đất | 1, 2 |
| `V.long_dat()` | chỗ kín trong lòng Đất; đoạn khổ | 1, 5 |
| `V.bui_cay(x, y)` | chỗ phục kích, vẽ sau nhân vật để che chân | 2 |
| `V.cung_dien()` + `V.ghe` | điện trên mây, chiếc ghế | mở đầu, 2, 6, 7 |
| `V.bien_cret(t)` | đảo Crete, núi rậm rừng, miệng hang | 3 |
| `V.hang_sau()` | hang sâu nuôi bé Zeus | 3 |
| `V.trong_bung(t)` | "trong bụng": căn phòng tròn, không vẽ nội tạng | 3, 4, 7 |
| `V.parnassus()` | núi Parnassus, chỗ dựng cục đá | 4 |
| `V.hai_nui()` | núi Othrys và Olympus, có biển tên | 5 |
| `V.olympus(t)`, `V.song_styx(t)` | đỉnh Olympus; sông của Styx | 5 |
| `V.tartarus(t)`, `V.cong_dong` | đáy sâu, cổng đồng | 6 |
| `V.mat_cat_sau(t)` | mặt cắt đất để thả cái đe | 6 |

## Đồ vật

| Hàm | Đồ | Phần |
|---|---|---|
| `V.da_ta`, `V.be_ta`, `V.ta_trong` | đá quấn tã (gói y như em bé), em bé quấn tã, tã trống | mở đầu, 2, 3, 4 |
| `V.liem` | liềm đá lửa xám, răng cưa | 1, 2 |
| `V.ghe` | chiếc ghế vua (ba đời dùng chung một chiếc) | mở đầu, 2, 5, 6, 7 |
| `V.khien`, `V.giao`, `V.chuong_am` | khiên, giáo, tia ồn | 3 |
| `V.binh_sua` | bình sữa | 3 |
| `V.ly_thuoc` | ly thuốc | 4 |
| `V.sam`, `V.set`, `V.chop` | sấm, lưỡi tầm sét, tia chớp | 4, 5, 6 |
| `V.tiec` | bàn rượu tiên và đồ ăn thần | 5 |
| `V.da_tang`, `V.lua` | đá tảng, lửa | 6 |
| `V.de_dong`, `V.dinh_ba` | đe đồng, đinh ba | 6 |
| `V.typhoeus`, `V.ran` | quái vật trăm đầu rắn | 6 |
| `V.goi_dua` | túi buộc kín đựng gân lấy lại | 6 |
| `V.thanh_tham` | thăm bốc: trời, biển, âm phủ | 6 |
| `V.riu` | rìu | 7 |
| `V.nguoi_nho(x, y, s, ve)` | thu nhỏ cả một nhóm | 2, 4, 7 |
| `W.tim`, `W.huy_chuong` | tim, huy chương khi cần | tuỳ |

## Lưu ý khi chia cảnh

- Nét mặt thêm: `gian`, `quyet`, `khoc`, `nham`. Tư thế thêm: `cam`, `gio_mot`, `dua_ra`, `chi_tay`, `dua_mieng`, `om_bung`, `om_mat`, `nem`, `nup`.
- Áo vẽ qua `kieu.than`, quạt tay qua `kieu.sau`, nên phải gọi `N.dien()`, không gọi thẳng `nguoi()`. Chưa thử tư thế ngồi (`ngoi_bet`, `chia_xu`); cần thì xem ảnh trước.
- `gio_hai_tay` và `nem` để tay cao trên đầu: cầm đá tảng, khiên thì đặt đồ ở y khoảng -640 (toạ độ gốc chân) để không che mặt.
- `TRAM_TAY` rộng khoảng 500 px ở s = 1: ba người đứng cách nhau từ 500 px, hoặc vẽ s khoảng .7. `TROI` cao và to hơn người khác; ở s = 1 chỉ vừa khung.
- `V.typhoeus` chiếm gần 1000 px bề ngang.
