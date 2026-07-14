export interface VaultItem {
  id: string;
  plaintext: string;
  timestamp: number;
}

export interface EncryptedVaultItem {
  id: string;
  user_id: string;
  ciphertext: string;
  iv: string;
  timestamp: number;
}
