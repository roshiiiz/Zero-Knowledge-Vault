package main

import (
	"log"
	"net/http"
)

func main() {
	http.HandleFunc("/api/v1/vault/store", StoreHandler)
	http.HandleFunc("/api/v1/vault/retrieve", RetrieveHandler)

	port := ":8080"
	log.Printf("Zero-Knowledge Vault Relay API running on port %s", port)
	log.Fatal(http.ListenAndServe(port, nil))
}
