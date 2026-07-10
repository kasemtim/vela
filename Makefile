# Vela — common local commands (Compose project: vela)
COMPOSE := docker compose -f deploy/local/compose.yaml
TOOLS := $(COMPOSE) --profile tools

.PHONY: help up down logs ps health test test-all smoke cli-health rebuild

help:
	@echo "Vela local stack (polyglot — ADR-0006)"
	@echo "  make up           Build and start (detached)"
	@echo "  make down         Stop and remove containers"
	@echo "  make logs         Follow api + worker logs"
	@echo "  make ps           Show status"
	@echo "  make health       curl API + console (stack must be up)"
	@echo "  make test         Unit tests in containers (Go API + legacy Node)"
	@echo "  make test-all     test + health + cli-health (full smoke)"
	@echo "  make smoke        Alias for test-all"
	@echo "  make cli-health   CLI health against API (stack must be up)"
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

test:
	$(TOOLS) run --rm --name vela-test-api test-api
	$(TOOLS) run --rm --name vela-test-legacy test-legacy-node
	@echo "OK — containerized unit tests"

test-all smoke: test health cli-health
	@echo "OK — all tests and smoke checks passed"

cli-health:
	$(TOOLS) run --rm --name vela-cli-run cli health

rebuild:
	$(COMPOSE) build --no-cache
