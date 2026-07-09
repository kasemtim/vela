/**
 * RendererAdapter port — no HyperFrames dependency in S0 (ADR-0004 D8).
 * @typedef {{ ok: false, reason: string }} NotImplemented
 */

/** @returns {Promise<NotImplemented>} */
export async function render() {
  return { ok: false, reason: "renderer_adapter_not_wired_s0" };
}
