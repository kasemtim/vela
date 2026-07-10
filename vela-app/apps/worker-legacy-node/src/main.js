/**
 * S0 interim worker — heartbeat only (ADR-0003 / ADR-0004).
 * Outbox claim loop lands with S2.
 */
const intervalMs = Number(process.env.VELA_WORKER_HEARTBEAT_MS || 10000);

console.log(
  JSON.stringify({
    ok: true,
    service: "worker",
    mode: "heartbeat",
    interval_ms: intervalMs,
  }),
);

setInterval(() => {
  console.log(
    JSON.stringify({
      ok: true,
      service: "worker",
      event: "heartbeat",
      at: new Date().toISOString(),
    }),
  );
}, intervalMs);
