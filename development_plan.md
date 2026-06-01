# GRADMINT — Decentralized Academic Certificate Issuance & Verification System
## Complete Step-by-Step Development Plan

> **How to use this document:**
> Copy any **"Prompt to AI"** section verbatim and paste it into your AI assistant. Each step builds on the previous one. Follow the **"Verify"** checklist after each step before moving forward.
>
> **Project Name:** GRADMINT
> **Stack:** Solidity · Hardhat · Node.js · Express · MongoDB · IPFS (Pinata) · React (Vite) · TypeScript · Tailwind CSS · Wagmi · RainbowKit
> **Folder Structure:**
> ```
> Blockchain-certifcattion-verfication/
> ├── blockchain/          ← Hardhat project (smart contract)
> ├── server/              ← Node.js + Express backend  (already bootstrapped)
> └── client/              ← Vite + React + TypeScript frontend (already bootstrapped)
> ```

---

## Current Project Status

The following already exists in this project:

### ✅ `client/` — DONE (frontend scaffolded)
- Vite + React + TypeScript + Tailwind CSS configured
- RainbowKit + Wagmi + TanStack Query wired in `main.tsx`
- React Router routes: `/`, `/admin`, `/student`, `/verify`
- All pages created: `Home.tsx`, `Admin.tsx`, `Student.tsx`, `Verify.tsx`
- All components created: `IssueForm`, `CertificateTable`, `RevokeButton`, `VerifyByID`, `VerifyByPDF`, `ResultCard`, `NFTCard`, `NFTGrid`, `Navbar`, `Footer`, common UI
- `apiClient.ts` — all API calls wired: `issueCertificate`, `searchCertificates`, `fetchStudentCertificates`, `lookupPdfHash`, `revokeCertificateApi`
- `constants/wagmiConfig.ts` — configured for Sepolia testnet
- `constants/contract.ts` — ABI + `getContractAddress()` helper
- `hooks/useIsAdmin.ts` — reads contract `owner()` on-chain

### ✅ `server/` — PARTIALLY DONE (bootstrapped)
- `index.js` — Express server + CORS + MongoDB connect
- `config/db.js` — MongoDB connection
- `models/` — **EMPTY** (needs Certificate model)
- `routes/` — **EMPTY** (needs all routes)
- `controllers/` — **EMPTY** (needs all controllers)
- No services folder yet (IPFS, email, hash, NFT, QR)

### ❌ `blockchain/` — NOT YET CREATED
- Hardhat project not initialized
- No smart contract written

---

## PHASE 1: Smart Contract (blockchain/)

---

### STEP 1 — Initialize Hardhat & Write the Smart Contract

**What this step does:**
Creates the `blockchain/` Hardhat workspace. Writes the `CertificateNFT.sol` ERC-721 smart contract that mints certificates as NFTs, stores certificate metadata, handles revocation, and provides a public `verifyCertificate` function.

**Prerequisites:** Node.js installed, MetaMask wallet created, Alchemy account created for Sepolia RPC URL.

---

#### 1.1 — Run these commands first (in your terminal):

```powershell
# Navigate to project root
cd "d:\Projects\college-projects\Blockchain-certifcattion-verfication"

# Create blockchain folder and initialize Hardhat
mkdir blockchain
cd blockchain
npm init -y
npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox
npx hardhat init
# Choose: "Create a JavaScript project"
# Accept all defaults (yes to .gitignore, yes to install deps)

# Install OpenZeppelin contracts
npm install @openzeppelin/contracts

# Install dotenv for env variables
npm install dotenv
```

---

#### 1.2 — Create `.env` inside `blockchain/`:

```
PRIVATE_KEY=your_metamask_wallet_private_key_here
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_ALCHEMY_API_KEY
ETHERSCAN_API_KEY=your_etherscan_api_key_here
```   

> **WARNING:** Never commit this file. Add `blockchain/.env` to `.gitignore`.

---

#### 1.3 — Prompt to AI (copy and paste this):

```
I am building a blockchain-based academic certificate verification system called GRADMINT.
I have already initialized a Hardhat proje   ct inside my `blockchain/` folder with OpenZeppelin contracts installed.

Please create the following two files for me:

---

FILE 1: `blockchain/hardhat.config.js`

Requirements:
- Use CommonJS (require syntax, NOT import)
- Import `@nomicfoundation/hardhat-toolbox` and `dotenv`
- Load dotenv at the top
- Configure networks: { sepolia: { url: process.env.SEPOLIA_RPC_URL, accounts: [process.env.PRIVATE_KEY] } }
- Configure etherscan: { apiKey: process.env.ETHERSCAN_API_KEY }
- Set solidity version to "0.8.20"

---

FILE 2: `blockchain/contracts/CertificateNFT.sol`

Requirements:
- Solidity version: ^0.8.20
- Import from OpenZeppelin: ERC721URIStorage, Ownable
- Contract name: CertificateNFT, inherits ERC721URIStorage and Ownable
- Constructor: takes no arguments. Call ERC721("CertificateNFT", "CERT") and Ownable(msg.sender)
- State:
  - uint256 private _tokenIdCounter (starts at 0)
  - struct Certificate { uint256 issueDate; uint256 expiryDate; bool isRevoked; }
  - mapping(uint256 => Certificate) public certificates
- Functions:
  1. `issueCertificate(address studentWallet, string memory name, string memory roll, string memory course, uint256 expiryTimestamp, string memory metadataURI) external onlyOwner returns (uint256)`
     - Increment _tokenIdCounter, get current tokenId
     - _safeMint(studentWallet, tokenId)
     - _setTokenURI(tokenId, metadataURI)
     - Store Certificate{ issueDate: block.timestamp, expiryDate: expiryTimestamp, isRevoked: false }
     - Emit a CertificateIssued event
     - Return tokenId
  2. `revokeCertificate(uint256 tokenId) external onlyOwner`
     - Require: certificate is not already revoked
     - Set certificates[tokenId].isRevoked = true
     - Emit CertificateRevoked event
  3. `verifyCertificate(uint256 tokenId) external view returns (string memory)`
     - If _ownerOf(tokenId) == address(0): return "INVALID"
     - If isRevoked: return "REVOKED"
     - If block.timestamp > expiryDate: return "EXPIRED"
     - Otherwise: return "VALID"
- Events: CertificateIssued(uint256 indexed tokenId, address indexed recipient, string metadataURI), CertificateRevoked(uint256 indexed tokenId)

Give me the complete file content for both files.
```

---

#### 1.4 — Verify Step 1:

- [ ] `blockchain/contracts/CertificateNFT.sol` exists
- [ ] `blockchain/hardhat.config.js` exists and has Sepolia network config
- [ ] Run `cd blockchain && npx hardhat compile` — should output "Compiled 1 Solidity file"
- [ ] No compiler errors

---

### STEP 2 — Write Hardhat Tests

**What this step does:**
Writes unit tests to verify the smart contract logic before deploying. Tests cover: minting, expiry checking, revocation, and the `verifyCertificate` function.

---

#### 2.1 — Prompt to AI (copy and paste this):

```
I have a Hardhat project inside `blockchain/` with a `CertificateNFT.sol` contract (ERC-721, uses OpenZeppelin ERC721URIStorage + Ownable).

The contract has these functions:
- issueCertificate(address studentWallet, string name, string roll, string course, uint256 expiryTimestamp, string metadataURI) onlyOwner returns (uint256 tokenId)
- revokeCertificate(uint256 tokenId) onlyOwner
- verifyCertificate(uint256 tokenId) view returns (string: "VALID", "REVOKED", "EXPIRED", "INVALID")

Please create the test file `blockchain/test/CertificateNFT.test.js` using Hardhat's built-in `ethers` and `chai`.

Tests to write:
1. "Should deploy and set owner correctly" — check owner() == deployer
2. "Should mint a certificate to a student wallet" — call issueCertificate with a future expiry, check tokenId == 1, ownerOf(1) == studentWallet
3. "Should return VALID for a valid certificate" — verifyCertificate(1) == "VALID"
4. "Should return EXPIRED for an expired certificate" — issue with past expiry timestamp, check verifyCertificate == "EXPIRED"
5. "Should return REVOKED after revocation" — issue, then revoke, verifyCertificate == "REVOKED"
6. "Should return INVALID for a non-existent token" — verifyCertificate(9999) == "INVALID"
7. "Should revert if non-owner tries to issue" — call issueCertificate from a non-owner account, expect revert

Use ethers.getSigners() to get [owner, student, nonOwner].
Use time manipulation with ethers.provider.send("evm_increaseTime", [seconds]) where needed for expiry tests.

Give me the complete test file.
```

---

#### 2.2 — Verify Step 2:

- [ ] `blockchain/test/CertificateNFT.test.js` exists
- [ ] Run `cd blockchain && npx hardhat test` — all 7 tests should pass
- [ ] No test failures

---

### STEP 3 — Deploy Smart Contract to Sepolia

**What this step does:**
Writes the deploy script and deploys the `CertificateNFT` contract to the Ethereum Sepolia testnet. After deployment, saves the contract address for use in the frontend and backend.

**Prerequisites:** Your MetaMask wallet needs Sepolia ETH. Get it free at https://www.alchemy.com/faucets/ethereum-sepolia

---

#### 3.1 — Prompt to AI (copy and paste this):

```
I have a Hardhat project in `blockchain/` with `contracts/CertificateNFT.sol` compiled successfully.

Please create the file `blockchain/scripts/deploy.js`.

Requirements:
- Use CommonJS (require, not import)
- Use Hardhat's ethers to get the deployer signer: const [deployer] = await ethers.getSigners()
- Log the deployer address and its balance
- Deploy CertificateNFT: const contract = await ethers.deployContract("CertificateNFT")
- Wait for deployment to complete: await contract.waitForDeployment()
- Log the deployed contract address: console.log("CertificateNFT deployed to:", await contract.getAddress())
- Log a reminder to update the .env files in both server/ and client/ with this address

Give me the complete deploy.js file.
```

---

#### 3.2 — Run the deploy command:

```powershell
# Make sure you are in the blockchain folder
cd "d:\Projects\college-projects\Blockchain-certifcattion-verfication\blockchain"
npx hardhat run scripts/deploy.js --network sepolia
```

#### 3.3 — After deployment, save the contract address:

Copy the deployed address from the terminal output (looks like `0xAbCd...1234`).

Update **`server/.env`**:
```
CONTRACT_ADDRESS=0xYOUR_DEPLOYED_ADDRESS_HERE
```

Update **`client/.env`** (create this file in the `client/` folder):
```
VITE_API_URL=http://localhost:5000
VITE_CONTRACT_ADDRESS=0xYOUR_DEPLOYED_ADDRESS_HERE
VITE_CHAIN_ID=11155111
VITE_WALLETCONNECT_PROJECT_ID=your_walletconnect_cloud_project_id
VITE_IPFS_GATEWAY=https://gateway.pinata.cloud/ipfs/
```

---

#### 3.4 — Verify Step 3:

- [ ] Terminal shows: `CertificateNFT deployed to: 0x...`
- [ ] Contract address saved to both `server/.env` and `client/.env`
- [ ] (Optional) Go to https://sepolia.etherscan.io/ and search for the contract address — should show "ERC-721 Token Tracker"

---

## PHASE 2: Backend (server/)

---

### STEP 4 — Create the Certificate Mongoose Model

**What this step does:**
Creates the MongoDB schema for storing certificate metadata after a certificate is issued. This includes all on-chain references (tokenId, txHash, IPFS CIDs) as well as off-chain metadata (student info, email, status).

---

#### 4.1 — Prompt to AI (copy and paste this):

```
I have an Express + MongoDB backend in the `server/` folder. The entry point is `server/index.js`.

Please create the file `server/models/Certificate.model.js`.

Requirements:
- Use CommonJS (require, not import)
- Use mongoose
- Schema name: CertificateSchema
- Model name: Certificate
- Fields:
  - certID: { type: String, unique: true } — a generated unique ID like "CERT-2024-0001"
  - tokenId: { type: Number, unique: true, required: true }
  - studentName: { type: String, required: true, trim: true }
  - rollNumber: { type: String, required: true, trim: true }
  - course: { type: String, required: true }
  - college: { type: String, required: true }
  - email: { type: String, required: true, lowercase: true }
  - studentWallet: { type: String, required: true, lowercase: true }
  - ipfsPdfCID: { type: String } — the IPFS CID for the PDF file
  - ipfsMetadataCID: { type: String } — the IPFS CID for the metadata JSON
  - pdfHash: { type: String } — SHA256 hash of the certificate PDF
  - txHash: { type: String } — the Ethereum transaction hash of the mint
  - issueDate: { type: Date, default: Date.now }
  - expiryDate: { type: Date, required: true }
  - status: { type: String, enum: ["active", "revoked", "expired"], default: "active" }
- Add timestamps: true to the schema options
- Export as: module.exports = mongoose.model("Certificate", CertificateSchema)

Give me the complete file.
```

---

#### 4.2 — Verify Step 4:

- [ ] `server/models/Certificate.model.js` exists
- [ ] No syntax errors (run `node -e "require('./models/Certificate.model.js')"` from `server/` folder)

---

### STEP 5 — Install Backend Dependencies & Create Services

**What this step does:**
Installs all missing npm packages needed for PDF generation, IPFS uploads, email sending, QR code generation, and Ethereum interaction. Then creates all the service files that contain the core business logic.

---

#### 5.1 — Run these install commands:

```powershell
cd "d:\Projects\college-projects\Blockchain-certifcattion-verfication\server"

# Ethereum interaction
npm install ethers

# IPFS upload via Pinata
npm install @pinata/sdk

# PDF generation (renders HTML to PDF in Node.js)
npm install puppeteer

# Email sending
npm install nodemailer

# QR code generation
npm install qrcode

# File upload parsing (multipart/form-data)
npm install multer

# UUID for generating unique cert IDs
npm install uuid
```

---

#### 5.2 — Update `server/.env` with all required credentials:

```env
PORT=5000
MONGO_URI=mongodb+srv://USERNAME:PASSWORD@cluster.mongodb.net/gradmint?retryWrites=true&w=majority

# Pinata IPFS
PINATA_API_KEY=your_pinata_api_key
PINATA_SECRET_KEY=your_pinata_secret_api_key
PINATA_GATEWAY=https://gateway.pinata.cloud/ipfs/

# Ethereum
PRIVATE_KEY=your_metamask_private_key
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_ALCHEMY_API_KEY
CONTRACT_ADDRESS=0xYOUR_DEPLOYED_CONTRACT_ADDRESS

# Email (Gmail)
EMAIL_USER=yourgmail@gmail.com
EMAIL_PASS=your_16_char_gmail_app_password

# Frontend URL (for QR code links)
FRONTEND_URL=http://localhost:5173
```

---

#### 5.3 — Prompt to AI: Hash Service

```
I am building an Express backend for GRADMINT, a blockchain certificate system.

Please create the file `server/services/hash.service.js`.

Requirements:
- Use CommonJS (require syntax)
- Import Node.js built-in `crypto`
- Export one function: `hashPdfBuffer(pdfBuffer)`
  - Takes a Buffer as input
  - Returns a hex string of the SHA-256 hash of that buffer
  - Example: returns "a3f1d2..." (64 character hex string)

Give me the complete file.
```

---

#### 5.4 — Prompt to AI: IPFS Service (Pinata)

```
I am building an Express backend for GRADMINT, a blockchain certificate system.

Please create the file `server/services/ipfs.service.js`.

Requirements:
- Use CommonJS (require syntax)
- Import `@pinata/sdk` and `stream` (built-in)
- Initialize Pinata using process.env.PINATA_API_KEY and process.env.PINATA_SECRET_KEY

Export two async functions:

1. `uploadPdfToIPFS(pdfBuffer, filename)`
   - Convert the Buffer to a readable stream
   - Pin it to Pinata using pinata.pinFileToIPFS(stream, { pinataMetadata: { name: filename } })
   - Return the IPFS CID (result.IpfsHash)

2. `uploadMetadataToIPFS(metadataObject, name)`
   - Pin a JSON object using pinata.pinJSONToIPFS(metadataObject, { pinataMetadata: { name } })
   - Return the IPFS CID (result.IpfsHash)

Both functions should throw a descriptive error if upload fails.

Give me the complete file.
```

---

#### 5.5 — Prompt to AI: Email Service

```
I am building an Express backend for GRADMINT, a blockchain certificate system.

Please create the file `server/services/email.service.js`.

Requirements:
- Use CommonJS (require syntax)
- Import `nodemailer`
- Create a transporter using Gmail SMTP:
  - host: "smtp.gmail.com", port: 587, secure: false
  - auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }

Export one async function: `sendCertificateEmail(options)`

The `options` object will have these properties:
- to: recipient email
- studentName: student's full name
- course: course name
- college: college name
- tokenId: NFT token ID number
- txHash: Ethereum transaction hash
- ipfsGatewayUrl: full URL to view certificate PDF on IPFS (like https://gateway.pinata.cloud/ipfs/CID)
- qrCodeDataURL: a base64 data URL of the QR code image (starts with "data:image/png;base64,...")
- expiryDate: formatted expiry date string

The function should send an HTML email with:
- Subject: "Your Academic Certificate has been Issued — GRADMINT"
- A well-formatted HTML body that includes:
  - Student name, course, college
  - Token ID and a link to Etherscan using txHash (https://sepolia.etherscan.io/tx/{txHash})
  - The certificate PDF link (ipfsGatewayUrl) as a clickable button
  - The QR code embedded as an <img> tag using the qrCodeDataURL
  - Expiry date
  - A branded footer mentioning GRADMINT

Give me the complete file with the full HTML template.
```

---

#### 5.6 — Prompt to AI: QR Service

```
I am building an Express backend for GRADMINT, a blockchain certificate system.

Please create the file `server/services/qr.service.js`.

Requirements:
- Use CommonJS (require syntax)
- Import `qrcode`

Export one async function: `generateQRCode(verifyUrl)`
- Takes a URL string as input (e.g., http://localhost:5173/verify?tokenId=1)
- Generates a QR code from that URL
- Returns a base64 data URL string using qrcode.toDataURL(verifyUrl, { width: 300, margin: 2 })

Give me the complete file.
```

---

#### 5.7 — Prompt to AI: NFT Service (Blockchain Interaction)

```
I am building an Express backend for GRADMINT, a blockchain certificate system.

Please create the file `server/services/nft.service.js`.

Requirements:
- Use CommonJS (require syntax)
- Import `ethers` from the "ethers" package (v6 syntax)
- Load environment variables (process.env): PRIVATE_KEY, SEPOLIA_RPC_URL, CONTRACT_ADDRESS

The ABI should include only these 3 functions (define it inline as an array):
1. issueCertificate(address studentWallet, string name, string roll, string course, uint256 expiry, string metadataURI) → uint256
2. revokeCertificate(uint256 tokenId) → void
3. verifyCertificate(uint256 tokenId) view → string

Setup:
- Create a JsonRpcProvider using SEPOLIA_RPC_URL
- Create a Wallet using PRIVATE_KEY and the provider
- Create a Contract instance using CONTRACT_ADDRESS, the ABI, and the wallet signer

Export two async functions:

1. `mintCertificateNFT({ studentWallet, name, roll, course, expiryTimestamp, metadataURI })`
   - Calls contract.issueCertificate(...) with those arguments
   - Waits for transaction receipt: const receipt = await tx.wait()
   - Returns: { tokenId: Number(receipt.logs[0].topics[3] or parse from events), txHash: receipt.hash }
   - NOTE: To get tokenId from receipt, parse the Transfer event log. The tokenId is the third indexed topic (topics[3]) decoded as BigInt then to Number.

2. `revokeNFT(tokenId)`
   - Calls contract.revokeCertificate(tokenId)
   - Waits for receipt
   - Returns: { txHash: receipt.hash }

Handle errors with descriptive messages.

Give me the complete file using ethers v6 syntax.
```

---

#### 5.8 — Verify Step 5:

- [ ] All 5 service files exist in `server/services/`
- [ ] No syntax errors (run `node -e "require('./services/hash.service.js')"` etc. from server/)
- [ ] `.env` has all required keys filled in

---

### STEP 6 — Create the Issue Controller & Route (POST /api/issue)

**What this step does:**
This is the most critical backend endpoint. When the admin submits the issue form, this controller orchestrates the entire pipeline:
`Validate Input → Generate PDF → Hash PDF → Upload PDF to IPFS → Build Metadata JSON → Upload Metadata to IPFS → Mint NFT on-chain → Save to MongoDB → Generate QR Code → Send Email → Return Response`

---

#### 6.1 — Prompt to AI (copy and paste this):

```
I am building an Express backend for GRADMINT, a blockchain certificate system.

I have these service files already created:
- server/services/hash.service.js → exports hashPdfBuffer(buffer) → returns hex string
- server/services/ipfs.service.js → exports uploadPdfToIPFS(buffer, filename), uploadMetadataToIPFS(obj, name)
- server/services/email.service.js → exports sendCertificateEmail(options)
- server/services/qr.service.js → exports generateQRCode(url) → returns base64 data URL
- server/services/nft.service.js → exports mintCertificateNFT({studentWallet, name, roll, course, expiryTimestamp, metadataURI}), revokeNFT(tokenId)
- server/models/Certificate.model.js → mongoose model

Please create TWO files:

---

FILE 1: `server/controllers/issue.controller.js`

This controller handles `POST /api/issue`.

Request body (JSON):
{
  "studentName": "Rahul Sharma",
  "rollNumber": "CSE2021045",
  "course": "B.Tech Computer Science",
  "college": "ABC Institute of Technology",
  "email": "rahul@example.com",
  "studentWallet": "0xabc...123",
  "expiryDate": "2027-06-30"   // ISO date string
}

The controller function `issueCertificate` must:
1. Validate all required fields. If any missing, return 400 with { message: "All fields are required" }
2. Convert expiryDate string to a Unix timestamp (in seconds): Math.floor(new Date(expiryDate).getTime() / 1000)
3. Generate a simple certificate PDF using puppeteer:
   - Create an HTML string with a well-designed certificate layout showing: student name, roll number, course, college, issue date (today), expiry date
   - Use puppeteer.launch({ headless: true, args: ['--no-sandbox'] })
   - Go to a data: URL with the HTML: await page.goto(`data:text/html,${encodeURIComponent(html)}`)
   - Generate PDF buffer: const pdfBuffer = await page.pdf({ format: 'A4', landscape: true, printBackground: true })
   - Close browser
4. Hash the PDF buffer using hashPdfBuffer(pdfBuffer) → pdfHash
5. Upload PDF to IPFS: ipfsPdfCID = await uploadPdfToIPFS(pdfBuffer, `cert_${rollNumber}.pdf`)
6. Build metadata JSON object:
   {
     name: `Certificate - ${studentName}`,
     description: `Academic Certificate for ${studentName} from ${college}`,
     image: `${process.env.PINATA_GATEWAY}${ipfsPdfCID}`,
     attributes: [
       { trait_type: "Student Name", value: studentName },
       { trait_type: "Roll Number", value: rollNumber },
       { trait_type: "Course", value: course },
       { trait_type: "College", value: college },
       { trait_type: "Issue Date", value: new Date().toISOString() },
       { trait_type: "Expiry Date", value: expiryDate },
       { trait_type: "PDF Hash", value: pdfHash }
     ]
   }
7. Upload metadata to IPFS: ipfsMetadataCID = await uploadMetadataToIPFS(metadataObject, `meta_${rollNumber}`)
8. Build the metadata IPFS URI: `ipfs://${ipfsMetadataCID}`
9. Mint NFT on-chain: const { tokenId, txHash } = await mintCertificateNFT({ studentWallet, name: studentName, roll: rollNumber, course, expiryTimestamp, metadataURI })
10. Generate certID: `CERT-${new Date().getFullYear()}-${String(tokenId).padStart(4, '0')}`
11. Save to MongoDB (create new Certificate document with all fields including pdfHash, tokenId, txHash, ipfsPdfCID, ipfsMetadataCID, certID)
12. Generate QR code URL: `${process.env.FRONTEND_URL}/verify?tokenId=${tokenId}`
13. Generate QR code: qrDataURL = await generateQRCode(verifyUrl)
14. Send email to student: await sendCertificateEmail({ to: email, studentName, course, college, tokenId, txHash, ipfsGatewayUrl: `${process.env.PINATA_GATEWAY}${ipfsPdfCID}`, qrCodeDataURL: qrDataURL, expiryDate })
15. Return 201 response:
    { success: true, tokenId, txHash, certID, ipfsPdfCID, ipfsMetadataCID, message: "Certificate issued successfully" }

Handle all errors with try/catch and return 500 with { message: error.message }.

---

FILE 2: `server/routes/issue.routes.js`

Simple Express router:
- POST / → calls issueCertificate controller
- Export as router

Use CommonJS syntax.

Give me the complete content of both files.
```

---

#### 6.2 — Wire the route into `server/index.js`:

After creating the route file, add this to `server/index.js` (after the existing routes):

```javascript
const issueRoutes = require("./routes/issue.routes");
app.use("/api/issue", issueRoutes);
```

---

#### 6.3 — Verify Step 6:

- [ ] `server/controllers/issue.controller.js` exists
- [ ] `server/routes/issue.routes.js` exists
- [ ] `server/index.js` now imports and uses the issue routes
- [ ] Start server: `cd server && npm run dev` — no crash errors

---

### STEP 7 — Create Verify, Revoke, Search & Student Routes

**What this step does:**
Creates the remaining 4 API endpoints that the frontend is already calling:
- `GET /api/verify/pdf?hash=...` — look up a certificate by its PDF hash
- `PUT /api/revoke` — mark a certificate as revoked in MongoDB
- `GET /api/search?q=...` — search certificates by name or roll number
- `GET /api/student/:wallet` — fetch all certificates for a wallet address

---

#### 7.1 — Prompt to AI (copy and paste this):

```
I am building an Express backend for GRADMINT. I already have:
- server/models/Certificate.model.js (mongoose model with fields: tokenId, certID, studentName, rollNumber, course, college, email, studentWallet, ipfsPdfCID, ipfsMetadataCID, pdfHash, txHash, issueDate, expiryDate, status)

Please create the following 8 files (4 controllers + 4 route files):

---

FILE 1: `server/controllers/verify.controller.js`

Function: `verifyByPdfHash(req, res)`
- GET /api/verify/pdf?hash=HASH_STRING
- Extract hash from req.query.hash
- If no hash: return 400 { message: "hash query param required" }
- Search MongoDB: Certificate.findOne({ pdfHash: hash })
- If not found: return 404 { found: false, message: "No certificate found with this PDF hash" }
- If found: return 200 { found: true, tokenId: cert.tokenId, certificate: cert }

---

FILE 2: `server/routes/verify.routes.js`
- GET /pdf → verifyByPdfHash

---

FILE 3: `server/controllers/revoke.controller.js`

Function: `revokeCertificate(req, res)`
- PUT /api/revoke
- Body: { tokenId: number }
- If no tokenId: return 400 { message: "tokenId is required" }
- Find certificate in MongoDB: Certificate.findOne({ tokenId })
- If not found: return 404 { message: "Certificate not found" }
- If already revoked: return 400 { message: "Certificate is already revoked" }
- Update in MongoDB: cert.status = "revoked", await cert.save()
- Return 200 { success: true, message: "Certificate revoked in database" }

NOTE: The actual on-chain revocation is done by the FRONTEND via MetaMask (Wagmi's useWriteContract). This endpoint only updates the database record to stay in sync.

---

FILE 4: `server/routes/revoke.routes.js`
- PUT / → revokeCertificate

---

FILE 5: `server/controllers/search.controller.js`

Function: `searchCertificates(req, res)`
- GET /api/search?q=QUERY
- Extract q from req.query.q
- If no q or q.length < 2: return 400 { message: "q must be at least 2 characters" }
- Search MongoDB using a case-insensitive regex on both studentName and rollNumber:
  Certificate.find({ $or: [ { studentName: { $regex: q, $options: "i" } }, { rollNumber: { $regex: q, $options: "i" } } ] }).sort({ issueDate: -1 }).limit(20)
- Return 200 { certificates: results }

---

FILE 6: `server/routes/search.routes.js`
- GET / → searchCertificates

---

FILE 7: `server/controllers/student.controller.js`

Function: `getStudentCertificates(req, res)`
- GET /api/student/:wallet
- Extract wallet from req.params.wallet
- If no wallet: return 400 { message: "wallet param required" }
- Search MongoDB: Certificate.find({ studentWallet: wallet.toLowerCase() }).sort({ issueDate: -1 })
- Return 200 { certificates: results }

---

FILE 8: `server/routes/student.routes.js`
- GET /:wallet → getStudentCertificates

All files should use CommonJS syntax. Give me the complete content of all 8 files.
```

---

#### 7.2 — Wire all routes into `server/index.js`:

Update `server/index.js` to look like this:

```javascript
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

// Health check
app.get("/", (req, res) => {
  res.json({ message: "GRADMINT API is running" });
});

// Routes
app.use("/api/issue",   require("./routes/issue.routes"));
app.use("/api/verify",  require("./routes/verify.routes"));
app.use("/api/revoke",  require("./routes/revoke.routes"));
app.use("/api/search",  require("./routes/search.routes"));
app.use("/api/student", require("./routes/student.routes"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`GRADMINT server running on port ${PORT}`));
```

---

#### 7.3 — Verify Step 7:

- [ ] All 8 files created in `server/controllers/` and `server/routes/`
- [ ] `server/index.js` updated with all 5 routes
- [ ] Restart server: `npm run dev` in `server/` — no errors
- [ ] Test health check: open `http://localhost:5000/` — should return JSON message

---

## PHASE 3: Frontend Completion (client/)

> The frontend scaffolding is already done. What's missing is wiring the live backend responses and testing end-to-end.

---

### STEP 8 — Configure Frontend Environment & Test API Connection

**What this step does:**
Creates the `.env` file in the `client/` folder and verifies the frontend can talk to the backend. The `client/.env.example` file already shows what's needed.

---

#### 8.1 — Create `client/.env`:

```env
VITE_API_URL=http://localhost:5000
VITE_CONTRACT_ADDRESS=0xYOUR_DEPLOYED_CONTRACT_ADDRESS
VITE_CHAIN_ID=11155111
VITE_WALLETCONNECT_PROJECT_ID=your_walletconnect_cloud_project_id
VITE_IPFS_GATEWAY=https://gateway.pinata.cloud/ipfs/
```

> Get your WalletConnect Project ID free at: https://cloud.walletconnect.com/

---

#### 8.2 — Start both servers and run the frontend:

```powershell
# Terminal 1 — Backend
cd "d:\Projects\college-projects\Blockchain-certifcattion-verfication\server"
npm run dev

# Terminal 2 — Frontend
cd "d:\Projects\college-projects\Blockchain-certifcattion-verfication\client"
npm run dev
```

---

#### 8.3 — Verify Step 8:

- [ ] Backend is running at `http://localhost:5000`
- [ ] Frontend is running at `http://localhost:5173`
- [ ] Open frontend in browser — home page loads
- [ ] RainbowKit Connect Wallet button appears in the Navbar
- [ ] No console errors about missing environment variables

---

### STEP 9 — Test the Complete Issue Flow (End-to-End)

**What this step does:**
Tests the full certificate issuance pipeline by connecting the admin wallet and issuing a test certificate.

---

#### 9.1 — Steps to test:

1. Open `http://localhost:5173/admin`
2. Click **Connect Wallet** and connect your MetaMask wallet (the one that deployed the contract)
3. The page should show "Admin panel" (not "Access denied") — confirming the `useIsAdmin` hook works
4. Fill in the Issue Certificate form:
   - Student Name: `Test Student`
   - Roll Number: `CSE2024001`
   - Course: `B.Tech Computer Science`
   - College: `Test University`
   - Email: (your own email for testing)
   - Student Wallet: (any valid Ethereum address)
   - Expiry Date: `2028-12-31`
5. Click **Issue Certificate**
6. Watch the terminal logs in `server/` to see the pipeline progress
7. When complete, the form should show: Token ID and a link to Etherscan

---

#### 9.2 — Verify Step 9:

- [ ] Certificate issued successfully (no 500 errors in server terminal)
- [ ] Token ID shown in admin form response
- [ ] Etherscan link shows the minting transaction
- [ ] Pinata dashboard shows 2 new pins (PDF + metadata JSON)
- [ ] MongoDB Atlas shows 1 new document in the `certificates` collection
- [ ] Student received email with certificate PDF link and QR code
- [ ] Open `http://localhost:5173/verify?tokenId=1` — shows the certificate as VALID

---

### STEP 10 — Test Verification & Revocation (End-to-End)

**What this step does:**
Tests the two remaining user flows — public verification and admin revocation.

---

#### 10.1 — Test Verification by Token ID:

1. Open `http://localhost:5173/verify`
2. In the **"By token ID"** tab, type `1`
3. Click **Verify**
4. Should show a green **VALID** result card with student name, course, expiry date

---

#### 10.2 — Test Verification by PDF:

1. Download the certificate PDF from the email you received
2. Go to `http://localhost:5173/verify`
3. Click the **"By PDF upload"** tab
4. Upload the downloaded PDF
5. Should show the same **VALID** result (PDF hash matches the stored hash)

---

#### 10.3 — Test Certificate Revocation:

1. Go to `http://localhost:5173/admin` with admin wallet connected
2. In the **Search & Revoke** section, search for `Test Student`
3. Click **Revoke** on the certificate row
4. MetaMask popup will appear — confirm the transaction
5. After transaction confirms: row status changes to "Revoked"
6. Go back to `http://localhost:5173/verify`, enter token ID `1`
7. Should now show red **REVOKED** status

---

#### 10.4 — Test Student Portal:

1. Go to `http://localhost:5173/student`
2. Connect the wallet that received the certificate NFT
3. The NFT card should appear with certificate details and a download PDF button

---

#### 10.5 — Verify Step 10:

- [ ] Verification by Token ID works → VALID shown
- [ ] Verification by PDF upload works → VALID shown  
- [ ] Revocation works → MetaMask confirms on-chain, DB updated → REVOKED shown
- [ ] Student portal shows certificate NFT cards

---

## PHASE 4: Polish & Deployment

---

### STEP 11 — Add Missing Polish & Error Handling

**What this step does:**
Reviews the frontend for any broken states or missing UI elements and adds finishing touches.

---

#### 11.1 — Prompt to AI if any component is broken:

```
I am working on the GRADMINT blockchain certificate system (Vite + React + TypeScript + Tailwind CSS).

The file `client/src/components/[COMPONENT_NAME].tsx` has an issue: [DESCRIBE THE ISSUE]

Here is the current code:
[PASTE THE CURRENT FILE CONTENT]

Please fix the issue and give me the corrected complete file.
```

---

#### 11.2 — Check these common issues:

- [ ] `Navbar.tsx` — dark mode toggle works, connect button shows
- [ ] `NetworkWarning.tsx` — appears if user is on wrong network (not Sepolia)
- [ ] `ResultCard.tsx` — shows correct color for VALID (green), REVOKED (red), EXPIRED (yellow), INVALID (gray)
- [ ] `NFTCard.tsx` — download PDF button uses `VITE_IPFS_GATEWAY + ipfsPdfCID`
- [ ] `RevokeButton.tsx` — calls both on-chain `revokeCertificate` AND backend `PUT /api/revoke` via `revokeCertificateApi`

---

### STEP 12 — Deploy to Production

**What this step does:**
Deploys the backend to Render (free) and the frontend to Vercel (free).

---

#### 12.1 — Deploy Backend to Render:

1. Create a free account at https://render.com
2. Click **New → Web Service**
3. Connect your GitHub repository
4. Set:
   - Root Directory: `server`
   - Build Command: `npm install`
   - Start Command: `node index.js`
5. Add all environment variables from `server/.env` into Render's Environment settings
6. Deploy → copy the Render URL (e.g., `https://gradmint-api.onrender.com`)

---

#### 12.2 — Deploy Frontend to Vercel:

1. Create a free account at https://vercel.com
2. Click **Add New → Project**
3. Import your GitHub repository
4. Set:
   - Root Directory: `client`
   - Framework Preset: Vite
5. Add environment variables:
   - `VITE_API_URL` = your Render backend URL
   - `VITE_CONTRACT_ADDRESS` = your deployed contract address
   - `VITE_CHAIN_ID` = `11155111`
   - `VITE_WALLETCONNECT_PROJECT_ID` = your WalletConnect project ID
   - `VITE_IPFS_GATEWAY` = `https://gateway.pinata.cloud/ipfs/`
6. Deploy → copy the Vercel URL

---

#### 12.3 — Update Backend CORS for Production:

Update `server/index.js` CORS configuration:

```javascript
app.use(cors({
  origin: ["http://localhost:5173", "https://your-vercel-app.vercel.app"],
  methods: ["GET", "POST", "PUT", "DELETE"],
}));
```

---

#### 12.4 — Update `FRONTEND_URL` in Render:

In Render environment variables, update:
```
FRONTEND_URL=https://your-vercel-app.vercel.app
```

This ensures QR codes point to the production URL.

---

#### 12.5 — Verify Step 12:

- [ ] Backend Render URL responds: `GET https://gradmint-api.onrender.com/` → JSON
- [ ] Frontend Vercel URL loads the home page
- [ ] Connect MetaMask on production URL → admin panel works
- [ ] Issue a certificate → full pipeline works in production

---

## Quick Reference: All API Endpoints

| Method | URL | Body / Params | Description |
|--------|-----|--------------|-------------|
| `POST` | `/api/issue` | JSON body with student details | Issue a new certificate |
| `GET`  | `/api/verify/pdf?hash=SHA256` | Query param `hash` | Verify by PDF hash |
| `PUT`  | `/api/revoke` | `{ tokenId: number }` | Revoke a certificate (DB only) |
| `GET`  | `/api/search?q=QUERY` | Query param `q` | Search by name or roll number |
| `GET`  | `/api/student/:wallet` | URL param `wallet` | Get all certs for a wallet |

## Quick Reference: All Frontend Routes

| URL | Page | Who Uses It |
|-----|------|-------------|
| `/` | Home | Everyone |
| `/admin` | Admin Panel | Contract owner wallet only |
| `/student` | Student Portal | Students with their wallet |
| `/verify` | Verification | Anyone (public) |

## Quick Reference: Environment Variables

### `server/.env`
| Variable | Description |
|----------|-------------|
| `PORT` | Server port (default 5000) |
| `MONGO_URI` | MongoDB Atlas connection string |
| `PINATA_API_KEY` | Pinata IPFS API key |
| `PINATA_SECRET_KEY` | Pinata IPFS secret key |
| `PINATA_GATEWAY` | `https://gateway.pinata.cloud/ipfs/` |
| `PRIVATE_KEY` | MetaMask wallet private key (admin) |
| `SEPOLIA_RPC_URL` | Alchemy/Infura Sepolia RPC URL |
| `CONTRACT_ADDRESS` | Deployed CertificateNFT address |
| `EMAIL_USER` | Gmail address |
| `EMAIL_PASS` | Gmail 16-char App Password |
| `FRONTEND_URL` | Frontend URL for QR code links |

### `client/.env`
| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | Backend URL |
| `VITE_CONTRACT_ADDRESS` | Deployed contract address |
| `VITE_CHAIN_ID` | `11155111` (Sepolia) |
| `VITE_WALLETCONNECT_PROJECT_ID` | WalletConnect Cloud project ID |
| `VITE_IPFS_GATEWAY` | `https://gateway.pinata.cloud/ipfs/` |

### `blockchain/.env`
| Variable | Description |
|----------|-------------|
| `PRIVATE_KEY` | MetaMask wallet private key |
| `SEPOLIA_RPC_URL` | Alchemy/Infura Sepolia RPC URL |
| `ETHERSCAN_API_KEY` | For contract verification (optional) |

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| `npx hardhat test` fails | Run `npx hardhat compile` first |
| MetaMask "wrong network" | Switch to Sepolia testnet in MetaMask |
| `Admin panel` shows "Access denied" | Wrong wallet connected — use the deployer wallet |
| Backend 500 on `/api/issue` | Check `.env` has PINATA, PRIVATE_KEY, CONTRACT_ADDRESS set |
| Puppeteer fails | Run `npm install puppeteer` — it downloads Chromium automatically |
| Email not received | Check Gmail App Password (not your Gmail password). Enable 2FA first. |
| IPFS not loading | Pinata gateway can be slow — try `https://ipfs.io/ipfs/CID` as alternative |
| `useIsAdmin` always false | Contract address not set in `client/.env` or wrong Sepolia network |
