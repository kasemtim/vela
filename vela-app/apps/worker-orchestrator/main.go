package main

import (
	"log"
	"os"
	"strconv"
	"time"
)

func main() {
	intervalMs := 10000
	if v := os.Getenv("VELA_WORKER_HEARTBEAT_MS"); v != "" {
		if n, err := strconv.Atoi(v); err == nil && n > 0 {
			intervalMs = n
		}
	}

	log.Printf("vela worker-orchestrator started (heartbeat=%dms)", intervalMs)
	ticker := time.NewTicker(time.Duration(intervalMs) * time.Millisecond)
	defer ticker.Stop()

	for range ticker.C {
		log.Printf("orchestrator heartbeat — outbox consumer stub (ADR-0006)")
	}
}
