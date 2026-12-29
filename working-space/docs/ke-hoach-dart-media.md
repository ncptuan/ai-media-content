# Kế hoạch kênh Dart Media

Cập nhật: 27/12/2026. **Trạng thái: xong chặng 1 (luật), 2 (công cụ), 3 (skill). Chặng 4 (GitHub): đã viết và chạy khô xong trên máy, còn phải thử trên máy chủ GitHub.** File này là bản tổng; đọc file này trước, cần chi tiết thì mở link.

## 1. Trả lời nhanh

**Hết 8 tập thì sao?** Chấm kết quả rồi rẽ một trong ba hướng: làm tiếp, chỉnh, hoặc đổi ngách. Tập mới lấy từ một workflow tìm tập, chạy tự động trên GitHub: máy gom ý, chấm điểm và tự chọn; bạn chen vào chọn tay lúc nào cũng được. Skill tìm tập đã có (`channel-find-episodes`); lịch chạy đã viết, chờ cài lên Cloudflare. Thiết kế ở mục 4.

**Đã có workflow chạy từ đầu đến cuối chưa?** Chạy bằng tay thì có, từ tìm tập tới gói đăng. Workflow GitHub đã viết và chạy khô xong trên máy, chưa chạy lần nào trên GitHub. Từng bước ở mục 5.

**Làm gì trước?** Dựng workflow trước, rồi dùng tập 1 làm lần chạy thử thật: sai ở bước nào thì sửa bước đó (bạn chốt 27/12/2026, lộ trình ở mục 6).

## 2. Đã chốt

| Phần | Quyết định |
|---|---|
| Hướng | Kể lại chuyện ai cũng biết bằng giọng hài, thử 8 tập. |
| Ba khung kể | Leo hạng; Kẻ xấu tự kể; Một câu "vì sao". Không dùng một khung hai tập liền |
| Giọng | Phạm Tuyên (VieNeu-TTS). Người kể chỉ là giọng, không có hình |
| Hình | Như [khung thử 2](../episodes/scenario/TP-01/hinh-thu/khung-thu-2.jpg). Nhân vật không nhép miệng. Chữ đen theo truyện, chữ đỏ là đùa thêm |
| Khung hình | YouTube: video ngang 8 đến 12 phút, đủ mọi phần. TikTok: mỗi phần một video dọc, 1 đến 2,5 phút (chốt 27/12/2026, thay Shorts cắt khúc hay) |
| Kiếm tiền | Link sách của truyện đang kể, trong mô tả |
| Giọng văn | Trẻ, kiểu mạng, nhưng lịch sự. Đoạn khổ thì kể nghiêm túc |
| Nhạc nền | Có, để nhỏ, tắt hẳn ngay trước câu cười. Nhạc phải có giấy phép rõ |
| Nhịp đăng | 1 tập mỗi tuần, bắt đầu đăng khi đã có sẵn 2 tập |
| Chọn tập | Máy tự chọn; chọn tay được |
| Số liệu YouTube Studio | Bạn dán tay, 4 số mỗi tập: lượt hiển thị, tỉ lệ bấm, view, giữ chân |
| Luật và skill | Sửa ngay khi dựng workflow, không đợi xong 8 tập |
| Không làm | Chính trị, tôn giáo, cõi âm, chữa bệnh, vụ án đang điều tra, đời tư; không đùa về vua, anh hùng, danh nhân Việt Nam |

**Tám tập thử** ([bảng theo dõi](../channel_planning/phrase_01_planning.md)):

| Mã | Tập | Khung |
|---|---|---|
| TP-01 | Xuân Tóc Đỏ leo rank | Leo hạng |
| TP-02 | Vì sao Zeus phải lật ghế của cha mình | Vì sao |
| TP-03 | Bá Kiến kể lại chuyện Chí Phèo | Kẻ xấu tự kể |
| TP-04 | Hòa Thân leo rank | Leo hạng |
| TP-05 | Vì sao thợ mộc nào cũng nhắc tên Lỗ Ban | Vì sao |
| TP-06 | Dì ghẻ kể lại chuyện Tấm Cám | Kẻ xấu tự kể |
| TP-07 | Tôn Ngộ Không: từ giữ ngựa lên Tề Thiên Đại Thánh | Leo hạng |
| TP-08 | Vì sao cả Asgard ghét Loki mà không ai đuổi được | Vì sao |

## 3. Sau 8 tập

Chấm khi cả 8 tập đã đăng đủ 14 ngày. Mức chấm lấy từ [báo cáo, mục 10.3](research-ngach-giai-tri-viral/research-ngach-giai-tri-viral.md#103-mốc-đi-tiếp-chỉnh-dừng):

| Kết quả | Làm gì | Tập mới lấy từ đâu |
|---|---|---|
| **Đi tiếp:** ít nhất 3 tập từ 6.000 view hoặc 1 tập từ 30.000 view, và giữ chân trung bình từ 35% | Làm đợt 2, thêm 8 tập | Workflow tìm tập, ưu tiên khung và loại truyện đã thắng ở đợt 1 |
| **Chỉnh:** ở giữa hai mức | Đổi khung, tiêu đề, ảnh bìa; làm thêm 4 tập rồi chấm lại | Workflow tìm tập, chỉ lấy 4 tập, thử cái chưa thử |
| **Dừng:** không tập nào qua 3.000 view, dù đã được hiển thị đủ | Chuyển sang "Tất cả X trong N phút" | Vẫn workflow đó, đổi bộ tiêu chí |

Nếu mỗi video dưới khoảng 1.000 lượt hiển thị thì chưa kết luận được gì: chờ thêm và chia sẻ thêm, chưa đổi hướng.

**Để không bị đứt quãng 14 ngày chờ chấm:** chạy tìm tập ngay sau khi đăng tập thứ 5, để máy chọn sẵn 2 tập đệm. Hai tập này dùng khung đang có kết quả tốt nhất, nên hướng nào cũng không phí.

## 4. Workflow tìm tập mới

**Hai cách chạy:**

- **Tự động:** GitHub chạy mỗi tuần một lần. Còn từ 3 tập chưa làm trong hàng chờ thì dừng ngay, không tốn gì. Ít hơn thì tìm, chấm và tự thêm tập mới, mã từ TP-09.
- **Bằng tay:** bấm "Run workflow" trên GitHub để tìm ngay, kể cả từ điện thoại. Muốn làm đúng một truyện thì gõ tên truyện hoặc mã tập; máy bỏ qua thứ hạng nhưng vẫn kiểm bộ lọc và báo nếu trượt.

Truyện ai cũng biết không nguội như tin tức, nên không cần tìm hằng ngày.

### Bước 1. Gom ý tưởng từ 5 nguồn

| Nguồn | Tìm gì | Đọc bằng cách nào |
|---|---|---|
| Kết quả của chính kênh | Khung, loại truyện, đoạn nào giữ người xem | Số trong YouTube Studio, bạn dán vào hoặc xuất file |
| Kênh cùng ngách | Video có view cao gấp 3 lần trung vị của chính kênh đó | Trang công khai của khoảng 10 kênh đã có trong [bảng đo](research-ngach-giai-tri-viral/digests/do-kenh-youtube.md) |
| Kho truyện gốc | Truyện trong sách giáo khoa, cổ tích, thần thoại, Tây Du, Tam Quốc, sử nước ngoài | Lập một danh sách một lần, gạch dần |
| Bình luận | Người xem xin tập nào, cãi nhau chỗ nào | Bình luận dưới video của mình và kênh cùng ngách |
| Dịp trong năm | Truyện hợp Tết, khai giảng, mùa thi | Lịch lập sẵn |

Nguồn đầu mạnh nhất nhưng giờ chưa có số. Đợt đầu dựa vào kênh cùng ngách và kho truyện gốc.

### Bước 2. Lọc: trượt một điều là loại

1. Người Việt bình thường nghe tên là biết ngay.
2. Không thuộc danh sách không làm ở mục 2.
3. Truyện hết hạn bảo hộ, hoặc là truyện dân gian. Tác giả mất chưa quá 50 năm thì loại.
4. Đọc được bản gốc, không phải chỉ bản tóm tắt.
5. Chưa làm, và khác rõ với video đã có của kênh khác.

### Bước 3. Chấm điểm, tối đa 20

| Tiêu chí, mỗi cái 1 đến 5 | 5 điểm khi |
|---|---|
| Nhu cầu | Từ 3 video cùng đề tài có view cao ở nhiều kênh khác nhau |
| Độ hài | Truyện có sẵn chỗ vô lý, không phải tự bịa ra để cười |
| Hợp khung | Vào gọn một trong ba khung; hoặc gợi ra khung mới đáng thử |
| Dễ vẽ | Ít nhân vật, ít bối cảnh, dùng lại được hình đã vẽ |

Tiêu chí và điểm là đề xuất ban đầu. Sau 8 tập, so điểm với view thật rồi chỉnh: tiêu chí nào không đoán được view thì bỏ.

### Bước 4. Máy tự chọn

1. Xếp theo điểm, lấy ý cao nhất đã qua hết bộ lọc và đạt từ 14/20.
2. Ý trùng khung với tập liền trước thì nhường cho ý kế tiếp.
3. Cứ 4 tập thì có 1 tập thử cái mới (khung mới hoặc loại truyện mới). Lặp mẫu là một lý do YouTube tắt kiếm tiền.
4. **Máy không tự chọn** khi truyện có người thật, bản quyền chưa rõ, hoặc không đọc được bản gốc. Những ý này vào bảng với trạng thái `⏸` và chờ bạn.
5. Không ý nào đạt thì không chọn bừa: máy dừng và báo cho bạn.

Mỗi lần chạy, máy ghi lại 8 ý tốt nhất, điểm, link chứng minh có người xem, lý do chọn, và các ý bị loại. Bạn đổi thứ tự hoặc gạch bỏ trong bảng lúc nào cũng được; `select_episode.py` đang đọc đúng bảng đó và đã hỗ trợ ép chọn một tập.

Mốc 14/20 là mình đặt, chưa có số nào kiểm chứng. Vì vậy bạn vẫn duyệt lời và duyệt video trước khi đăng: máy chọn nhầm thì tập đó dừng ở bước duyệt lời, chưa tốn công dựng.

### Có sẵn gì để làm

- `bmad-deep-recon` tìm và ghi nguồn được. [Mẫu câu gõ](template-deep-recon-find-topics.md) đang viết cho kênh bình luận, phải viết lại.
- `research-to-planning` ghi vào bảng theo dõi được, nhưng chấm theo tiêu chí của kênh cũ.
- **Đã làm 27/12/2026:** skill `channel-find-episodes`, có script lọc, chấm và chọn theo đúng mục này.
- **Chưa chắc:** YouTube có thể chặn máy chủ GitHub đọc trang công khai. Cách bền hơn là API chính thức của YouTube; mình chưa kiểm hạn mức, và bạn phải tự tạo khoá.

## 5. Đã đủ workflow từ đầu đến cuối chưa

✅ dùng được ngay · 🔧 có nhưng phải sửa · ❌ chưa có

| # | Bước | Có gì trong repo | Tình trạng | Thiếu gì |
|---|---|---|---|---|
| 1 | Tìm và chọn tập | `channel-find-episodes` | ✅ mới | Phần lọc, chấm, chọn đã có test; chưa chạy tìm thật trên mạng |
| 2 | Đọc truyện gốc, ghi chi tiết có dẫn chỗ | `channel-slate-research`, `channel-slate-review` | ✅ sửa xong | Chạy thật lần đầu ở tập 1 |
| 3 | Thu ảnh bằng chứng | `channel-slate-evidence`, `channel-evidence-review` | Bỏ | Kênh mới vẽ hình, không dùng ảnh. Các bước sau đang đòi thư mục ảnh nên phải gỡ |
| 4 | Dàn ý | `channel-script-planning` và bản review | ✅ sửa xong | Chạy thật lần đầu ở tập 1 |
| 5 | Viết kịch bản hài | `channel-script-write` | ✅ sửa xong | Vẫn là bước quyết định hay dở; coi là bản nháp tới khi xong tập 1 |
| 6 | Kiểm kịch bản | `viewer-review`, `honesty-check`, `apply-review` | ✅ sửa xong | Script đếm lỗi và quyết định qua cổng. Bước chấm chưa thử bằng một phiên riêng |
| 7 | Đọc giọng | `tools/voice` với VieNeu | ✅ | Đã nối VieNeu (`--engine vieneu`), chạy được trên máy bạn; chưa thử trên GitHub |
| 8 | Căn chữ theo giọng | `tools/align` | 🔧 | Chạy đúng với giọng mới trên hai đoạn ngắn; chưa chạy trọn một tập |
| 9 | Chia cảnh | `channel-video-plan` và bản review | ✅ sửa xong | Làm được trước khi thu giọng. Máy tự bắt chữ quá dài, quá nhỏ, tràn khung, đè nhau |
| 10 | Vẽ và dựng | [công cụ dựng](../tools/render/toon/readme.md), `channel-video-render` | ✅ sửa xong | Mỗi tập vẫn phải vẽ thêm nhân vật và bối cảnh riêng |
| 11 | Nhạc và tiếng động | `am_thanh.py` trong công cụ dựng | 🔧 | Đã có nhạc và 9 tiếng động tự tổng hợp, nhạc tắt trước câu cười. Mới có một điệu, cả tập dài sẽ cần thêm |
| 12 | Video dài | `channel-publish-long-video` | ✅ sửa xong | Ghép thử hai phần, đúng độ dài và âm lượng |
| 13 | Bản TikTok | `channel-publish-tiktok` | ✅ sửa xong | Mỗi phần một video dọc, không còn chọn khúc cắt |
| 14 | Tiêu đề, mô tả, ảnh bìa | `channel-publish-pack` | ✅ sửa xong | Ảnh bìa vẽ bằng nhân vật của tập. Link sách bạn điền |
| 15 | Đăng | Không có | Làm tay | Bạn bấm đăng. Nên giữ như vậy |
| 16 | Đo kết quả | `channel-record-results` | ✅ mới | Bạn dán 4 số, máy ghi bảng và chấm theo mục 3 |
| 17 | Chạy tự động cả chuỗi | [`tools/auto`](../tools/auto/readme.md), 4 workflow | 🔧 | Viết lại theo hai giai đoạn, chạy khô xong trên máy. Chưa chạy trên GitHub |

**Tóm lại:** đủ bước từ tìm tập tới gói đăng, chạy bằng tay được. Phần chạy tự động (bước 17) đã viết, còn phải thử trên GitHub. Đã thử cả chuỗi script trên hai đoạn ngắn của TP-01 ngày 27/12/2026; phần do Claude viết và chấm thì tập 1 mới là lần thử thật.

**Luật kênh** và các skill đều đã là bản mới từ 27/12/2026. Hai skill thu ảnh bằng chứng giữ lại để tra, có ghi là không dùng.

## 6. Lộ trình: dựng workflow trước, tập 1 là lần chạy thử

| Chặng | Làm gì | Xong khi |
|---|---|---|
| 1. Luật | Viết luật ngắn cho truyện hài, thay các phần của kênh đồng hồ mà skill đang đọc | **Xong 27/12/2026:** [luật 2.0.0](../rules/channel-rules.md) có hiệu lực |
| 2. Công cụ | Nối giọng VieNeu; trang ngang; bộ nhân vật, nét mặt, bối cảnh; nhạc nền; cắt Shorts dọc | Dựng được một đoạn mẫu 30 giây từ đoạn mở đầu tập 1, bạn xem và đồng ý. **Xong, bạn duyệt 27/12/2026** |
| 3. Skill | Sửa bước 2, 4 đến 6, 9 đến 14 ở mục 5; viết mới `channel-find-episodes`; làm bảng ghi kết quả | Mỗi skill chạy thử được trên một đoạn ngắn. **Xong 27/12/2026** phần script; phần Claude viết và chấm thử thật ở chặng 5 |
| 4. GitHub | Lấy khung hai giai đoạn của kênh tiếng Anh, sửa cho kênh này; thêm workflow tìm tập; thử giọng và dựng hình trên máy chủ GitHub | Chạy khô (không gọi Claude) đi hết chuỗi không lỗi. **Xong 27/12/2026**, đạt cả trên GitHub |
| 5. **Tập 1 qua workflow** | Chạy thật TP-01 từ đầu đến gói đăng. Sai bước nào sửa bước đó, chạy lại từ đúng bước đó | Có video bạn đồng ý đăng, và danh sách những gì đã sửa |
| 6. Tập 2 trở đi | Bật lịch chạy hằng tuần ([cài hẹn giờ Cloudflare](../tools/timer/readme.md)) | Tập 2 xong mà bạn chỉ phải duyệt lời và duyệt video |

**Chuỗi hoàn chỉnh:**

```
máy tìm và chọn tập (hoặc bạn chọn tay)
→ đọc truyện gốc → dàn ý → kịch bản → kiểm → chia cảnh → tiêu đề, ảnh bìa → [BẠN DUYỆT LỜI]
→ giọng → dựng → video dài, bản TikTok từng phần → [BẠN DUYỆT VIDEO]
→ bạn đăng → bạn dán 4 số → máy dùng số đó cho lần tìm tập sau
```

Tám tập thử giữ nguyên thứ tự đã chốt. Máy tự chọn chỉ bắt đầu từ TP-09.

**Giữ cho cách làm này không thành phí công:**

- **Làm mỏng trước.** Mỗi bước chỉ cần đủ để tập 1 đi qua; chưa làm các trường hợp hiếm.
- **Dễ sai nhất là kịch bản và hình,** vì chưa có tập nào làm mẫu. Hai skill này coi là bản nháp cho tới khi xong tập 1.
- **Nghe thử vẫn chạy song song.** Đoạn mở đầu đã viết lại theo giọng trẻ. Bạn cho 3 đến 5 người nghe [đoạn mở đầu](../episodes/scenario/TP-01/nghe-thu/ghi-chu.md) trong lúc mình làm chặng 1 và 2. Kết quả cần có trước chặng 3, vì nó quyết định skill viết kịch bản theo giọng kể nào.

**Học từ kênh tiếng Anh** (repo `ai_postcast_english_learning`, đã chạy thật trên GitHub với A2-03; đọc ngày 27/12/2026):

- **Hai giai đoạn, hai lần duyệt,** thay cho ba giai đoạn của kênh đồng hồ. Giai đoạn 1 làm hết phần cần Claude: lời, chia cảnh, tiêu đề, ảnh bìa. Giai đoạn 2 chỉ thu giọng và dựng, không gọi Claude. Chặng 4 lấy khung này làm mẫu chính, repo đồng hồ làm phụ.
- **Cổng kịch bản:** máy liệt kê lỗi, script đếm và quyết định; cuối cùng có một lượt nghe mới. Đã đưa vào R11 của bản nháp luật.
- **Lưu ngay sau từng bước** lên nhánh, để hỏng giữa chừng không mất việc.
- **Giọng chạy được trên máy chủ GitHub không cần card đồ hoạ,** nhưng chậm: 206 giây âm thanh mất 654 giây. Đó là bộ giọng khác, VieNeu vẫn phải thử.

**Chặng 4 đã làm gì (27/12/2026):**

- Bốn workflow: `1. Nội dung`, `2. Video`, `Tìm tập`, `Thử máy chủ`. Lịch hằng tuần do Cloudflare bấm chạy từ 29/12/2026, vì lịch của GitHub chạy muộn nhiều giờ; code xong, chờ bạn cài theo [hướng dẫn](../tools/timer/readme.md).
- Chạy khô trên máy bạn, với Claude giả, kho git giả và tập mẫu hai phần: đi từ dòng planning tới video dài, một Short và PR, không lỗi. Thử cả các ca hỏng: hết hạn mức giữa chừng, kịch bản không qua cổng, kết quả sai, bước lỗi hai lần, bạn sửa tay lời, bạn gửi góp ý, hết tập trong hàng chờ.
- Lệnh của các skill chạy được trong Claude Code thật (nối vào API giả).

**Kết quả `Thử máy chủ` trên GitHub (27/12/2026, lần chạy 52058326953): đạt, 7 phút 44 giây.**

- Giọng VieNeu, bước nghe lại, công cụ vẽ, ghép video và Short đều chạy được trên máy GitHub. Lần chạy trước đó hỏng vì bước cài bỏ sót file vẽ `toon.js`, đã sửa.
- Tập mẫu 59 giây: giọng 123 giây, dựng 111 giây, video dài 25 giây, một Short 60 giây. Suy ra một tập 10 phút khoảng 1 giờ, chưa đo thật. Giới hạn một lần chạy là 6 giờ.
- **Chưa thử trên GitHub:** gọi Claude thật, cất file lên R2, đẩy nhánh và mở PR. Chặng 5 sẽ thử các phần này.

Hạn mức Claude cho một tập chỉ biết khi chạy thật ở chặng 5.

**Việc chỉ bạn làm được:**

| Cần cho | Việc |
|---|---|
| Thử máy chủ | Thêm khoá `LEMO_TOKEN` vào GitHub Secrets (chỉ đọc repo lemo-opuscar) |
| Chặng 5, giai đoạn 1 | Thêm `CLAUDE_CODE_OAUTH_TOKEN`; bật Settings, Actions, General, "Allow GitHub Actions to create and approve pull requests" (đang tắt) |
| Chặng 5, giai đoạn 2 | Tạo kho R2 riêng cho kênh này, thêm 4 khoá R2 |

**Góp ý của bạn sau TP-01 (28/12/2026), áp dụng từ TP-02:**

- Giọng và hoạt hình chậm lại 10%.
- Ít chuyển cảnh hơn: trung bình ít nhất 6 giây một cảnh (TP-01 khoảng 4,5 giây). Mặc định mờ dần tại chỗ, không còn đẩy ngang liên tục.
- Video chỉ nằm trên R2, không vào git. Bản dọc nằm trong `short/phan_NN/`, một bản cho cả TikTok và Shorts.
- Mỗi phần có tiêu đề và ảnh bìa riêng (R13); thêm bước chấm `channel-publish-pack-review`. Đã làm lại cho TP-01.
- Giọng chậm hơn nên lời ngắn lại, 1.600 đến 2.400 tiếng, để tập vẫn dài 8 đến 12 phút.

## 7. Bạn đã trả lời

| # | Câu hỏi | Bạn chốt ngày 27/12/2026 |
|---|---|---|
| 1 | Khi nào sửa luật và skill | Dựng cả workflow trước tập 1, sai đâu sửa ở tập 1 |
| 2 | Ai chọn tập mới | Máy tự chọn, để sau này chạy tự động trên GitHub; vẫn chọn tay được |
| 3 | Số YouTube Studio | Bạn dán tay |
| 4 | Nhịp đăng | 1 tập mỗi tuần, đăng khi đã có sẵn 2 tập |
| 5 | Nhạc nền | Có, nhỏ, tắt trước câu cười |
| 6 | Nghe thử đoạn mở đầu | Có |

Chặng 1, 2, 3 xong ngày 27/12/2026, chặng 4 xong phần trên máy. Đang chờ: cho phép đẩy code lên GitHub để chạy `Thử máy chủ`, và kết quả nghe thử đoạn mở đầu (chặng 3 làm trước khi có kết quả này; giọng kể đổi thì sửa lại `channel-script-write`).

## 8. Tài liệu chi tiết

- [Báo cáo chọn ngách](research-ngach-giai-tri-viral/research-ngach-giai-tri-viral.md): vì sao chọn hướng này, rủi ro, nguồn
- [Bảng đo kênh YouTube](research-ngach-giai-tri-viral/digests/do-kenh-youtube.md) · [Giọng đọc](research-ngach-giai-tri-viral/digests/giong-doc.md) · [Thư viện hình ảnh](research-ngach-giai-tri-viral/digests/thu-vien-hinh-anh.md)
- [Thiết kế chạy tự động của kênh cũ](auto_workflow_planning/weekly-automation.md)
