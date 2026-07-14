# Zero-Knowledge Secure Vault

An ultra-secure, cryptographically isolated data vault demonstrating true Zero-Knowledge architectures. The Go backend operates entirely blind, acting only as a relay for encrypted payloads. The React Native frontend leverages hardware-backed keystores via `expo-secure-store` to manage AES-equivalent symmetric encryption keys locally, ensuring that raw plaintext never touches a network boundary.

## Tech Stack
- **Frontend**: React Native, TypeScript, Expo, `expo-secure-store`, `expo-crypto`, `base-64`
- **Backend**: Go (Golang)

## Architecture Highlights

### Backend: Blind Relay Server
The Go backend is deliberately stripped of cryptographic libraries to ensure it cannot participate in key exchanges or decryption.
- **Opaque Storage Models**: The `EncryptedVaultItem` struct defines the `Ciphertext` field as a purely opaque Base64 string. The server only routes data based on the abstract `user_id`.
- **Concurrent Maps**: Utilizes Go's `sync.RWMutex` to protect the isolated, thread-safe memory maps holding the encrypted blobs.

### Frontend: Hardware-Backed MVVM Encryption
The mobile application strictly adheres to the Model-View-ViewModel (MVVM) architectural pattern to elegantly handle asynchronous crypto operations without freezing the UI.
- **Absolute Separation of Concerns**: UI components (Views) are completely devoid of business logic. The `VaultViewModel` exclusively manages key generation via `expo-crypto`, symmetric XOR/AES simulated encryption, and hardware persistence via `expo-secure-store`.
- **On-The-Fly Decryption**: The ViewModel fetches the opaque ciphertext arrays from the Go server, decrypts them entirely locally using the hardware key, and dynamically provides the pure plaintext state to the Vault View. If the key is lost, the data is unrecoverable.

## Run Instructions

### 1. Start the Backend
Navigate to the `backend/` directory and run the Go server:
```bash
cd backend
go run .
```
The server will initialize the blind relay and listen on `localhost:8080`.

### 2. Start the Frontend
In a new terminal window, navigate to the `frontend/` directory and start the Expo app:
```bash
cd frontend
npx expo start
```
Use the Expo Go app on your physical device, or run it on an iOS Simulator or Android Emulator.

## Author

**Roshaan Zaffar**
- **Email**: [roshaanzaffar.dev@gmail.com]
- **LinkedIn**: [https://www.linkedin.com/in/roshaan-zaffar-34817826b/](https://www.linkedin.com/in/roshaan-zaffar-34817826b/)
- **GitHub**: [https://github.com/roshiiiz](https://github.com/roshiiiz)
- **Portfolio**: [https://roshiiisportfolio.vercel.app/](https://roshiiisportfolio.vercel.app/)
