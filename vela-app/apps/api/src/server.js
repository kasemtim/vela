import Fastify from "fastify";
import { errorBody, healthBody } from "@vela/shared";
import { pathToFileURL } from "node:url";

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || "0.0.0.0";

export function buildApp() {
  const app = Fastify({ logger: true });

  app.get("/health", async () => healthBody("api"));

  app.setErrorHandler((err, request, reply) => {
    request.log.error(err);
    const status = err.statusCode && err.statusCode >= 400 ? err.statusCode : 500;
    reply.status(status).send(
      errorBody(err.code || "internal_error", err.message || "Internal error", {
        request_id: request.id,
      }),
    );
  });

  app.setNotFoundHandler((request, reply) => {
    reply.status(404).send(
      errorBody("not_found", `Route ${request.method} ${request.url} not found`, {
        request_id: request.id,
      }),
    );
  });

  return app;
}

const isDirectRun =
  process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isDirectRun) {
  const app = buildApp();
  app
    .listen({ port: PORT, host: HOST })
    .then(() => {
      app.log.info(`api listening on ${HOST}:${PORT}`);
    })
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}
