#!/bin/sh
# S0 migrate — no-op until S2 schema (ADR-0003 D7 deferred / ADR-0004).
set -eu
echo "{\"ok\":true,\"service\":\"migrate\",\"mode\":\"noop_s0\"}"
