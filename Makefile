# Vela — common local commands (Compose project: vela)
COMPOSE := docker compose -f deploy/local/compose.yaml

.PHONY: help up down logs ps health test cli-health rebuild

help:
	@echo "Vela local stack"
	@echo "  make up           Build and start (detached)"
	@echo "  make down         Stop and remove containers"
	@echo "  make logs         Follow api/worker/console logs"
	@echo "  make ps           Show status"
	@echo "  make health       curl API + console"
	@echo "  make test         Run API tests in Compose"
	@echo "  make cli-health   Run CLI health against API"
	@echo "  make rebuild      Force rebuild images"

up:
	$(COMPOSE) up --build -d

down:
	$(COMPOSE) down

logs:
	$(COMPOSE) logs -f api worker console

ps:
	$(COMPOSE) ps

health:
	@curl -sf localhost:$${API_PORT:-3000}/health | tee /dev/stderr | grep -q '"ok":true'
	@curl -sf -o /dev/null localhost:$${CONSOLE_PORT:-5173}/
	@echo "OK — api + console"

test:
	$(COMPOSE) run --rm api pnpm --filter @vela/api test

cli-health:
	$(COMPOSE) --profile tools run --rm --name vela-cli-run cli health

rebuild:
	$(COMPOSE) build --no-cache
