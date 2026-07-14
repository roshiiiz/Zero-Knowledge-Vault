package main

import (
	"encoding/json"
	"net/http"
	"sync"
	"time"
)

var (
	VaultStore = make(map[string][]EncryptedVaultItem)
	StoreMutex sync.RWMutex
)

func StoreHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Access-Control-Allow-Methods", "POST, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type")

	if r.Method == http.MethodOptions {
		return
	}
	if r.Method != http.MethodPost {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	var item EncryptedVaultItem
	if err := json.NewDecoder(r.Body).Decode(&item); err != nil {
		http.Error(w, "Invalid payload", http.StatusBadRequest)
		return
	}
	item.Timestamp = time.Now().Unix()

	StoreMutex.Lock()
	VaultStore[item.UserID] = append(VaultStore[item.UserID], item)
	StoreMutex.Unlock()

	w.WriteHeader(http.StatusCreated)
	json.NewEncoder(w).Encode(map[string]string{"status": "stored"})
}

func RetrieveHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Access-Control-Allow-Methods", "GET, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type")

	if r.Method == http.MethodOptions {
		return
	}
	if r.Method != http.MethodGet {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	userID := r.URL.Query().Get("user_id")
	if userID == "" {
		http.Error(w, "user_id is required", http.StatusBadRequest)
		return
	}

	StoreMutex.RLock()
	items := VaultStore[userID]
	StoreMutex.RUnlock()

	if items == nil {
		items = []EncryptedVaultItem{}
	}

	w.WriteHeader(http.StatusOK)
	json.NewEncoder(w).Encode(items)
}
