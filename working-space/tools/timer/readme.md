# dart-media-timer: hẹn giờ chạy `1. Nội dung`

Lập ngày 2026-12-29. Trạng thái: **code đã xong, chưa cài lên Cloudflare**. Cách cài ở mục 2.

Rạng sáng thứ 4 hằng tuần, Cloudflare gọi GitHub chạy `1. Nội dung` rồi nhắn kết quả vào điện thoại. Máy Mac tắt vẫn chạy.

**Vì sao không dùng lịch của GitHub:** nó chạy rất muộn, và GitHub ghi rõ lịch có thể trễ hoặc bị bỏ khi quá tải ([tài liệu](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule)). Đo ở hai repo khác của mình: muộn 7 giờ 49 phút (`ai_postcast_english_learning`, 29/12/2026) và 5 giờ 25 phút (`ai-historical-video`, 28/12/2026). Nghiên cứu đầy đủ ở `working-space/docs/hen-gio-cloudflare.md` của repo `ai_postcast_english_learning`.

## 1. Nó làm gì

| Giờ Việt Nam, thứ 4 | Việc | Chữ trong nhật ký |
|---|---|---|
| 00:17 | Từ đầu giờ chưa có lượt `1. Nội dung` nào thì gọi GitHub chạy | `started` |
| 00:32 | Có lượt rồi thì thôi, chưa có thì gọi lại | `already-running` hoặc `started` |
| 00:47 | Không gọi nữa, chỉ nhắn tin | `reported` |

Lệnh gọi giống như bạn bấm "Run workflow" và để trống mọi ô: máy tự chọn tập, chạy hết, **dùng Claude thật**. Còn nhánh `auto/...` chưa merge thì workflow tự dừng, không làm tập mới. Lượt chạy bị lỗi thì không tự chạy lại.

| Tin trên điện thoại | Nghĩa là |
|---|---|
| "Dart Media, 1-noi-dung.yml đã chạy" kèm link | Hẹn giờ tốt. Làm xong hay lỗi thì mở link xem |
| "Dart Media, 1-noi-dung.yml KHÔNG chạy" kèm lý do | Xem mục 5 |
| Không có tin nào | Chính phần hẹn giờ bị hỏng, xem mục 5 |

## 2. Cài đặt, làm một lần

Mỗi lần mở Terminal mới, vào thư mục này trước:

```sh
cd ~/Documents/Work/github/ai-media-content/working-space/tools/timer
```

1. **Push thay đổi trong repo trước**, gồm việc bỏ lịch cũ ở `1-noi-dung.yml`. Lịch cũ còn trên `main` thì có thể thành hai lượt chạy.
2. **Tạo khoá GitHub:** Settings → Developer settings → Fine-grained tokens → Generate new token.
   - Repository access: chỉ chọn `ai-media-content`. Khoá của kênh tiếng Anh chỉ mở được repo bên đó.
   - Permissions → Repository → **Actions: Read and write**, không thêm quyền nào khác.
   - Ghi ngày hết hạn vào lịch của bạn.
3. **Chỗ nhận tin:** dùng lại chủ đề ntfy của kênh tiếng Anh được, vì tin có ghi "Dart Media".
4. **Đăng nhập** (nếu chưa): `npx wrangler login`
5. **Đưa bản chạy thử lên.** Thay `3` bằng giờ UTC sắp tới (giờ Việt Nam trừ 7), chừa ít nhất 15 phút trước phút 17:

   ```sh
   npx wrangler deploy --var WORKFLOW:thu-may-chu.yml --triggers "17,32,47 3 * * *"
   ```

6. **Nạp hai khoá**, dán giá trị khi được hỏi:

   ```sh
   npx wrangler secret put GITHUB_TOKEN
   npx wrangler secret put ALERT_URL
   ```

7. **Chờ và xem.** Phút 17 có một lượt `Thử máy chủ` (không tốn hạn mức Claude, không mở PR). Phút 32 không có lượt thứ hai. Phút 47 điện thoại nhận tin.
8. **Đưa bản thật lên:** `npx wrangler deploy`. Quên bước này thì ngày nào nó cũng chạy thử, và thứ 4 không có tập mới.
9. Xoá biến `AUTO_CRON` trên GitHub (Settings → Secrets and variables → Actions → Variables), không còn chỗ nào dùng.

## 3. Các lệnh

| Muốn | Lệnh |
|---|---|
| Đưa bản thật lên | `npx wrangler deploy` |
| Xem nhật ký trực tiếp | `npx wrangler tail` (thoát: Ctrl + C) |
| Thay khoá GitHub, địa chỉ nhận tin | `npx wrangler secret put GITHUB_TOKEN`, `npx wrangler secret put ALERT_URL` |
| Chạy test, không gọi mạng (đứng ở gốc repo) | `node --test tests/timer/test_worker.mjs` |

Muốn có tập ngay: GitHub → Actions → `1. Nội dung` → Run workflow.

## 4. Đổi cài đặt, chỗ dễ nhầm

Sửa `wrangler.jsonc` rồi `npx wrangler deploy`. Push lên GitHub không cập nhật Cloudflare. Đừng sửa trên trang web Cloudflare: lần deploy sau sẽ đè mất.

- **Tạm dừng:** đổi thành `"crons": []`. Đừng xoá hẳn dòng `crons`, vì khi đó lịch cũ vẫn còn.
- **Giờ là giờ UTC.** 17:17 thứ 3 ở UTC là 00:17 **thứ 4** ở Việt Nam, vì vậy lịch ghi `TUE`. Viết chữ, đừng viết số: ở Cloudflare `1` là Chủ nhật, ở GitHub `1` là thứ 2.
- **Đổi giờ:** giữ ba mốc phút trong cùng một giờ, và chỉ mốc cuối từ phút 45 trở đi, vì worker coi đó là mốc nhắn tin. Sửa cả lịch trong `tests/timer/test_worker.mjs`.
- **Tên `dart-media-timer`:** đừng đổi thành `narron-timer`. Đó là worker của kênh tiếng Anh; trùng tên thì deploy đè mất nó.
- **Repo này công khai:** không ghi `GITHUB_TOKEN`, `ALERT_URL` vào file nào, không gửi vào chat.

## 5. Khi có lỗi

| Thấy | Nguyên nhân | Cách sửa |
|---|---|---|
| `Could not detect a directory containing static files` | Đứng sai thư mục | Chạy lệnh `cd` ở mục 2 |
| `You need a workers.dev subdomain` (10063) | Tài khoản chưa mở Workers lần nào | Mở Workers & Pages trên trang web một lần, rồi deploy lại |
| `GitHub trả lỗi 401` | Khoá sai hoặc hết hạn | Tạo khoá mới rồi nạp lại |
| `GitHub trả lỗi 403` hoặc `404` | Khoá thiếu quyền Actions, chưa chọn repo này, hoặc file workflow đã đổi tên | Sửa quyền của khoá, hoặc sửa `WORKFLOW` trong `wrangler.jsonc` |
| `GitHub trả lỗi 422` | Workflow có ô bắt buộc không có giá trị mặc định, hoặc không còn cho bấm tay | Sửa `1-noi-dung.yml` |
| `đã gọi nhưng GitHub không tạo lượt chạy nào` | GitHub trục trặc | Xem [githubstatus.com](https://www.githubstatus.com), rồi chạy tay |
| Không có tin nào | Lịch bị xoá, `ALERT_URL` sai, hoặc Cloudflare trục trặc | Trên Cloudflare, vào `dart-media-timer`: Settings → Trigger events, và Observability |

Lượt chạy trên GitHub hiện "Manually run by" tên bạn dù bạn không bấm, vì Cloudflare dùng khoá của bạn.
