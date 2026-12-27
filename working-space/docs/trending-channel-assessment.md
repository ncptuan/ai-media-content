# Đánh giá: dùng lại repo này cho kênh bình luận sự kiện đang hot

> **Ghi chú 2026-12-26:** chủ kênh đã duyệt thử hướng khác trong 8 tập: kể lại chuyện ai cũng biết bằng giọng hài, xem [research-ngach-giai-tri-viral.md](research-ngach-giai-tri-viral/research-ngach-giai-tri-viral.md). Hướng bình luận trong tài liệu này, gồm tập thử về AI và việc làm, **tạm hoãn** cho tới khi chấm xong 8 tập thử.

Ngày lập: 2026-12-22. Trạng thái: **đánh giá và kế hoạch, chưa sửa gì trong repo.**
Viết cho: chủ kênh. Các điểm về sử học, kinh tế dưới đây chỉ là **gợi ý hướng tìm**, chưa kiểm chứng; khi làm tập thật phải qua research có nguồn như luật kênh yêu cầu.

## 1. Kết luận ngắn

**Làm được. Khoảng hai phần ba "động cơ" dùng lại nguyên, một phần ba "nội dung" phải viết lại.**

| Lớp | Dùng lại? | Ghi chú |
|---|---|---|
| Dựng video: giọng, căn từ, nét mực, trang `page.html`, ghép, mix | **Dùng lại gần nguyên** | Không biết gì về đồng hồ, trừ vài hình phác (`watch`, `bank`) |
| Tự động hoá: `tools/auto`, `tools/ci`, R2, cổng G1/G2 qua PR | **Dùng lại**, cần chỉnh nhịp | Xem rủi ro tính thời sự ở mục 4 |
| Cách chia việc thành skill (research → evidence → kịch bản → review → plan → render → publish) | **Dùng lại khung**, sửa ruột | 17 skill `channel-*`, tên chung nhưng nội dung thấm đồng hồ |
| Luật kênh (`channel-rules.md`), spec, CLAUDE.md | **Viết lại phần nội dung** | R1, R3, R4, R5, R9, R12 gắn chặt với đồng hồ và "câu chuyện hãng" |
| Planning (`PS-xx`, xếp hạng drama/bài học/tranh luận/nguồn) | **Viết lại** | Tiêu chí xếp hạng khác hẳn khi chủ đề là một luận điểm đang hot |
| `watch-kit/`, `publish/module` (thương hiệu "Dart Media"), giọng Vbee quảng cáo | **Bỏ hoặc làm lại** | |

Điểm khác quan trọng nhất không nằm ở kỹ thuật: kênh cũ kể chuyện **đã xảy ra, đã có nguồn**, nên chạy chậm, duyệt kỹ được. Kênh mới bàn chuyện **đang xảy ra**, có hạn dùng tính bằng ngày, và sản phẩm chính là **lập trường của bạn**. Hai điều này làm đổi luật trung thực, nhịp làm việc và cách chọn đề tài. Phần còn lại là việc kỹ thuật quen thuộc.

## 2. Chủ đề của ví dụ AI là gì? (câu bạn hỏi)

Ví dụ của bạn gồm bốn lớp lẫn vào nhau. Tách ra thì rõ:

| Lớp | Với ví dụ của bạn | Vai trò trong kênh |
|---|---|---|
| **Mảng chủ đề** | Công nghệ và xã hội, cụ thể là **tương lai việc làm** (AI và lao động) | Để xếp series, tìm khán giả |
| **Luận điểm đang hot** | "AI sẽ thay thế con người, ai cũng mất việc" | Đơn vị làm tập. Tương đương dòng `PS-xx` ở kênh đồng hồ |
| **Lập trường của bạn** | "AI lấy việc cũ nhưng tạo việc mới" | Sản phẩm của kênh. Luôn là **ý kiến** (nét đỏ, "theo mình") |
| **Cách lập luận** | **Tiền lệ lịch sử**: các cuộc cách mạng công nghiệp trước đều diễn ra theo kiểu này | Phần "bằng chứng" của tập |

**Tên gọi cho kiểu tập này: "phản biện một luận điểm đang viral, bằng lịch sử và số liệu".** Đây không phải tin tức (không chạy theo sự kiện), không phải tranh cãi cảm tính (có dẫn chứng), cũng không phải bài giảng (có lập trường rõ). Khung chung của mọi tập có thể là:

1. **Luận điểm đang viral** và vì sao nhiều người tin (nói công bằng, không giễu).
2. **Phiên bản mạnh nhất của phía bên kia** (steelman): phần đúng của nỗi lo.
3. **Bằng chứng:** tiền lệ lịch sử, số liệu, nghiên cứu.
4. **Chỗ lập luận của mình yếu** (ví dụ: "lần này khác?", chuyển đổi đau với người trong cuộc, thời gian chuyển đổi).
5. **Phán quyết "theo mình"** và một câu hỏi gửi người xem.

Với AI, lưu ý để lập trường của bạn đứng vững: so sánh với tiền lệ là lập luận hợp lý nhưng **không phải bằng chứng quyết định** (phía bên kia luôn có thể nói "lần này khác"). Kịch bản nên nói thẳng điều đó thay vì giấu. Các hướng cần mở nguồn khi research (chưa kiểm chứng, đừng trích từ trí nhớ): nghiên cứu của David Autor và cộng sự về tỉ lệ việc làm hiện nay nằm trong nghề chưa tồn tại năm 1940; chuyện số nhân viên giao dịch ngân hàng Mỹ sau khi có máy ATM; các thảo luận của sử gia kinh tế về giai đoạn đầu Cách mạng Công nghiệp ở Anh, khi lương thực tế đình trệ nhiều thập niên dù năng suất tăng. Mục cuối đặc biệt quan trọng vì nó là chỗ "tiền lệ lịch sử" cũng có phần đau.

Danh sách mảng chủ đề đề xuất để chọn series (chủ kênh quyết): việc làm và AI; tiền và lạm phát; nhà ở; giáo dục và bằng cấp; mạng xã hội và sức khoẻ tinh thần; quy tắc công nghệ (quyền riêng tư, nền tảng lớn); văn hoá mạng (xu hướng, drama). Nên bắt đầu **một hai mảng** có tính lâu dài như việc làm và tiền, đừng chạy theo mọi trend.

## 3. Đánh giá chi tiết theo dây chuyền

Ký hiệu: **D** dùng nguyên, **S** sửa vừa, **V** viết lại.

| Bước hiện tại | Skill / file | Mức | Việc cần làm với kênh mới |
|---|---|---|---|
| Chọn tập, xếp hạng | `research-to-planning`, `phrase_NN_planning.md` | **V** | Tiêu chí mới: độ hot, hạn dùng, bạn có lập trường và có bằng chứng không, rủi ro. Thêm cột "hạn dùng" và "loại" (lâu dài hay chớp nhoáng). Mã ID đổi tiền tố, ví dụ `TP-01`. Nên thêm bước **quét trend** (nguồn nào, ai chạy, tần suất) mà kênh cũ không cần |
| Research | `channel-slate-research`, `channel-slate-review` | **S/V** | Từ "hồ sơ hãng" sang "hồ sơ luận điểm": ai nói gì, ngày nào, số liệu, tiền lệ, phản biện mạnh nhất. Bảng claim và nhãn giữ được, **thêm loại claim**: "lời của ai đó" (trích kèm nguồn, ngày), "số liệu", "tiền lệ lịch sử", "dự đoán" (không bao giờ ghi là chắc chắn) |
| Thu evidence | `channel-slate-evidence`, `channel-evidence-review` | **V** | Không còn ảnh đồng hồ. Thay bằng: biểu đồ và bảng số liệu, tiêu đề báo, ảnh lịch sử (Wikimedia, bảo tàng), trích văn bản, ảnh chụp bài đăng công khai của người có tên tuổi. Bỏ mục tiêu "8–10 ảnh đồng hồ" (R12.7) |
| Fact-check độc lập | _chưa có_ | **Nên có ngay** | Ở kênh cũ có thể trì hoãn. Kênh mới nói về người thật, số liệu thật, nên fact-check độc lập là bước đáng làm trước tiên |
| Lập outline, viết kịch bản | `channel-script-planning(-review)`, `channel-script-write` | **S** | Khung nhịp truyện ("hook, đáy, cú ngoặt, cái giá") đổi thành nhịp lập luận (mục 2). Quy tắc viết để nghe, thẻ cảm xúc, `script.vi.txt`, trace giữ nguyên |
| Review kịch bản | `channel-script-viewer-review`, `channel-script-honesty-check`, `channel-script-apply-review` | **S** | Honesty-check đối chiếu câu với claim vẫn dùng được. Thêm kiểm: có steelman chưa, chỗ yếu của mình đã nói chưa, có nhắm vào cá nhân không, số liệu có ngày và đơn vị chưa |
| Kế hoạch dựng, render | `channel-video-plan(-review)`, `channel-video-render` | **D** | Giữ. Chỉ cần thêm hình vẽ mới (mục 5) |
| Xuất bản | `channel-publish-*` | **S** | Đổi mẫu tiêu đề, thumbnail. Tiêu đề bình luận dễ trượt sang giật tít, cần luật riêng |
| Giọng đọc | `tools/voice`, Vbee | **S** | Kênh ý kiến cần **một giọng/nhân vật nhất quán**; giọng quảng cáo hiện tại có thể không hợp. Cần nghe thử và chọn lại |
| Tự động hoá | `tools/auto`, `tools/ci`, `auto-workflow.config.json` | **S** | Logic chọn tập theo Status dùng được. Phải thêm làn chạy nhanh (mục 4) |
| Thương hiệu | `publish/module`, `tools/render/module/brand.html` | **V** | Tên kênh, intro, outro |

### Về "thư viện lemo-opuscar" (làm rõ một điểm)

Trong repo này, lemo-opuscar là công cụ ngoài, **chỉ làm render, âm thanh, ghép** (ghim commit `439b98a`, xem [lemo-opuscar-fork.md](lemo-opuscar-fork.md)). Nét vẽ tay bạn đang dùng **không đến từ lemo** mà từ thư viện của chính repo: [tools/render/ink.py](../tools/render/ink.py) cùng `page.html`. Thư viện đó đã có người, nhà máy, tờ văn bản, cái cân, trục thời gian, mũi tên, ô sơ đồ, dấu hỏi, tia chớp, khá hợp cho bình luận. Lemo còn 99 phong cách khác (ví dụ `chalkboard`, `briefing-board`, `comic-history`, `dataviz`, `hardcore-info`); nếu sau này muốn đổi hẳn nét vẽ thì đó là kho để tham khảo, nhưng **không cần đổi** để bắt đầu. Phong cách "sổ tay điều tra, đen = sự kiện, đỏ = ý kiến" hợp với kênh bình luận hơn cả kênh cũ, vì kênh mới sống bằng việc tách sự kiện khỏi ý kiến.

## 4. Rủi ro và điểm khác biệt lớn

### 4.1. Tính thời sự đấu với nhịp làm việc hiện tại
Luồng cũ: cron tối thứ Hai, ba giai đoạn, mỗi giai đoạn chờ bạn duyệt qua PR, một tập tốn khoảng 80% một cửa sổ 5 giờ của gói đăng ký. Trend có thể nguội trong vài ngày. Hai cách xử lý, không loại trừ nhau:

- **Chọn đề tài "hot nhưng dai"** (AI và việc làm, giá nhà, lạm phát, bằng cấp): tranh luận kéo dài nhiều tháng, nhịp tuần vẫn kịp. **Đề xuất bắt đầu bằng loại này.**
- **Làn chạy nhanh** cho trend chớp nhoáng: chỉ một chương (một video TikTok), hồ sơ research rút gọn, duyệt G1 và G2 gộp. Chỉ làm sau khi pilot cho biết thời gian và token thật.

### 4.2. Luật trung thực phải mở rộng, không nới lỏng
Luật hiện có (R2, R3, R5, R6 đen/đỏ) **tốt hơn nhu cầu**: tách sự kiện khỏi ý kiến chính là xương sống của kênh bình luận. Cần **thêm**:

1. **Bắt buộc có phiên bản mạnh nhất của phía bên kia** và nói rõ chỗ lập luận của mình yếu. Không nói được thì chưa đủ điều kiện làm tập.
2. **Phản biện ý, không phản biện người.** Không chọn một cá nhân bình thường làm bia. Với người của công chúng: chỉ trích lời nói công khai, có nguồn và ngày, không cắt ngữ cảnh.
3. **Dự đoán không phải sự kiện.** Câu về tương lai luôn gắn nhãn dự đoán và ai dự đoán.
4. **Số liệu phải kèm năm, đơn vị, nơi đo**, và nói được "đo cái gì". Biểu đồ vẽ tay chỉ dựa trên số có nguồn (R6.1.4 đã có, giữ).
5. **Tiền lệ lịch sử là lập luận, không phải bằng chứng.** Nói đúng như vậy trong lời kể.
6. **Chọn dẫn chứng công bằng:** ghi trong research những dẫn chứng chống lại lập trường của mình mà bạn đã tìm thấy, và tập phải nhắc đến chúng. Đây là chống chọn lọc dẫn chứng.

### 4.3. Bản quyền và quyền riêng tư của evidence
Ảnh đồng hồ có rủi ro bản quyền. Evidence mới có thêm: ảnh chụp bài đăng mạng xã hội (có thể lộ danh tính, dễ bị gỡ), tiêu đề và ảnh báo (bản quyền báo chí), biểu đồ của tổ chức khác. Cần viết lại R9: ưu tiên **tự vẽ lại biểu đồ từ số liệu công khai kèm nguồn**, tránh chụp bài đăng của cá nhân thường, xoá hoặc che tên người không phải nhân vật công chúng.

### 4.4. Đề tài nhạy cảm
Chính trị, sức khoẻ, tài chính cá nhân, tôn giáo, các vụ việc đang điều tra: kênh bình luận dễ bước vào đây. Các nền tảng có chính sách riêng, và sai ở đây tốn kém hơn sai về đồng hồ. Đề xuất **danh sách đề tài tạm không làm** để chủ kênh chốt trước khi chạy tự động (mục 7).

### 4.5. Kênh ý kiến cần "con người" đứng sau
Kênh cũ không cần nhân vật vì câu chuyện là ngôi sao. Kênh mới bán góc nhìn "theo mình", nên giọng và cách xưng hô phải nhất quán và có thể nhận ra. Việc này không chỉ là chọn giọng Vbee mà còn là **bản mô tả giọng kênh** (cách chào, cách nhận sai, mức hài, mức quyết đoán). Có thể dùng skill `bmad-creative-agent-director` (voice bible) để làm phần này.

### 4.6. Tách khỏi dữ liệu kênh cũ
Repo đang chứa tập PS-01, PS-02, PS-06 và các tài liệu về đồng hồ. Trộn hai kênh trong một repo sẽ làm skill (tên chung `channel-*`) và `CLAUDE.md` lẫn lộn, và workflow tự động có thể chọn nhầm tập. Xem quyết định ở mục 6.

## 5. Việc kỹ thuật cụ thể

1. **`ink.py` thêm hình cho dữ liệu:** cột (`bars`), đường (`line_chart`), thanh so sánh hai giá trị, biểu đồ bánh đơn giản, nhãn nguồn dưới biểu đồ. Hiện chỉ có đường, cung và hình khối, vẽ biểu đồ phải dùng `path` ước chừng, mà R6.1.0 đã cấm kiểu đó. Các hình số liệu **chỉ nhận số từ claim có nguồn** (kiểm trong `check_plan.py`).
2. **Hình người và biểu tượng bổ sung** hợp chủ đề mới: máy tính/robot, điện thoại, tờ tin, loa, đám đông, đồ thị đi lên/xuống, bảng phiếu bầu.
3. **Gỡ hoặc đóng gói:** `watch-kit/`, hình `watch` và `bank` trong `page.html` và `ink.py` (có thể giữ vì vô hại).
4. **`check_plan.py` và các kiểm tra tự động** đang giả định có ảnh evidence kiểu "chữ" và "ảnh"; xem lại với loại evidence mới (biểu đồ).
5. **Giọng và `pronounce.json`:** từ vựng kênh mới là tiếng Anh về công nghệ (AI, GPT, startup…) khác tên hãng Thuỵ Sĩ; cần thêm từ điển phát âm.
6. **`tools/auto`:** đổi tên tập `PS-` thành tiền tố mới; thêm cột "hạn dùng" để cron bỏ qua tập đã nguội.
7. **Hạ tầng:** khoá Vbee, R2, token Claude, token lemo giữ nguyên nếu dùng chung tài khoản; nếu tách repo, phải nhập lại secret ở repo mới.

## 6. Quyết định cần chủ kênh chốt trước khi bắt tay

| # | Câu hỏi | Đề xuất của mình | Lý do |
|---|---|---|---|
| 1 | **Repo riêng hay chung?** | **Repo mới** (sao chép từ repo này, bỏ nội dung đồng hồ) | Tên skill, `CLAUDE.md`, luật kênh và workflow tự động đều là cấp kênh. Chung repo thì phải thêm lớp `channels/<tên>/` ở mọi chỗ, tốn công hơn việc sao chép. Nếu sau này muốn dùng chung động cơ, tách động cơ ra thành repo thứ ba |
| 2 | Đơn vị sản phẩm | **Một chương = một video 3–5 phút** giữ như cũ; tập một chương là mặc định | Kênh bình luận ít khi cần nhiều chương. Hỏi lại sau pilot xem 3–5 phút có hợp không |
| 3 | Series đầu và 1–2 mảng | Việc làm và AI, và tiền | Dai, nhiều tư liệu, bạn đã có lập trường |
| 4 | Giọng kênh | Chọn 1 giọng, viết bản mô tả giọng | Mục 4.5 |
| 5 | Đề tài không làm | Chính trị đảng phái, tôn giáo, y tế chữa bệnh, vụ án đang điều tra, đời tư cá nhân | Rủi ro lớn nhất, ít lợi cho giai đoạn đầu |
| 6 | Có làn chạy nhanh ngay không | **Chưa.** Chỉ sau pilot | Cần số đo thật |
| 7 | Tên kênh, tiền tố ID | Bạn chọn; ID đề xuất `TP-NN` | |

## 7. Kế hoạch thực hiện

Mỗi giai đoạn có tiêu chí xong. Kích cỡ: S nhỏ, M vừa, L lớn (ước lượng thô).

### Giai đoạn 0: Chốt quyết định (S)
Trả lời bảng ở mục 6. **Xong khi** chủ kênh ghi lựa chọn vào file này hoặc vào `channel-spec.md` bản mới.

### Giai đoạn 1: Dựng repo mới và dọn (M)
- Sao chép cấu trúc; bỏ `watch-kit/`, `episodes/`, `channel_planning/deep-research/`, `publish/` của kênh cũ; giữ `tools/`, `.claude/skills`, `.agents/skills`.
- Sửa `CLAUDE.md` (tên kênh, ngôn ngữ, quy tắc riêng). Giữ phần chế độ chạy không giám sát.
- **Dọn git trước (chủ kênh chốt 2026-12-22, làm đầu tiên của giai đoạn này).** Kiểm tra ngày 2026-12-22: repo `ai-media-content` hiện chỉ có **1 commit** ("init project"), `.git` khoảng 106 MiB, **không có file khoá nào được theo dõi** (chỉ có `.env.example`), nên mối lo 2,3 GB lịch sử của repo cũ `ai-historical-video` **không áp dụng cho repo này**. Việc còn lại:
  1. Gỡ khỏi git những thứ không thuộc kênh mới: `working-space/episodes/` (PS-01, PS-02, PS-06: khoảng 748 file), `working-space/channel_planning/deep-research/`, `working-space/publish/media`, `working-space/watch-kit/`, intro/outtro/banner của kênh cũ (`publish/module`, khoảng 14 MB mp4 và png). Dùng `git rm`, không viết lại lịch sử.
  2. Xoá file rác đang được theo dõi: `PS-06/script/section_02/video.mp4.12658.part.mp4` (file tải dở).
  3. Rà `.gitignore` cho kênh mới (đã chặn video, voice, `.env`); thêm dòng cho loại file mới (biểu đồ, bản quét trend nếu nặng).
  4. Chạy `git count-objects -vH` sau khi xong để ghi số đo vào `LOG.md`.
  5. Kênh cũ `ai-historical-video` (68 commit, 2,3 GB): việc dọn lịch sử ở hướng dẫn trong repo cũ vẫn là việc riêng của kênh đó, **không chặn kênh mới**. Làm khi nào tuỳ chủ kênh; nếu làm thì theo đúng hướng dẫn trong file đó (sao lưu mirror trước, tắt branch protection tạm thời).
- **Xong khi:** repo mới chạy được `preflight.sh` mà không còn nhắc tới đồng hồ trong `CLAUDE.md`, `README`, config.

### Giai đoạn 2: Luật và spec của kênh mới (M)
- Viết `channel-rules.md` bản mới: giữ R2, R6, R7, R8, R10, R11; viết lại R1, R3 (thứ hạng nguồn: số liệu chính thức, nghiên cứu có bình duyệt, báo uy tín, rồi mới đến bài đăng), R4, R5, R9, R12; thêm các luật mục 4.2 và 4.3.
- Viết `channel-spec.md` bản mới: bảng sản phẩm, dây chuyền, định dạng file claim (thêm loại claim), evidence mới.
- **Xong khi:** chủ kênh duyệt hai file; không còn mâu thuẫn giữa luật và spec.

### Giai đoạn 3: Chỉnh skill (L)
Theo thứ tự, làm xong bước nào chạy thử được bước đó:
1. `research-to-planning` thành `trend-to-planning` (+ bước quét trend, tiêu chí xếp hạng mới).
2. `channel-slate-research` và `channel-slate-review`: hồ sơ luận điểm, loại claim mới, mục "phiên bản mạnh nhất của phía bên kia".
3. `channel-slate-evidence` và `channel-evidence-review`: evidence dạng số liệu, biểu đồ, tiêu đề, ảnh lịch sử.
4. Skill fact-check độc lập (mới).
5. `channel-script-planning`, `channel-script-write`, `channel-script-honesty-check`, `channel-script-viewer-review`: nhịp lập luận, kiểm steelman và chỗ yếu.
6. `channel-publish-pack`: mẫu tiêu đề, thumbnail.
7. Chạy `bmad-eval` hoặc thử tay từng skill trên một đề tài thật.
- **Xong khi:** mỗi skill sửa đã chạy thử trên đề pilot và đầu ra qua được review của chủ kênh.

### Giai đoạn 4: Công cụ (M)
- Thêm hình dữ liệu vào `ink.py`, kiểm trong `check_plan.py`.
- Chọn giọng, viết `pronounce.json` cho từ vựng công nghệ, làm brand mới (`brand.html`, intro, outro).
- **Xong khi:** render thử một đoạn 60 giây có biểu đồ và hình người, nghe và xem thấy ổn.

### Giai đoạn 5: Tập pilot (M)
- Đề pilot: chính ví dụ AI và việc làm của bạn, đi qua **toàn bộ** các bước bằng tay có Claude, có G1 và G2 thật.
- Ghi vào `LOG.md`: thời gian, token, số vòng sửa, chỗ nào luật chưa đủ.
- **Xong khi:** có một video hoàn chỉnh, chủ kênh hài lòng, và có danh sách chỉnh luật/skill rút ra từ pilot.

### Giai đoạn 6: Tự động hoá (M)
- Chỉnh `tools/auto`, `auto-workflow.config.json`, workflow GitHub Actions cho kênh mới; thêm cột hạn dùng.
- Chỉ sau khi có số đo từ pilot mới quyết định có làn chạy nhanh không.
- **Xong khi:** một lượt dry-run và một lượt chạy thật cho tập thứ hai không cần bạn can thiệp ngoài hai lần duyệt PR.

## 8. Gợi ý khung tập pilot (để bạn hình dung, chưa phải kịch bản)

Luận điểm: "AI sẽ thay thế con người, ai cũng mất việc". Lập trường: AI lấy việc cũ và mở việc mới.

| Chương/nhịp | Việc | Loại điểm tranh luận (R5) | Cần research gì |
|---|---|---|---|
| Hook | Câu viral và con số về nỗi lo (khảo sát, tiêu đề) | | Nguồn khảo sát, ngày đăng |
| Vì sao người ta lo | Phần đúng của nỗi lo, nói công bằng | | Công việc nào đang bị tự động hoá thật |
| Tiền lệ | Các làn sóng tự động hoá trước | 3 (đánh giá) | Nguồn sử kinh tế, số liệu việc làm theo thời kỳ |
| Chỗ đau | Chuyển đổi không êm; ai thiệt | | Nghiên cứu về giai đoạn chuyển đổi |
| "Lần này khác?" | Phía bên kia mạnh nhất | 4 (giả định) | Lập luận của người theo thuyết "lần này khác" |
| Phán quyết | "Theo mình…" và câu hỏi cho người xem | 5 (lựa chọn của người xem) | |

Các mục "cần research" ở đây là câu hỏi, không phải khẳng định.

## 9. Việc mình có thể làm tiếp ngay

Chưa làm gì ngoài file này. Nếu bạn chốt mục 6, bước tiếp theo hợp lý nhất là giai đoạn 2 (viết lại `channel-rules.md` và `channel-spec.md` bản kênh mới) vì mọi skill phụ thuộc vào hai file đó. Nếu muốn thử trước khi dọn repo, mình có thể chạy research thử cho đề AI và việc làm bằng skill `channel-slate-research` hiện có để xem phải sửa gì.

## 10. Quyết định đã chốt (2026-12-22)

Chủ kênh đồng ý toàn bộ đề xuất ở mục 6:

| # | Quyết định |
|---|---|
| 1 | Repo mới, sao chép từ repo này, bỏ nội dung đồng hồ |
| 2 | Một chương = một video 3–5 phút; tập một chương là mặc định, xem lại sau pilot |
| 3 | Series đầu: việc làm và AI, và tiền |
| 4 | Chọn một giọng, viết bản mô tả giọng |
| 5 | Đề tài không làm: chính trị đảng phái, tôn giáo, chữa bệnh y tế, vụ án đang điều tra, đời tư cá nhân |
| 6 | Chưa làm làn chạy nhanh, chờ pilot |
| 7 | Tên kênh: **Dart Media** (trùng tên đang có trong `publish/module/channel_infomation.json`). Tiền tố ID: **`TP-NN`** (N là số) |

**Định vị kênh:** bình luận có dẫn chứng. Câu định vị gợi ý: "Chuyện gì đang ồn ào? Mình xem lại bằng số liệu và lịch sử, rồi nói ý mình." Gọi theo góc nhìn cố định, không gọi theo chủ đề. Năm tiêu chí chọn đề: đang được quan tâm (có tín hiệu kiểm tra được), có hai phía thật, có dẫn chứng kiểm chứng được, chủ kênh có hoặc có thể có lập trường, chưa bị làm nhàm. Mẫu gọi tìm chủ đề: [template-deep-recon-find-topics.md](template-deep-recon-find-topics.md). Kết quả quét chỉ để chọn đề; chủ kênh lọc lại bằng workflow trên máy.

## 11. Chạy hai kênh chung tài khoản (đánh giá 2026-12-22)

Số liệu giá và quota lấy từ [auto_workflow_planning/weekly-automation.md](auto_workflow_planning/weekly-automation.md) (đã xem ngày 2026-12-18), chưa đo cho kênh mới. Kiểm lại giá hiện hành trước khi dựa vào.

**Kết luận:** chạy được hai kênh, mỗi kênh một tập mỗi tuần. Chỗ chặt nhất là quota Claude, không phải R2 hay GitHub.

| Tài nguyên | Phân tích | Quyết định của chủ kênh |
|---|---|---|
| R2 | Miễn phí 10 GB, phần vượt $0,015/GB/tháng, không tính egress. Mỗi tập 300 MB, hai kênh thêm khoảng 2,6 GB/tháng: đầy sau khoảng 4 tháng, sau đó khoảng $0,30/tháng cho 30 GB. Kênh watch đo được 0,7–1,5 GB/tập nếu giữ file trung gian, nên cần đối chiếu 300 MB là bản cuối hay gồm trung gian | **Tạo dự án/bucket R2 mới** cho kênh mới, token riêng. Quy tắc dọn file trung gian sau khi đăng |
| GitHub Actions | Repo private: 2.000 phút/tháng (Free) hoặc 3.000 (Pro), tính chung cho cả tài khoản. Ước tính 250–500 phút/tháng mỗi kênh, hai kênh 500–1.000 phút. **Chưa đo trên runner thật**; runner yếu hơn máy cá nhân nên render có thể lâu hơn. Dùng runner Linux (macOS tính gấp 10) | Không đủ thì **mua gói Pro** (xem lưu ý về tài khoản thứ hai ở mục 12) |
| Quota Claude | Một tập chạy hết các bước tốn khoảng 80% một cửa sổ 5 giờ của gói Pro (Sonnet 5.5). Hai kênh dùng chung một token. Giới hạn theo tuần của gói chưa kiểm | **Xếp lịch cách nhau 1 ngày**; không tự dùng Claude trong khung giờ cron. Hết quota thì dừng, không thử lại (đã có trong CLAUDE.md) |
| Vbee | 250 nghìn ký tự/tháng, mỗi tập 10–15 nghìn, hai kênh khoảng 40–60 nghìn/tháng. Đơn vị "ký tự" còn cần xác nhận | Giữ |
| Secret | Secret GitHub theo từng repo | Nhập lại khoá R2 mới, Vbee, token Claude, token lemo ở repo mới |

**Việc đo bắt buộc trong vài tuần đầu:** (1) số phút GitHub mỗi tập trên runner thật; (2) mức dùng quota Claude theo ngày và theo tuần khi hai kênh chạy xen kẽ; (3) dung lượng R2 thực tế mỗi tập của kênh mới.

## 12. Các lo ngại còn mở

Đã chốt hướng ở các mục trên; các mục sau cần chủ kênh hoặc người có chuyên môn xác nhận, mình chưa kiểm chứng.
Phản hồi của chủ kênh 2026-12-22: (1) token gói đăng ký dùng chung: chủ kênh tin là ổn vì người quen đã dùng như vậy, chưa đọc điều khoản; (2) điều khoản GitHub: chủ kênh xử lý sau; (3) chính sách nền tảng: chủ kênh kiểm duyệt nội dung trước, không đăng thông tin nhạy cảm hoặc chưa kiểm duyệt; (4) quy định Việt Nam: như mục 3; (5) thời gian duyệt: chủ kênh xác nhận đủ. Mình không đánh giá được điều khoản của bên thứ ba thay chủ kênh.

1. **Tài khoản GitHub thứ hai để lách quota:** theo hiểu biết của mình, điều khoản GitHub không cho một người giữ nhiều tài khoản miễn phí. Nên mua gói trả phí hơn là tạo tài khoản mới. Cần đọc điều khoản hiện hành trước khi làm.
2. **Dùng token gói đăng ký trong tự động hoá cho hai kênh:** điều khoản ghi là cần đọc lại (đã có trong weekly-automation.md). Hai kênh chung token làm rủi ro này lớn hơn.
3. **Chính sách nền tảng với nội dung làm hàng loạt và giọng AI** (YouTube, TikTok): có thể yêu cầu gắn nhãn nội dung AI hoặc hạn chế kiếm tiền với nội dung lặp. Cần đọc chính sách hiện hành trước khi đăng.
4. **Quy định của Việt Nam về thông tin sai lệch và nội dung nhạy cảm trên mạng,** và rủi ro phỉ báng khi nêu tên người: mình không phải luật sư, cần chủ kênh tự kiểm hoặc hỏi người có chuyên môn.
5. **Thời gian duyệt của chủ kênh:** hai kênh nghĩa là hai nhịp duyệt G1 và G2 mỗi tuần; kiểm tra xem có đủ thời gian không.
6. **Lịch sử git nặng của repo cũ:** đã kiểm, repo mới chỉ có 1 commit, không bị ảnh hưởng (xem giai đoạn 1). Việc dọn repo cũ tách riêng.
