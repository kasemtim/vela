# Cookbook: Operator (runtime)

> **Status:** living stub  
> **As of:** 2026-07-09  
> **Fill when:** local stack is routinely used beyond S0; cloud ops stay in
> [cloud-run-plan.md](../spec/cloud-run-plan.md) until Gate C.

## Intent

Day-2 operator recipes: restart workers, read audit, find artifacts on volumes.
Not a substitute for the cloud plan.

## Placeholder checklist

- [ ] Compose restart / logs
- [ ] Where artifacts live on volumes
- [ ] How to read sanitized audit in console
- [ ] What never to do (bypass Approve, treat arm64 as binding evidence)
