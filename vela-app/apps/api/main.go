package main

import (
	"encoding/json"
	"log"
	"net/http"
	"os"
)

type healthResponse struct {
	OK      bool   `json:"ok"`
	Service string `json:"service"`
	Runtime string `json:"runtime"`
}

func main() {
	host := envOr("HOST", "0.0.0.0")
	port := envOr("PORT", "3000")

	addr := host + ":" + port
	log.Printf("vela api listening on %s", addr)
	log.Fatal(http.ListenAndServe(addr, newMux()))
}

func newMux() *http.ServeMux {
	mux := http.NewServeMux()
	mux.HandleFunc("/health", healthHandler)
	mux.HandleFunc("/v1/health/live", healthHandler)
	return mux
}

func healthHandler(w http.ResponseWriter, _ *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	_ = json.NewEncoder(w).Encode(healthResponse{
		OK:      true,
		Service: "vela-api",
		Runtime: "go",
	})
}

func envOr(key, fallback string) string {
	if v := os.Getenv(key); v != "" {
		return v
	}
	return fallback
}
