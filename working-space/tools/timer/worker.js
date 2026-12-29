// Bấm chạy workflow "1. Nội dung" trên GitHub, vì lịch của chính GitHub chạy muộn nhiều giờ.
// Mỗi lần thức dậy: xem từ đầu giờ đã có lượt chạy nào chưa, chưa có mới gọi. Lỗi thì ném ra, xem ở nhật ký Cloudflare.
// Lấy từ repo ai_postcast_english_learning (working-space/tools/timer).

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

export async function tick(env, time) {
  const slot = new Date(time);
  slot.setUTCMinutes(0, 0, 0);
  const since = slot.toISOString().replace(".000", "");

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
