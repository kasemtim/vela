/** @typedef {{ code: string, message: string, details?: unknown, request_id?: string | null }} VelaErrorBody */

/**
 * ADR-0004 error envelope
 * @param {string} code
 * @param {string} message
 * @param {{ details?: unknown, request_id?: string | null }} [opts]
 */
export function errorBody(code, message, opts = {}) {
  return {
    error: {
      code,
      message,
      details: opts.details ?? null,
      request_id: opts.request_id ?? null,
    },
  };
}

/**
 * ADR-0004 health payload
 * @param {string} service
 * @param {string} [version]
 */
export function healthBody(service, version = "0.0.0-s0") {
  return { ok: true, service, version };
}
