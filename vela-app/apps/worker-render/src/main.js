/**
 * Render worker — HyperFrames RendererAdapter host (ADR-0006).
 * S0: heartbeat stub; adapter wired in S5.
 */
const intervalMs = Number(process.env.VELA_WORKER_HEARTBEAT_MS ?? 10_000);

console.log(`vela worker-render started (heartbeat=${intervalMs}ms)`);

setInterval(() => {
  console.log("render worker heartbeat — RendererAdapter stub (ADR-0006)");
}, intervalMs);
