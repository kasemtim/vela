# Vela — common local commands (Compose project: vela)
COMPOSE := docker compose -f deploy/local/compose.yaml

.PHONY: help up down logs ps health test cli-health rebuild go-test

help:
	@echo "Vela local stack (polyglot — ADR-0006)"
	@echo "  make up           Build and start (detached)"
	@echo "  make down         Stop and remove containers"
	@echo "  make logs         Follow api + worker logs"
	@echo "  make ps           Show status"
	@echo "  make health       curl API + console"
	@echo "  make test         Go API tests (host)"
	@echo "  make go-test      Same as test"
	@echo "  make cli-health   CLI health against API (Compose profile tools)"
	@echo "  make rebuild      Force rebuild images"

up:
	$(COMPOSE) up --build -d

down:
	$(COMPOSE) down

logs:
	$(COMPOSE) logs -f api worker-orchestrator worker-render console

ps:
	$(COMPOSE) ps

health:
	@curl -sf localhost:$${API_PORT:-3000}/health | tee /dev/stderr | grep -q '"ok":true'
	@curl -sf -o /dev/null localhost:$${CONSOLE_PORT:-5173}/
	@echo "OK — api + console"

test go-test:
	cd vela-app/apps/api && go test ./...

cli-health:
	$(COMPOSE) --profile tools run --rm --name vela-cli-run cli health

rebuild:
	$(COMPOSE) build --no-cache
