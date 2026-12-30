# Chạy tự động

Hai giai đoạn, hai lần chủ kênh duyệt. Merge Pull Request là duyệt.

| Workflow | Khi nào chạy | Làm gì |
|---|---|---|
| `1. Nội dung` | Bấm tay; hoặc 00:17 thứ 4 do [Cloudflare bấm chạy](../timer/readme.md) | Hàng chờ dưới 3 tập thì tìm tập mới. Rồi làm tập `⬜` đầu tiên: research, dàn ý, lời, cổng, chia cảnh, gói đăng (tiêu đề và bìa cho video dài và từng phần, có phiên khác chấm lại). Mở PR để duyệt lời |
| `2. Video` | Tự chạy khi PR trên được merge; bấm tay để làm lại hay đọc lại vài dòng | Thu giọng, dựng, ghép, làm bản TikTok từng phần, điền mốc chương. Không gọi Claude. Mở PR để duyệt video |
| `Tìm tập` | Bấm tay | Chỉ thêm tập vào bảng planning |
| `Thử máy chủ` | Bấm tay | Chạy khô cả chuỗi bằng tập mẫu, không tốn hạn mức Claude |

Còn nhánh `auto/...` chưa merge vào `main` thì không tự làm tập mới, dù đã có PR hay chưa. Bỏ một nhánh thì xoá nó. Chạy tay có ghi mã tập vẫn chạy.

Hỏng, bị huỷ hay quá giờ thì phần đã làm được đẩy lên nhánh `auto/...`. Máy GitHub chết hẳn thì mất bước đang chạy. R2 chỉ giữ video của lần dựng trọn vẹn (`<tập>/`) và nhật ký đã bỏ ảnh, nén gzip (`logs/`).

## Chưa ưng thì sao

- **Lời, hình hoặc gói đăng:** chép [owner-review.md](../../docs/templates/owner-review.md) vào thư mục tập trên nhánh của PR, viết ý, chạy lại `1. Nội dung` với mã tập. Hoặc sửa thẳng `script.vi.txt` trên nhánh rồi chạy lại.
- **Giọng:** chạy lại `2. Video`, ô đọc lại ghi `phần:dòng`, ví dụ `2:5,7`.
- **Hết hạn mức 5 giờ của Claude:** máy tự chờ tới giờ mở lại rồi làm tiếp bước đang dở. Không kịp giờ của job (320 phút, `Tìm tập` 70 phút) hoặc hết hạn mức tuần thì dừng, báo giờ mở lại nếu biết. Trong lúc chờ, workflow vẫn hiện là đang chạy; huỷ thì không mất phần đã làm. Chạy trên máy thì không chờ, trừ khi đặt `AUTO_MINUTES`.
- **Dừng giữa chừng:** chạy lại với đúng mã tập, máy đi tiếp từ bước dở. Bước đã lỗi hai lần thì bị khoá; ghi tên bước vào ô `redo` để mở.

## Chạy trên máy

```sh
python3 working-space/tools/auto/stage1.py --dry-run --no-remote --tap TP-01      # trên một bản clone sạch
python3 working-space/tools/auto/stage2.py make TP-01 --thu                      # sau lệnh trên: giọng và video thật của tập mẫu
python3 working-space/tools/auto/stage2.py get TP-01                             # tải video từ R2
python3 working-space/tools/auto/run_step.py write TP-01                         # xem lời giao việc của một bước
```

`stage1.py` đổi nhánh và trả lại file ngoài phạm vi, nên nó từ chối chạy khi thư mục còn thay đổi chưa commit.

## File

`steps.json` lời giao việc từng bước · `run_step.py` mở một phiên Claude · `checks.py` phép kiểm sau mỗi bước · `stage1.py`, `stage2.py` hai giai đoạn · `repo.py` git và PR · `select_episode.py`, `set_status.py` bảng planning · `fake_claude.py` Claude giả, dùng `tests/auto/tap_mau` · `probe_shell.py` thử quyền chạy lệnh của Claude Code. Model đổi ở `channel_planning/auto-workflow.config.json`.

## Khoá trong GitHub Secrets

`CLAUDE_CODE_OAUTH_TOKEN` (giai đoạn 1), `LEMO_TOKEN` (chỉ đọc repo lemo-opuscar), `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET` (giai đoạn 2). Claude chỉ nhận khoá của chính nó. Repo cần bật: Settings, Actions, General, "Allow GitHub Actions to create and approve pull requests".
