#!/usr/bin/env bash
#
# One entrypoint, two modes. The SAME image runs locally and on Cloud Run;
# only VELA_MODE and the I/O env vars differ. This keeps local ≈ cloud.
#
# Modes:
#   VELA_MODE=local  → read VELA_INPUT_DIR, write VELA_OUTPUT_DIR
#   VELA_MODE=cloud  → download VELA_INPUT_GCS, upload VELA_OUTPUT_GCS, publish
#
# This is a SPIKE entrypoint. Production hardening (completion publish, parity
# capture, cancel-flag polling, done.marker idempotency) is described in
# docs/spec/cloud-run-plan.md §6–§7 and is intentionally not all implemented
# here — keep this throwaway.
#
# NOT yet enforced here (required before a run counts as determinism evidence —
# see spikes/cloud-run-render/EVIDENCE.md): set deviceScaleFactor = 1, verify
# capture_mode == beginframe (a screenshot-fallback run is VOID), and assert the
# full output profile incl. pix_fmt == yuv420p (this spike checks width/height).
set -euo pipefail

WORK=/tmp/vela
mkdir -p "$WORK/in" "$WORK/out"

MODE="${VELA_MODE:-local}"

if [ "$MODE" = "cloud" ]; then
  : "${VELA_INPUT_GCS:?set VELA_INPUT_GCS}"
  : "${VELA_OUTPUT_GCS:?set VELA_OUTPUT_GCS}"
  echo "[entry] downloading bundle from ${VELA_INPUT_GCS}"
  gcloud storage cp -r "${VELA_INPUT_GCS}/*" "$WORK/in/"
  IN="$WORK/in"; OUT="$WORK/out/out.mp4"
else
  : "${VELA_INPUT_DIR:?set VELA_INPUT_DIR}"
  : "${VELA_OUTPUT_DIR:?set VELA_OUTPUT_DIR}"
  IN="${VELA_INPUT_DIR}"; OUT="${VELA_OUTPUT_DIR}/out.mp4"
fi

# --- render: identical flags in both modes ---
# shellcheck disable=SC2086
hyperframes render "$IN" \
  --output "$OUT" \
  --fps 30 --quality draft --format mp4 \
  --workers 1 \
  $CHROME_FLAGS

# --- verify the output profile with ffprobe (argument array, no shell interp) ---
echo "[entry] verifying output profile"
ffprobe -v error -select_streams v:0 \
  -show_entries stream=width,height,codec_name,r_frame_rate \
  -of default=noprint_wrappers=1 "$OUT"

# minimal hard assertions (full output QA lives in the verifier, not here)
read -r W H < <(ffprobe -v error -select_streams v:0 \
  -show_entries stream=width,height -of csv=p=0:s=' ' "$OUT")
if [ "$W" != "1080" ] || [ "$H" != "1920" ]; then
  echo "[entry] FAIL: expected 1080x1920, got ${W}x${H}" >&2
  exit 1
fi

if [ "$MODE" = "cloud" ]; then
  echo "[entry] uploading output to ${VELA_OUTPUT_GCS}"
  gcloud storage cp "$OUT" "${VELA_OUTPUT_GCS}"
  # Production: publish a completion CLAIM to the event channel here (the
  # trusted orchestrator verifies + signs + delivers). Spike: log only.
  echo "[entry] done: ${VELA_OUTPUT_GCS}"
fi
