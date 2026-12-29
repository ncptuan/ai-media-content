// Bấm chạy workflow "1. Nội dung" trên GitHub, vì lịch của chính GitHub chạy muộn nhiều giờ.
// Mỗi lần thức dậy: xem từ đầu giờ đã có lượt chạy nào chưa, chưa có mới gọi. Mốc cuối chỉ nhắn tin.
// Lấy từ repo ai_postcast_english_learning (working-space/tools/timer).
const REPORT_FROM_MINUTE = 45;

async function github(env, path, init = {}) {
  const res = await fetch(`https://api.github.com/repos/${env.REPO}/actions/workflows/${env.WORKFLOW}/${path}`, {
    ...init,
    headers: {
      authorization: `Bearer ${env.GITHUB_TOKEN}`,
      accept: "application/vnd.github+json",
      "user-agent": "workflow-timer",
    },
    signal: AbortSignal.timeout(30_000),
  });
  if (!res.ok) throw new Error(`GitHub trả lỗi ${res.status}: ${(await res.text()).slice(0, 200)}`);
  return res;
}

async function findRun(env, since) {
  const query = new URLSearchParams({ event: "workflow_dispatch", branch: "main", created: `>=${since}`, per_page: "1" });
  return (await (await github(env, `runs?${query}`)).json()).workflow_runs[0];
}

async function notify(env, text) {
  const res = await fetch(env.ALERT_URL, { method: "POST", body: text, signal: AbortSignal.timeout(30_000) });
  if (!res.ok) throw new Error(`Không gửi được tin: ${res.status}`);
}

export async function tick(env, time) {
  const slot = new Date(time);
  const report = slot.getUTCMinutes() >= REPORT_FROM_MINUTE;
  slot.setUTCMinutes(0, 0, 0);
  const since = slot.toISOString().replace(".000", "");

  if (report) {
    const name = `Dart Media, ${env.WORKFLOW}`;
    let run, reason = "đã gọi nhưng GitHub không tạo lượt chạy nào";
    try {
      run = await findRun(env, since);
    } catch (e) {
      reason = e.message;
    }
    await notify(env, run ? `${name} đã chạy: ${run.html_url}` : `${name} KHÔNG chạy: ${reason}`);
    if (!run) throw new Error(reason);
    return "reported";
  }

  if (await findRun(env, since)) return "already-running";
  // Không gửi ô nào: workflow tự dùng giá trị mặc định, tức máy tự chọn tập và chạy hết.
  await github(env, "dispatches", {
    method: "POST",
    body: JSON.stringify({ ref: "main" }),
  });
  return "started";
}

export default {
  async scheduled(controller, env) {
    console.log(await tick(env, controller.scheduledTime));
  },
};
