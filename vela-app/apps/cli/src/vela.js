#!/usr/bin/env node
/**
 * S0 CLI — thin HTTP client (ADR-0004 D10).
 * Usage: vela health
 */
const API_BASE = (process.env.VELA_API_BASE || "http://api:3000").replace(/\/$/, "");
const cmd = process.argv[2] || "help";

async function health() {
  const res = await fetch(`${API_BASE}/health`);
  const text = await res.text();
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    body = text;
  }
  if (!res.ok) {
    console.error(JSON.stringify({ ok: false, status: res.status, body }, null, 2));
    process.exit(1);
  }
  console.log(JSON.stringify(body, null, 2));
}

function help() {
  console.log(`vela (S0)
  health   GET $VELA_API_BASE/health

VELA_API_BASE=${API_BASE}
`);
}

if (cmd === "health") {
  health().catch((err) => {
    console.error(JSON.stringify({ ok: false, error: String(err) }));
    process.exit(1);
  });
} else {
  help();
  if (cmd !== "help") process.exit(1);
}
