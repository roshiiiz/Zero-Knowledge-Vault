package main

type EncryptedVaultItem struct {
	ID         string `json:"id"`
	UserID     string `json:"user_id"`
	Ciphertext string `json:"ciphertext"` // Purely opaque base64/encrypted string. Server cannot read.
	IV         string `json:"iv"`         // Initialization vector
	Timestamp  int64  `json:"timestamp"`
}
