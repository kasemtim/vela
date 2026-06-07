#!/usr/bin/env bash
#
# End-to-end cloud smoke test (Slice 0.5): build amd64 → upload fixture →
# deploy/execute a Cloud Run Job → fetch + verify the MP4.
#
# PASS = ffprobe reports 1080x1920 / h264 / 30/1 for the returned file.
#
# Provide all values via environment (do NOT commit real values):
#   PROJECT_ID, REGION, AR_REPO, RENDER_BUCKET, BUILD_BUCKET, RENDER_SA
# Optional: FIXTURE_DIR (defaults to ./sample/project)
set -euo pipefail

: "${PROJECT_ID:?set PROJECT_ID}"
: "${REGION:?set REGION}"
: "${AR_REPO:?set AR_REPO}"
: "${RENDER_BUCKET:?set RENDER_BUCKET}"
: "${BUILD_BUCKET:?set BUILD_BUCKET}"
: "${RENDER_SA:?set RENDER_SA}"
FIXTURE_DIR="${FIXTURE_DIR:-./sample/project}"

AR_HOST="${REGION}-docker.pkg.dev"
IMAGE="${AR_HOST}/${PROJECT_ID}/${AR_REPO}/render:latest"
JOB="vela-render-smoke"
RUN_ID="smoke-$(git rev-parse --short HEAD 2>/dev/null || echo manual)"
B="gs://${RENDER_BUCKET}"

echo "==> 1. build amd64 image in the cloud build service"
gcloud builds submit \
  --project="${PROJECT_ID}" \
  --config=cloudbuild.yaml \
  --gcs-source-staging-dir="gs://${BUILD_BUCKET}/source" \
  --substitutions=_AR_HOST="${AR_HOST}",_PROJECT="${PROJECT_ID}",_AR_REPO="${AR_REPO}",SHORT_SHA="${RUN_ID}" \
  .

echo "==> 2. upload the fixture to the inbox"
gcloud storage cp -r "${FIXTURE_DIR}"/* "${B}/inbox/${RUN_ID}/project/"

echo "==> 2b. resolve the immutable digest (ADR-0002: deploy by @sha256, never a tag)"
IMAGE_DIGEST="$(gcloud artifacts docker images describe "${IMAGE}" \
  --project="${PROJECT_ID}" --format='value(image_summary.digest)')"
IMAGE_PINNED="${AR_HOST}/${PROJECT_ID}/${AR_REPO}/render@${IMAGE_DIGEST}"
echo "    pinned: ${IMAGE_PINNED}"   # record this digest in fingerprint.json

echo "==> 3. (re)deploy the Cloud Run Job with the render SA (no secrets, no signing)"
gcloud run jobs deploy "${JOB}" \
  --project="${PROJECT_ID}" --region="${REGION}" \
  --image="${IMAGE_PINNED}" \
  --service-account="${RENDER_SA}" \
  --cpu=4 --memory=8Gi \
  --task-timeout=600 --max-retries=0 \
  --set-env-vars=VELA_MODE=cloud

echo "==> 4. execute and wait"
gcloud run jobs execute "${JOB}" \
  --project="${PROJECT_ID}" --region="${REGION}" --wait \
  --update-env-vars=VELA_INPUT_GCS="${B}/inbox/${RUN_ID}/project",VELA_OUTPUT_GCS="${B}/outbox/${RUN_ID}/out.mp4"

echo "==> 5. fetch the output and verify the profile"
gcloud storage cp "${B}/outbox/${RUN_ID}/out.mp4" "/tmp/${RUN_ID}.mp4"
ffprobe -v error -select_streams v:0 \
  -show_entries stream=width,height,codec_name,r_frame_rate \
  -of default=noprint_wrappers=1 "/tmp/${RUN_ID}.mp4"

echo "==> PASS if the above shows width=1080 height=1920 codec_name=h264 r_frame_rate=30/1"
