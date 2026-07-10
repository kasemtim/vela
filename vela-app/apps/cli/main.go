package main

import (
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
)

func main() {
	if len(os.Args) < 2 {
		printUsage()
		os.Exit(2)
	}

	switch os.Args[1] {
	case "health":
		if err := runHealth(); err != nil {
			fmt.Fprintf(os.Stderr, "health: %v\n", err)
			os.Exit(1)
		}
	default:
		printUsage()
		os.Exit(2)
	}
}

func runHealth() error {
	base := os.Getenv("VELA_API_BASE")
	if base == "" {
		base = "http://localhost:3000"
	}
	resp, err := http.Get(base + "/health")
	if err != nil {
		return err
	}
	defer resp.Body.Close()
	body, err := io.ReadAll(resp.Body)
	if err != nil {
		return err
	}
	if resp.StatusCode != http.StatusOK {
		return fmt.Errorf("status %d: %s", resp.StatusCode, string(body))
	}
	var payload map[string]any
	if err := json.Unmarshal(body, &payload); err != nil {
		return err
	}
	if ok, _ := payload["ok"].(bool); !ok {
		return fmt.Errorf("unexpected payload: %s", string(body))
	}
	fmt.Println(string(body))
	return nil
}

func printUsage() {
	fmt.Println("vela — Vela operations CLI (Go)")
	fmt.Println("Usage: vela health")
}
