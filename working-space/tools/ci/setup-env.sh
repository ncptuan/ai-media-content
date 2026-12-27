#!/bin/sh
# Cài và kiểm tra môi trường render cho runner Linux (GitHub Actions). Chạy được trên máy Mac để kiểm tra:
# trên Mac nó KHÔNG cài lại gì nếu thấy đã có (không xoá node_modules, .venv hay đổi lemo-opuscar của bạn).
#
# Dùng: sh setup-env.sh [system] [lemo] [align] [voice] [claude] [rclone] [check]
#   không tham số = system lemo align voice rclone check
#   system  Linux: ffmpeg 7 (bản của Ubuntu là 6, công cụ dựng không nhận), ffprobe, font. Mac: bỏ qua.
#   lemo    clone lemo-opuscar đúng commit ghim trong lemo.pin, npm ci, trình duyệt Playwright, venv Python.
#   align   Linux: venv ~/.venvs/align với faster-whisper, kèm model nghe. Mac: bỏ qua (dùng mlx-whisper có sẵn).
#   voice   Linux: venv ~/.venvs/vieneu và model giọng đúng bản ghim trong voice.pin (cần uv). Mac: bỏ qua.
#   claude  Linux: thứ mà lệnh của Claude Code cần để chạy trong hộp cát. Mac: bỏ qua.
#   rclone  Linux: cài rclone bằng apt. Mac: chỉ báo nếu thiếu.
#   check   in phiên bản, thử import và thử mở trình duyệt. Lỗi thì thoát mã 1.
# Biến: LEMO_HOME (mặc định ~/lemo-opuscar), ALIGN_VENV (mặc định ~/.venvs/align).
set -eu

HERE=$(cd "$(dirname "$0")" && pwd)
. "$HERE/lemo.pin"
LEMO_HOME=${LEMO_HOME:-$HOME/lemo-opuscar}
ALIGN_VENV=${ALIGN_VENV:-$HOME/.venvs/align}
OS=$(uname -s)
SUDO=""; [ "$(id -u)" = 0 ] || SUDO="sudo"
FAILED=0

log()  { printf '== %s\n' "$*"; }
warn() { printf '!  %s\n' "$*"; }
die()  { printf 'x  %s\n' "$*" >&2; exit 1; }

need_node() {
  command -v node >/dev/null || die "Chưa có Node. Cần Node 20 trở lên (trên GitHub Actions dùng actions/setup-node)."
  node -e 'process.exit(Number(process.versions.node.split(".")[0]) >= 20 ? 0 : 1)' || die "Node $(node -v) quá cũ, cần 20 trở lên."
}

step_system() {
  log "system"
  if [ "$OS" != Linux ]; then warn "Không phải Linux, bỏ qua. Cần có sẵn ffmpeg (brew install ffmpeg)."; return 0; fi
  $SUDO apt-get update -qq
  # fonts-noto-*: font dự phòng cho tiếng Việt và emoji khi trang HTML dùng font hệ thống. Có cần hay không phải so sánh hình Mac và Linux.
  $SUDO apt-get install -y -qq ffmpeg libsndfile1 python3-venv git curl fonts-noto-core fonts-noto-color-emoji poppler-utils >/dev/null
  # ffprobe lấy từ apt. ffmpeg bản 7 lấy từ gói imageio-ffmpeg trên PyPI, vì gói đó có số phiên bản cố định.
  python3 -m venv "$HOME/.venvs/ffmpeg"
  "$HOME/.venvs/ffmpeg/bin/python" -m pip install --quiet --disable-pip-version-check imageio-ffmpeg==0.6.0
  $SUDO ln -sf "$("$HOME/.venvs/ffmpeg/bin/python" -c 'import imageio_ffmpeg; print(imageio_ffmpeg.get_ffmpeg_exe())')" /usr/local/bin/ffmpeg
  ffmpeg -version | head -1
}

# Repo riêng tư: nếu có LEMO_TOKEN thì gửi kèm qua header (không đưa token vào URL, không in ra log).
lemo_git() {
  if [ -n "${LEMO_TOKEN:-}" ]; then
    git -c "http.https://github.com/.extraheader=Authorization: basic $(printf 'x-access-token:%s' "$LEMO_TOKEN" | base64 | tr -d '\n')" "$@"
  else
    git "$@"
  fi
}

step_lemo() {
  log "lemo-opuscar @ $LEMO_SHA"
  need_node
  if [ -d "$LEMO_HOME/.git" ]; then
    cur=$(git -C "$LEMO_HOME" rev-parse HEAD)
    [ "$cur" = "$LEMO_SHA" ] || die "$LEMO_HOME đang ở $cur, khác bản ghim $LEMO_SHA. Không tự đổi: xoá thư mục hoặc đặt LEMO_HOME khác."
    echo "đã có đúng commit ghim"
  else
    [ ! -e "$LEMO_HOME" ] || [ -z "$(ls -A "$LEMO_HOME" 2>/dev/null)" ] || die "$LEMO_HOME tồn tại nhưng không phải bản clone git. Đặt LEMO_HOME khác."
    lemo_git clone --quiet --no-checkout --depth 1 --filter=blob:none "$LEMO_REPO" "$LEMO_HOME"
    lemo_git -C "$LEMO_HOME" fetch --quiet --depth 1 origin "$LEMO_SHA"
    # Bỏ phần demo và ảnh lớn, như script cài của chính dự án này (cùng danh sách mẫu loại trừ).
    # Riêng nét vẽ của scifi-toon nằm trong demo/ mà render/toon dùng trực tiếp, nên giữ lại các file .js của nó.
    git -C "$LEMO_HOME" sparse-checkout set --no-cone '/*' '!/styles/*/demo/' '!/styleboard/' '!/docs/readme/' '!/docs/cover.jpg' '!/styles/*/poster.jpg' '/styles/scifi-toon/demo/*.js'
    # clone dùng --filter=blob:none nên checkout còn tải file lúc này: cũng cần token với repo riêng tư
    lemo_git -C "$LEMO_HOME" checkout --quiet --detach FETCH_HEAD
    [ "$(git -C "$LEMO_HOME" rev-parse HEAD)" = "$LEMO_SHA" ] || die "Sau khi checkout, commit không khớp bản ghim."
  fi
  cd "$LEMO_HOME"
  if [ -d node_modules/playwright-core ]; then echo "node_modules đã có, giữ nguyên"; else npm ci --no-audit --no-fund --loglevel=error; fi
  if [ "$OS" = Linux ]; then
    node node_modules/playwright-core/cli.js install --with-deps chromium-headless-shell
  else
    node node_modules/playwright-core/cli.js install chromium-headless-shell
  fi
  if [ -x .venv/bin/python ]; then
    echo ".venv đã có, giữ nguyên"
  else
    python3 -m venv .venv
    .venv/bin/python -m pip install --quiet --disable-pip-version-check -r "$HERE/requirements-render.txt"
  fi
}

step_align() {
  log "align (căn từ)"
  if [ "$OS" != Linux ]; then warn "Không phải Linux, bỏ qua (Mac dùng mlx-whisper có sẵn)."; return 0; fi
  [ -x "$ALIGN_VENV/bin/python" ] || python3 -m venv "$ALIGN_VENV"
  "$ALIGN_VENV/bin/python" -m pip install --quiet --disable-pip-version-check -r "$HERE/requirements-align-linux.txt"
  # tải sẵn model nghe, để bước thu giọng không phải tải giữa chừng
  (cd "$HERE/../align" && "$ALIGN_VENV/bin/python" -c 'import whisper_backend as w; from faster_whisper import download_model; print(download_model(w.DEFAULT_MODEL))')
}

step_voice() {
  log "voice (VieNeu-TTS)"
  if [ "$OS" != Linux ]; then warn "Không phải Linux, bỏ qua (cách cài trên Mac: tools/voice/readme.md)."; return 0; fi
  command -v uv >/dev/null || die "Chưa có uv."
  uv venv --quiet --allow-existing --python 3.12 "$HOME/.venvs/vieneu"
  uv pip install --quiet --python "$HOME/.venvs/vieneu/bin/python" -r "$HERE/requirements-voice.txt"
  "$HOME/.venvs/vieneu/bin/python" "$HERE/get_voice_model.py"
}

step_claude() {
  log "claude (hộp cát cho lệnh)"
  if [ "$OS" != Linux ]; then warn "Không phải Linux, bỏ qua."; return 0; fi
  $SUDO apt-get install -y -qq bubblewrap socat >/dev/null
  # Ubuntu có thể cấm hộp cát với chương trình lạ. Máy này bị xoá sau khi chạy.
  bwrap --ro-bind / / --unshare-user --unshare-pid --unshare-net true 2>/dev/null || $SUDO sysctl -q -w kernel.apparmor_restrict_unprivileged_userns=0
  bwrap --ro-bind / / --unshare-user --unshare-pid --unshare-net true && echo "hộp cát chạy được"
}

step_rclone() {
  log "rclone"
  command -v rclone >/dev/null && { rclone version | head -1; return 0; }
  if [ "$OS" = Linux ]; then $SUDO apt-get install -y -qq rclone; else warn "Chưa có rclone (brew install rclone)."; fi
}

step_check() {
  log "check"
  for c in git node npm python3 ffmpeg ffprobe rclone; do
    if command -v "$c" >/dev/null; then printf '%-8s %s\n' "$c" "$("$c" --version 2>&1 | head -1 | cut -c1-70)"; else warn "$c: chưa có"; [ "$c" = rclone ] || FAILED=1; fi
  done
  [ -d "$LEMO_HOME/.git" ] && printf 'lemo     %s\n' "$(git -C "$LEMO_HOME" rev-parse --short HEAD)  (ghim: $(echo "$LEMO_SHA" | cut -c1-7))"
  # mọi file thư viện mà công cụ vẽ gọi tới phải có mặt
  for f in $(grep -rhoE "/(core|styles)/[A-Za-z0-9_./-]+\.js" "$HERE/../render/toon" --include='*.js' --include='*.html' | sort -u); do
    [ -f "$LEMO_HOME$f" ] || { warn "thư viện vẽ thiếu $f"; FAILED=1; }
  done
  [ "$(git -C "$LEMO_HOME" rev-parse HEAD 2>/dev/null)" = "$LEMO_SHA" ] || { warn "lemo-opuscar không ở đúng commit ghim"; FAILED=1; }
  "$LEMO_HOME/.venv/bin/python" -c 'import numpy, scipy, soundfile, PIL; print("py-mix   numpy", numpy.__version__, "scipy", scipy.__version__, "soundfile", soundfile.__version__)' || FAILED=1
  if [ "$OS" = Linux ]; then
    "$ALIGN_VENV/bin/python" -c 'import faster_whisper; print("align    faster-whisper", faster_whisper.__version__)' || FAILED=1
  else
    "$ALIGN_VENV/bin/python" -c 'import mlx_whisper; print("align    mlx-whisper (Mac)")' || warn "Không import được mlx_whisper trong $ALIGN_VENV"
  fi
  if [ "$OS" = Linux ]; then "$HOME/.venvs/vieneu/bin/python" -c 'import vieneu; print("voice    vieneu")' || FAILED=1; fi
  (cd "$LEMO_HOME" && node -e 'import("playwright-core").then(async ({chromium}) => { const b = await chromium.launch(); await b.close(); console.log("browser  mở và đóng được"); }).catch(e => { console.error("browser  LỖI:", e.message.split("\n")[0]); process.exit(1); })') || FAILED=1
  [ "$FAILED" = 0 ] && log "OK" || die "Có mục chưa đạt (xem các dòng ở trên)."
}

[ $# -gt 0 ] || set -- system lemo align voice rclone check
for s in "$@"; do
  case "$s" in
    system|lemo|align|voice|claude|rclone|check) "step_$s" ;;
    *) die "Bước không có: $s (system lemo align voice claude rclone check)" ;;
  esac
done
