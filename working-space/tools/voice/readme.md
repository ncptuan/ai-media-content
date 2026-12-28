# Voice: tạo giọng đọc cho kịch bản

`render_voice.py` đọc một file kịch bản (`script.vi.txt`) và xuất ra một file mp3 giọng đọc.
**Giọng của kênh: VieNeu-TTS, giọng Phạm Tuyên**, chạy ngay trên máy (chủ kênh chọn ngày 2026-12-26). Luôn thêm `--engine vieneu`, vì mặc định của công cụ vẫn là ElevenLabs.

Có năm engine (vieneu: đọc từng dòng rồi nối thành một bản liền; edge, azure, vbee: gen từng câu; elevenlabs: mặc định gen cả chương một lượt, xem mục ElevenLabs):

| Engine | Chi phí | Ghi chú |
|---|---|---|
| **`vieneu` (giọng của kênh)** | Miễn phí, không cần mạng | Giọng Việt chạy trên máy. Xem mục VieNeu. |
| `edge` (khuyên dùng để thử) | Miễn phí | Giọng `vi-VN-HoaiMyNeural`, đọc tên tiếng Anh khá tốt. Dùng endpoint không chính thức của Microsoft, **chưa rõ quyền dùng thương mại**. |
| `elevenlabs` (mặc định) | Trả phí | Cần API key và voice ID. Hiểu tag cảm xúc ở model v3. |
| `vbee` | Trả phí (credit) | Giọng Việt, có giọng cộng đồng như NoNa Phạm. Xem mục Vbee. |

Edge TTS gọi endpoint không chính thức của Microsoft, không có giấy phép dùng thương mại rõ ràng, nên chỉ dùng để thử.

## Chạy với VieNeu (giọng của kênh)

Từ thư mục gốc của repo:

```bash
python3 working-space/tools/voice/render_voice.py \
  working-space/episodes/scenario/TP-XX/script/section_XX/script.vi.txt \
  --engine vieneu \
  --out working-space/episodes/scenario/TP-XX/script/section_XX/voice.mp3
```

Một chương hai phút mất khoảng hai phút trên Apple M3 Pro. Lệnh làm ba việc:

1. **Đọc từng dòng kịch bản.** Các câu trong một dòng được đọc liền một hơi, nên đừng tách câu đùa ra khỏi câu dẫn của nó.
2. **Nghe lại bằng whisper.** Dòng nào lệch chữ thì đọc lại, nhiều nhất sáu lần, rồi giữ bản rõ nhất.
3. **Nối thành một bản liền rồi cắt câu** bằng `tools/align/align_longtake.py`. File ra giống hệt kiểu ElevenLabs một lượt, nên các bước dựng hình không phải đổi gì.

Cuối lệnh in ra những dòng whisper vẫn nghe lệch. **Nghe các dòng đó bằng tai:** có khi whisper nghe nhầm ("nhặt" thành "nhạt", giọng macOS cũng bị), có khi giọng này đọc không rõ thật. Chữ "goá" luôn bị đọc thành "quá", viết kiểu nào cũng vậy, nên hãy dùng chữ khác ("đã hai đời chồng").

| Muốn | Làm |
|---|---|
| Đọc lại dòng 12 và 15 vì nghe chưa ưng | Chạy lại lệnh trên, thêm `--reroll 12,15`. Các dòng khác giữ nguyên |
| Nghỉ lâu hơn trước hoặc sau câu đùa | Thêm thẻ `[beat]` vào **cuối** dòng: nghỉ thêm 0,3 giây sau dòng đó. Engine khác bỏ qua thẻ này |
| Đổi quãng nghỉ chung giữa các dòng | `--pause 0.6` (mặc định 0,6 giây) |
| Thử một câu | `~/.venvs/vieneu/bin/python working-space/tools/voice/vieneu_tts.py "Xin chào." --out /tmp/t.wav` |
| Xem hoặc thử giọng khác | `vieneu_tts.py --list-voices`, rồi `--vieneu-voice "Tên giọng"` |

- **Tốc độ:** model không tự đọc chậm được, nên bản ghép xong (cả quãng nghỉ) được kéo còn 0,9 lần, giữ nguyên cao độ. Đổi cho cả kênh ở `VIENEU_TEMPO` trong `render_voice.py` (và `CHAM` trong `tools/render/toon/dung.py`); nghe thử thì thêm `--tempo 1`.
- Các thẻ cảm xúc như `[wry]` chỉ để người viết nhớ, giọng này không đọc theo.
- **Bản đã duyệt không tự đổi.** Cùng chữ, cùng giọng, cùng số bản thì ra đúng một file. `voice-parts/takes.json` ghi mỗi dòng đang dùng bản số mấy; giữ file này trong git là dựng lại được y hệt.
- **Ghi nguồn khi đăng:** "Giọng đọc tạo bằng máy (VieNeu-TTS)". Đừng ghi "giọng Phạm Tuyên", người xem dễ tưởng là nhạc sĩ Phạm Tuyên.

### Cài một lần

```bash
uv venv --python 3.12 ~/.venvs/vieneu
uv pip install --python ~/.venvs/vieneu/bin/python 'vieneu==3.9.1'
HF_HUB_OFFLINE=0 ~/.venvs/vieneu/bin/python working-space/tools/voice/vieneu_tts.py "Xin chào." --out /tmp/t.wav   # tải mô hình, khoảng 570 MB
```

Giữ đúng bản 3.9.1: tên giọng đổi giữa các bản. Cần thêm `~/.venvs/align` để nghe lại và cắt câu (cách cài ở mục ElevenLabs) và `ffmpeg`. Quyền dùng, số đo và cách gỡ: [giong-doc.md](../../docs/research-ngach-giai-tri-viral/digests/giong-doc.md).

## Chạy với Edge TTS (miễn phí)

Cài một lần:

```bash
pip install edge-tts
brew install ffmpeg        # nếu chưa có
```

Chạy từ thư mục gốc của repo:

```bash
python3 working-space/tools/voice/render_voice.py \
  working-space/episodes/scenario/PS-XX/script/section_XX/script.vi.txt \
  --engine edge \
  --out working-space/episodes/scenario/PS-XX/script/section_XX/voice.mp3 \
  --pause 0.5
```

Tùy chọn:

- `--edge-voice vi-VN-NamMinhNeural`: đổi giọng (mặc định `vi-VN-HoaiMyNeural`, giọng nữ; `NamMinh` là giọng nam).
- `--rate -10%`: đọc chậm hơn (hoặc `+10%` để nhanh hơn).
- `--pause 0.4`: khoảng lặng giữa các câu, tính bằng giây (mặc định 0.25).

Cách hoạt động:

1. Bỏ nhãn `Narrator:` và tag như `[serious]` (Edge không hiểu tag).
2. Áp bảng phiên âm `pronounce.json` (ví dụ `Donzé` → `Đôn-dê`).
3. Tách thành từng câu, mỗi câu một request (timeout 25 giây, thử lại tối đa 4 lần).
4. Cắt khoảng lặng Edge tự thêm vào đầu (~0,2 giây) và cuối (~0,85 giây) mỗi câu, để `--pause` là khoảng nghỉ duy nhất giữa các câu.
5. Ghép các câu bằng ffmpeg, chèn khoảng lặng `--pause`, chuẩn hóa âm lượng.

Các file từng câu nằm trong thư mục `<tên-file-out>-parts/` cạnh file mp3, tiện nghe lại một câu.

**Vì sao tách từng câu:** gửi cả kịch bản trong một request thì stream của Edge có thể đứng giữa chừng và
làm rơi mất phần cuối mà không báo lỗi (đã gặp ở PS-01 chương 1: mất khoảng 20 giây cuối). Tách câu và
thử lại tránh được lỗi đó. Nếu một câu vẫn lỗi sau 4 lần, script dừng và in rõ câu nào, không âm thầm bỏ câu.

## Chạy với ElevenLabs (cả chương một lượt)

Cài một lần:

```bash
cd working-space/tools/voice
cp .env.example .env                  # điền ELEVENLABS_API_KEY
cp voices.example.json voices.json    # điền voice ID cho "narrator"
python3 -m venv ~/.venvs/align && ~/.venvs/align/bin/pip install mlx-whisper   # để căn câu (lần đầu tải model whisper)
```

Chạy (một lệnh, `--out` phải là `<thư mục chương>/voice.mp3`):

```bash
python3 working-space/tools/voice/render_voice.py \
  working-space/episodes/scenario/PS-02/script/section_01/script.vi.txt \
  --out working-space/episodes/scenario/PS-02/script/section_01/voice.mp3
```

Lệnh làm ba việc:

1. Gửi **cả chương trong một request** (tối đa 5000 ký tự với v3; chương dài hơn thì tách chương) và ghi `voice-parts/part_01.mp3` cùng `part_01.txt` (khoá cache: chữ, giọng, model, stability). Chạy lại mà không đổi gì thì in `cached`, không tốn credit.
2. Gọi `tools/align/align_longtake.py`: chạy whisper trên file dài, khớp từng từ với `script.vi.txt` (đã áp `pronounce.json`), rồi cắt thành `voice-parts/s_NNN.mp3` nối liền nhau, ghi `voice-parts/timing.json` (start/dur từng câu) và `words.json` (thời điểm từng từ).
3. Ghi `voice.mp3` = file dài qua bộ lọc giọng (nhịp nghỉ tự nhiên được giữ, không ghép).

In ra `khớp N/N từ`; dưới ~95% nghĩa là audio và script lệch nhau, nên nghe lại trước khi dựng.

**Vì sao một lượt, không gửi từng câu:** model v3 chọn cao độ, tốc độ và mức cảm xúc riêng cho mỗi request và không nhận `previous_request_ids` (API trả 400). Gen từng câu nghe như các mảnh ghép lại. Cả chương một lượt thì nghe như một lần đọc. Thẻ `[sad]`, `[curious]`... chỉ cần ghi một lần ở đầu đoạn đổi cảm xúc.

Mặc định là `--model eleven_v3` (giữ tag cảm xúc, stability 0.5, có phiên âm từ `pronounce.json`; xem `test/04_eleven_v3_tag_respell.mp3`). Muốn dùng model cũ: `--model eleven_multilingual_v2`. Tùy chọn khác: `--stability`, `--similarity`, `--style`, `--lang vi`.

**Thử một câu / gen từng câu:** thêm `--mode sentence` (mỗi câu một request, cache từng câu, thẻ cảm xúc lặp ở mỗi câu). Dùng để thử giọng hoặc sửa một câu, không dùng cho bản đăng.

**Sửa một câu sau khi đã có bản một lượt:** v3 không cho gen nối vào giữa, nên sửa chữ thì gen lại cả chương (cache nhận ra chữ đổi). Nghe lại trước khi dựng lại hình; mốc câu đổi nên phải chạy lại `retime.py` và `apply_alignment.py` (xem skill `channel-video-render`).

**Cả hai flow cho ra cùng một bố cục** trong thư mục chương: `voice.mp3`, `voice-parts/s_NNN.mp3`, và khi là bản một lượt thêm `part_01.mp3` + `timing.json`. Các bước sau (kế hoạch dựng, dựng hình) không cần biết giọng nào.

## Chạy với Vbee (giọng NoNa Phạm)

Vbee chạy từng câu, qua API async (Batch). Gói tài khoản hiện tại **không có API realtime**
(lỗi `This feature is not supported in user package`), nên luôn thêm `--vbee-mode async`.

### Cài một lần

1. Tạo ứng dụng ở https://studio.vbee.vn/apps (Tích hợp API, Tạo ứng dụng). Lấy **App ID** và **access token** (token có hạn, chọn lúc tạo; hết hạn thì tạo lại).
2. Ghi vào `working-space/tools/voice/.env` (file đã nằm trong `.gitignore`, không bị commit):

```
VBEE_TOKEN=<access token>
VBEE_APP_ID=<app id>
```

Hoặc `export VBEE_TOKEN=... VBEE_APP_ID=...` trong terminal (chỉ có hiệu lực trong terminal đó).
3. Cần `ffmpeg` (`brew install ffmpeg`). Không cần cài thêm thư viện Python.

### Thử một câu

Chạy từ thư mục gốc của repo:

```bash
python3 working-space/tools/voice/vbee_tts.py "Xin chào, đây là giọng Vbee." \
  --mode async --voice s_hochiminh_female_vyquangcao_advertise_vc --out /tmp/t.mp3
open /tmp/t.mp3
```

### Render một chương

```bash
python3 working-space/tools/voice/render_voice.py \
  working-space/episodes/scenario/PS-XX/script/section_XX/script.vi.txt \
  --engine vbee --vbee-mode async \
  --vbee-voice s_hochiminh_female_vyquangcao_advertise_vc \
  --speed 0.75 --pause 0.4 \
  --out working-space/episodes/scenario/PS-XX/script/section_XX/voice.mp3
```

Kết quả: `voice.mp3` và `voice-parts/s_NNN.mp3` (mỗi câu một file, cùng bố cục với edge/azure). Chạy lại mà chữ, giọng,
tốc độ không đổi thì in `cached`, không tốn credit. Sửa một câu thì chỉ câu đó được gen lại.

**Cẩn thận:** thư mục `voice-parts` đang có file của engine khác (ví dụ ElevenLabs) sẽ bị ghi đè dần. Muốn nghe thử
trước, đặt `--out /tmp/vbee-test/voice.mp3` để kết quả ra thư mục tạm.

### Tùy chọn

| Tùy chọn | Ý nghĩa |
|---|---|
| `--vbee-voice <mã>` | Mã giọng. Mặc định `hn_female_ngochuyen_full_48k-fhg` (HN Ngọc Huyền). |
| `--speed 1.0` | Tốc độ đọc, 0.25 đến 1.9. |
| `--pause 0.4` | Khoảng lặng giữa các câu (giây). |
| `--vbee-mode async` | Dùng Batch API. `auto` (mặc định) thử realtime trước, mỗi câu thừa một lần lỗi; `sync` chỉ realtime (gói hiện tại không chạy). |

Vbee không trả mốc từng từ. Phiên âm tên riêng (ví dụ `Ma-nơ-xờ-man`) vẫn lấy từ `pronounce.json`; tag như `[serious]` bị bỏ.

### Đổi giọng

- Giọng của Vbee: `python3 working-space/tools/voice/vbee_tts.py --list-voices` (thêm `--ownership COMMUNITY` hoặc `PERSONAL` để xem giọng cộng đồng hoặc giọng của riêng bạn).
- Giọng cộng đồng (như NoNa Phạm): vào thư viện giọng của Vbee, bấm "Sao chép mã giọng" rồi dùng mã đó cho `--vbee-voice`.
- Chi phí: credit = số ký tự x hệ số giọng (x1 giọng thường, x2 "nâng cao", x3 Pro). Xem số dư trong Studio.

### Lỗi thường gặp

| Lỗi | Cách xử lý |
|---|---|
| `Set VBEE_TOKEN and VBEE_APP_ID` | Chưa export hoặc chưa ghi vào `.env`. |
| `Vbee 401` | Token hết hạn hoặc sai App ID. Tạo lại token ở Studio. |
| `Vbee 400 ... not supported in user package` | Đang gọi realtime. Thêm `--vbee-mode async`. |
| `Vbee 400 ... voice` hoặc hết credit | Sai mã giọng, hoặc số dư không đủ. |
| `Vbee async: request ... not done after 300s` | Vbee chậm. Chạy lại, các câu đã xong sẽ được lấy từ cache. |
| `webhookUrl` bị từ chối | Đặt `VBEE_WEBHOOK_URL` bằng một URL thật (mặc định dùng `https://example.com/vbee-callback`, chỉ để thỏa yêu cầu của API, kết quả vẫn lấy bằng cách hỏi lại). |

## Định dạng kịch bản

- Mỗi dòng bắt đầu bằng `Narrator:`, có thể kèm tag như `[serious]`. Cuối dòng có thể thêm `[beat]` để nghỉ lâu hơn (chỉ VieNeu dùng).
- Dòng bắt đầu bằng `#` bị bỏ qua.
- Nếu muốn phiên âm tên riêng, thêm vào `pronounce.json` (khóa là cách viết gốc, giá trị là cách đọc bằng tiếng Việt).

## Xử lý lỗi thường gặp

- `edge-tts is not installed`: chạy `pip install edge-tts` trong đúng Python đang dùng.
- `ffmpeg is required`: cài ffmpeg (`brew install ffmpeg`).
- `edge-tts failed after 4 tries on: ...`: mạng chặn hoặc Microsoft giới hạn tốc độ. Chạy lại sau ít phút.
  Nếu lỗi kéo dài, endpoint có thể đã bị Microsoft đổi hoặc chặn; chuyển sang Azure (xem tài liệu trên).
