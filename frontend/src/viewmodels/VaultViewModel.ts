import { useState, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';
import * as Crypto from 'expo-crypto';
import base64 from 'base-64';
import { VaultItem, EncryptedVaultItem } from '../models/VaultModels';

const USER_ID = 'user-vault-777';

export const useVaultViewModel = () => {
  const [items, setItems] = useState<VaultItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [encryptionKey, setEncryptionKey] = useState<string | null>(null);

  useEffect(() => {
    initKey();
  }, []);

  const initKey = async () => {
    let key = await SecureStore.getItemAsync('vault_encryption_key');
    if (!key) {
      key = await Crypto.digestStringAsync(
        Crypto.CryptoDigestAlgorithm.SHA256,
        Math.random().toString()
      );
      await SecureStore.setItemAsync('vault_encryption_key', key);
    }
    setEncryptionKey(key);
    fetchItems(key);
  };

  const simpleXOR = (text: string, key: string) => {
    let result = '';
    for (let i = 0; i < text.length; i++) {
      result += String.fromCharCode(text.charCodeAt(i) ^ key.charCodeAt(i % key.length));
    }
    return result;
  };

  const encrypt = (plaintext: string, key: string) => {
    const iv = Math.random().toString(36).substring(7);
    const xorText = simpleXOR(plaintext, key + iv);
    return {
      ciphertext: base64.encode(xorText),
      iv,
    };
  };

  const decrypt = (ciphertext: string, iv: string, key: string) => {
    try {
      const decoded = base64.decode(ciphertext);
      return simpleXOR(decoded, key + iv);
    } catch {
      return '--- decryption failed ---';
    }
  };

  const fetchItems = async (key: string) => {
    setIsLoading(true);
    try {
      const res = await fetch(\`http://10.0.2.2:8080/api/v1/vault/retrieve?user_id=\${USER_ID}\`);
      if (res.ok) {
        const encryptedItems: EncryptedVaultItem[] = await res.json();
        
        const decryptedItems: VaultItem[] = encryptedItems.map(item => ({
          id: item.id,
          plaintext: decrypt(item.ciphertext, item.iv, key),
          timestamp: item.timestamp,
        }));
        setItems(decryptedItems);
      }
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const storeItem = async (plaintext: string) => {
    if (!encryptionKey || !plaintext.trim()) return;

    setIsLoading(true);
    const id = \`item-\${Date.now()}\`;
    const { ciphertext, iv } = encrypt(plaintext, encryptionKey);

    const payload: EncryptedVaultItem = {
      id,
      user_id: USER_ID,
      ciphertext,
      iv,
      timestamp: 0,
    };

    try {
      await fetch('http://10.0.2.2:8080/api/v1/vault/store', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      await fetchItems(encryptionKey);
    } catch (err) {
      console.error('Store error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    items,
    isLoading,
    storeItem,
  };
};
