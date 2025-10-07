
# Encure – Privacy-Preserving Health Data Platform

**Encure** is a platform for securely processing health data using Zama’s **Relayer / Coprocessor** infrastructure with homomorphic encryption.  
This ensures that user data **remains encrypted at all times**, and servers or third parties never access plaintext data.


## Features

- 🔒 **Full Privacy:** User data is encrypted client-side and only encrypted data is sent to the coprocessor.
- ⚡ **Homomorphic Compute:** Perform computations securely on encrypted data using Zama Coprocessor.
- 🌐 **Easy Setup:** Quick setup with Docker and npm; just configure the `.env` file.
- 📊 **Health Data Analysis:** Upload example data, encrypt it, and view secure results.
- 🧪 **Competition Ready:** Frontend + Backend + FHE Compute fully integrated.

## Requirements / Dependencies

### System Requirements

- Node.js ≥ 20.x
- npm ≥ 9.x
- Docker ≥ 24.x (optional, recommended for fast deployment)
- Modern browser (Chrome, Edge, Firefox)

### npm Packages

- Frontend:
  - `@zama-fhe/relayer-sdk`
  - `react`, `vite`, `typescript`
- Backend:
  - `express`, `dotenv`
  - `@zama-fhe/relayer-sdk`

## Installation Steps

1. **Clone and Open the Repository:**

```bash
git clone <repo-url>
cd encure_repo
```

2. **Configure Environment Variables:**

```bash
cp .env.example .env
cp backend/.env.example backend/.env
```

Update the `.env` files with your credentials:

```env
RELAYER_URL=https://relayer.testnet.zama.cloud
GATEWAY_URL=https://gateway.testnet.zama.cloud
RELAYER_API_KEY=your_api_key
```

3. **Install Dependencies:**

```bash
# Frontend
cd frontend
npm install

# Backend
cd ../backend
npm install
```

4. **Start the Application:**

```bash
# Frontend
cd frontend
npm run dev

# Backend
cd backend
npm run start
```

5. **Access the Application in Browser:**

```text
http://localhost:5173
```

## Usage / Demo Flow

1. **Generate Key Pair**
   - Click "Generate Keypair"
   - Client-side TFHE key pair is generated

2. **Encrypt and Submit Data**
   - Upload user data
   - Submit data securely through the Relayer to the coprocessor

3. **Retrieve and Decrypt Results**
   - Coprocessor processes the encrypted data and returns the result
   - Frontend decrypts and displays the outcome

## Project Architecture

```text
Frontend (React + Vite)
  └── Zama Relayer Client (zamaRelayerClient.ts)
Backend (Node.js + Express)
  └── Relayer Service (relayerService.ts)
Coprocessor (Zama Cloud / FHEVM)
  └── Homomorphic computation
```

## Developer Notes

- Refer to the [Zama Relayer SDK Documentation](https://docs.zama.ai/protocol/relayer-sdk-guides) for integration details.
- FHE computations always work with encrypted client-side data.
- Without proper `.env` values, real FHE computations will not run.

## Competition Preparation

- 🔹 **Easy Setup:** Judges or users can run it with minimal commands
- 🔹 **Privacy Guarantee:** Data is never exposed in plaintext on the server
- 🔹 **Performance:** Real-time homomorphic computations via Coprocessor
- 🔹 **Demo Ready:** Frontend workflow allows data upload → submit → view results

## Future Improvements

- Advanced data analysis algorithms
- Role-based access control
- Interactive live demo videos for competition

 Disclaimer: This is a demo application for educational purposes. Use at your own risk and never use real funds on testnet applications.