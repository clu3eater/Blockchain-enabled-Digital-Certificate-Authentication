# 🏗️ Development Plan — GradMint
### Decentralized Certificate NFT System
**College:** MGM's College of Engineering, Nanded  
**Developer:** You + AI (collaborative, step-by-step)

---

## 📊 Current Project Status

Here's exactly where we stand right now:

| Layer | Status | What Exists |
|-------|--------|-------------|
| **Frontend (`client/`)** | 🟡 Scaffolded | Vite + React 18, Tailwind, Wagmi/RainbowKit configured. 4 pages exist but have **placeholder UI** (not production-ready). Design system (Dark & Gold) applied. |
| **Smart Contract** | 🔴 Nothing | No `blockchain/` folder exists yet. |
| **Backend (`server/`)** | 🔴 Skeleton only | Express with a single `/api/health` endpoint. No routes, no services, no database. |
| **Deployment** | 🔴 Not started | No Vercel/Render config. |

---

## 🔑 Things You Need Before We Start (Checklist)

> [!IMPORTANT]
> **Get these accounts ready BEFORE we start coding.** All are free tier. I'll tell you exactly when each one is needed.

| # | What | Where to Get It | When We Need It | Status |
|---|------|-----------------|-----------------|--------|
| 1 | **MetaMask Wallet** | [metamask.io](https://metamask.io) | Phase 1 (Step 1) | ⬜ |
| 2 | **Sepolia Test ETH** | [sepoliafaucet.com](https://sepoliafaucet.com) | Phase 2 (Step 1) | ⬜ |
| 3 | **Alchemy Account** (free RPC URL) | [alchemy.com](https://www.alchemy.com) | Phase 2 (Step 2) | ⬜ |
| 4 | **Etherscan API Key** | [etherscan.io/apis](https://etherscan.io/apis) | Phase 2 (Step 5) | ⬜ |
| 5 | **Pinata Account** (IPFS) | [pinata.cloud](https://www.pinata.cloud) | Phase 3 (Step 3) | ⬜ |
| 6 | **WalletConnect Project ID** | [cloud.walletconnect.com](https://cloud.walletconnect.com) | Phase 4 (Step 1) | ⬜ |
| 7 | **MongoDB Atlas** (free DB) | [mongodb.com/atlas](https://www.mongodb.com/cloud/atlas) | Phase 3 (Step 1) | ⬜ |
| 8 | **Gmail App Password** | Google Account → Security → App Passwords | Phase 3 (Step 6) | ⬜ |

---

## 🗺️ Build Order (Why This Order?)

```mermaid
graph LR
    A["Phase 1<br/>Frontend UI"] --> B["Phase 2<br/>Smart Contract"]
    B --> C["Phase 3<br/>Backend API"]
    C --> D["Phase 4<br/>Integration"]
    D --> E["Phase 5<br/>Testing"]
    E --> F["Phase 6<br/>Deploy"]
    
    style A fill:#f59e0b,color:#000
    style B fill:#8b5cf6,color:#fff
    style C fill:#10b981,color:#fff
    style D fill:#3b82f6,color:#fff
    style E fill:#ef4444,color:#fff
    style F fill:#06b6d4,color:#fff
```

**Why Frontend first?**
- You can SEE what you're building (motivation!)
- The UI acts as a visual spec — we design every screen before writing any backend logic
- Smart contract function signatures come FROM what the UI needs
- Backend routes come FROM what the frontend calls

---

## Phase 1 — Frontend UI Design 🎨
**Goal:** Build every page to look production-ready. No backend calls yet — all data is hardcoded/mock.  
**Duration:** ~3-4 sessions  
**Prerequisites:** None (already have React + Tailwind running)

### Step 1.1 — Landing Page (Home)
> **What:** The first page users see. Must look stunning and explain what CertChain does.  
> **Why:** First impressions matter. This is your project demo page.

- [ ] Design the Hero section (headline, subtitle, CTA buttons)
- [ ] Add the MGM college logo prominently
- [ ] "How It Works" section (3 steps with icons)
- [ ] Feature cards (Blockchain, NFT, IPFS, Instant Verify, etc.)
- [ ] Tech stack showcase section
- [ ] Footer with links
- [ ] Responsive (looks good on mobile too)

**Review checkpoint:** Open `localhost:5174` → Does the landing page look WOW? If yes → next step.

---

### Step 1.2 — Verify Page (Public)
> **What:** The page anyone (employers, universities) uses to check if a certificate is real.  
> **Why:** This is the CORE feature of the entire project. Most important page.

- [ ] Tab layout: "Verify by Token ID" | "Verify by PDF Upload"
- [ ] **Token ID tab:** Simple input field + "Verify" button
- [ ] **PDF Upload tab:** Drag-and-drop file area + "Verify" button
- [ ] Result card: Shows certificate details + status badge (VALID ✅ / REVOKED ❌ / EXPIRED ⏰ / INVALID ⚠️)
- [ ] Mock data for now (hardcoded result)
- [ ] Beautiful animations on verify success/failure

**Review checkpoint:** Does the verify page feel fast and trustworthy? Would an HR person trust this?

---

### Step 1.3 — Admin Panel (Protected)
> **What:** Where the college admin issues new certificates and manages existing ones.  
> **Why:** This is the "control center" — only the admin wallet can access this.

- [ ] Wallet-gated access: Show "Connect Admin Wallet" if not connected
- [ ] **Issue Certificate Form:**
  - Student Name, Roll Number, Course, Email, Student Wallet Address, Expiry Date
  - Live preview of the certificate as you type
  - "Issue Certificate" button (disabled until all fields filled)
- [ ] **Dashboard Statistics:** Total issued, Total revoked, Recent activity
- [ ] **Certificate List:** Searchable table of all issued certificates
- [ ] **Revoke functionality:** Red "Revoke" button on each certificate row
- [ ] Certificate Preview/Template component (the actual certificate design)

**Review checkpoint:** Can the admin fill the form easily? Does the certificate preview look professional?

---

### Step 1.4 — Student Portal (Wallet-Connected)
> **What:** Where students view their NFT certificates after connecting MetaMask.  
> **Why:** Students need to see, download, and share their certificates.

- [ ] "Connect Wallet" prompt if not connected
- [ ] Grid/list of NFT certificate cards owned by connected wallet
- [ ] Each card shows: Student name, Course, Issue date, Token ID, Status badge
- [ ] "Download PDF" button on each card
- [ ] "View on Blockchain" link (opens Etherscan)
- [ ] Empty state: "No certificates found" with helpful message
- [ ] Mock 2-3 sample certificate cards for now

**Review checkpoint:** Would a student feel proud sharing this page? Does it look modern?

---

### Step 1.5 — Final UI Polish
> **What:** Cross-page consistency, animations, responsive design, dark mode refinement.

- [ ] Test all 4 pages on mobile viewport (375px width)
- [ ] Test all 4 pages on tablet (768px)
- [ ] Ensure consistent spacing, fonts, and colors across all pages
- [ ] Add page transition animations
- [ ] Loading skeleton states for every data-loading area
- [ ] 404 page for unknown routes

**Review checkpoint:** Navigate through all 4 pages rapidly — does it feel like ONE cohesive product?

---

## Phase 2 — Smart Contract (Blockchain) ⛓️
**Goal:** Write, test, and deploy `CertificateNFT.sol` to Ethereum Sepolia testnet.  
**Duration:** ~2 sessions  
**Prerequisites:** MetaMask wallet, Sepolia test ETH, Alchemy account

### Step 2.1 — Setup Hardhat Project
> **What:** Initialize the `blockchain/` directory with Hardhat, OpenZeppelin, and configuration.

- [ ] Create `blockchain/` folder in project root
- [ ] `npx hardhat init` (JavaScript project)
- [ ] Install OpenZeppelin contracts (`@openzeppelin/contracts`)
- [ ] Configure `hardhat.config.js` with Sepolia network
- [ ] Create `blockchain/.env` with private key and RPC URL

---

### Step 2.2 — Write CertificateNFT.sol
> **What:** The Solidity smart contract — the brain of the entire system.

- [ ] ERC-721 contract inheriting OpenZeppelin's `ERC721URIStorage` + `Ownable`
- [ ] `issueCertificate()` — Admin mints NFT to student wallet
- [ ] `revokeCertificate()` — Admin marks certificate as revoked (irreversible)
- [ ] `verifyCertificate()` — Public function returns status (VALID/REVOKED/EXPIRED/INVALID)
- [ ] `Certificate` struct stored on-chain (issueDate, expiryDate, isRevoked)
- [ ] Events: `CertificateIssued`, `CertificateRevoked`

---

### Step 2.3 — Write Unit Tests
> **What:** Automated tests to make sure every function works correctly.

- [ ] Test: Admin can issue a certificate
- [ ] Test: Non-admin CANNOT issue a certificate
- [ ] Test: Admin can revoke a certificate
- [ ] Test: Revoked certificate returns REVOKED status
- [ ] Test: Expired certificate returns EXPIRED status
- [ ] Test: Non-existent token returns INVALID
- [ ] Run: `npx hardhat test` — all tests pass ✅

---

### Step 2.4 — Deploy to Sepolia
> **What:** Put the contract live on the real Sepolia blockchain.

- [ ] Write `scripts/deploy.js`
- [ ] Run: `npx hardhat run scripts/deploy.js --network sepolia`
- [ ] Save the deployed **contract address** → paste into `client/.env`
- [ ] Copy the **ABI** from `artifacts/` → paste into `client/src/constants/contractABI.json`

---

### Step 2.5 — Verify on Etherscan
> **What:** Make the contract source code publicly readable on Etherscan.

- [ ] Run: `npx hardhat verify --network sepolia <CONTRACT_ADDRESS>`
- [ ] Check on `sepolia.etherscan.io` — contract should show green checkmark ✅

**Review checkpoint:** Can you see your contract on Etherscan? Can you call `verifyCertificate` with a random token ID and get "INVALID"?

---

## Phase 3 — Backend API 🖥️
**Goal:** Build all REST API routes, database, and services (IPFS, email, blockchain interaction).  
**Duration:** ~3-4 sessions  
**Prerequisites:** MongoDB Atlas, Pinata account, Gmail App Password, deployed contract address

### Step 3.1 — Database Setup
> **What:** Connect Express to MongoDB Atlas and create the Certificate model.

- [ ] Install `mongoose`
- [ ] Create `server/src/config/db.js` — MongoDB connection
- [ ] Create `server/src/models/Certificate.model.js` — Mongoose schema
- [ ] Test: Server starts and connects to MongoDB ✅

---

### Step 3.2 — Server Restructure
> **What:** Organize the `server/` folder into routes → controllers → services pattern.

- [ ] Create folder structure: `src/routes/`, `src/controllers/`, `src/services/`, `src/middleware/`, `src/config/`
- [ ] Update `server.js` entry point with proper middleware stack
- [ ] Add CORS, JSON parsing, error handling middleware

---

### Step 3.3 — IPFS Service (Pinata)
> **What:** Upload PDF files and JSON metadata to IPFS via Pinata.

- [ ] Install `@pinata/sdk`
- [ ] Create `server/src/config/pinata.js` — SDK initialization
- [ ] Create `server/src/services/ipfs.service.js`:
  - `uploadPDF(pdfBuffer)` → returns CID
  - `uploadMetadata(jsonObject)` → returns CID
- [ ] Test: Upload a test file to Pinata, get back a CID ✅

---

### Step 3.4 — NFT Service (Blockchain Interaction)
> **What:** Call the smart contract from the backend to mint and revoke NFTs.

- [ ] Install `ethers@5.7.2` (PINNED version!)
- [ ] Create `server/src/config/contract.js` — Ethers provider + wallet + contract instance
- [ ] Create `server/src/services/nft.service.js`:
  - `mintCertificate(wallet, name, roll, course, expiry, tokenURI)` → returns tokenId + txHash
  - `revokeCertificate(tokenId)` → returns txHash
  - `verifyCertificate(tokenId)` → returns status + details
- [ ] Test: Mint a test certificate from Postman ✅

---

### Step 3.5 — Hash & QR Services
> **What:** Generate SHA256 hashes of PDFs and QR codes for verification links.

- [ ] Create `server/src/services/hash.service.js` — crypto.createHash('sha256')
- [ ] Create `server/src/services/qr.service.js` — Generate QR code image from verification URL
- [ ] Test: Hash a sample PDF buffer, generate a QR code ✅

---

### Step 3.6 — Email Service
> **What:** Send the certificate PDF + Token ID to the student's email after minting.

- [ ] Install `nodemailer`
- [ ] Create `server/src/services/email.service.js`:
  - `sendCertificateEmail(to, studentName, tokenId, pdfBuffer)`
  - Uses Gmail SMTP with App Password
  - Attaches PDF as file
  - Beautiful HTML email template
- [ ] Test: Send a test email to yourself ✅

---

### Step 3.7 — API Routes (All 5)
> **What:** Wire up all the REST endpoints that the frontend will call.

- [ ] **POST `/api/issue`** — The big pipeline:
  1. Receive form data (name, roll, course, email, wallet, expiry)
  2. Accept PDF from frontend (generated via html2canvas in browser)
  3. Hash the PDF → Upload PDF to IPFS → Upload metadata JSON to IPFS
  4. Mint NFT on blockchain with IPFS metadata URI
  5. Save everything to MongoDB
  6. Send email with PDF + Token ID
  7. Return { tokenId, txHash, ipfsCID }

- [ ] **GET `/api/verify/:tokenId`** — Read blockchain status + MongoDB details
- [ ] **POST `/api/verify/pdf`** — Accept PDF upload, hash it, find matching tokenId, verify
- [ ] **PUT `/api/revoke`** — Call contract.revokeCertificate(), update MongoDB
- [ ] **GET `/api/search?q=<query>`** — Search MongoDB by name or roll number
- [ ] **GET `/api/student/:wallet`** — Get all certificates owned by a wallet

- [ ] Test ALL routes in Postman ✅

---

### Step 3.8 — Auth Middleware
> **What:** Protect admin-only routes (issue, revoke) so only the admin wallet can call them.

- [ ] Create `server/src/middleware/auth.middleware.js`
- [ ] Admin sends a signed message from MetaMask → backend verifies the signature matches the contract owner
- [ ] Apply middleware to `/api/issue` and `/api/revoke`

**Review checkpoint:** Can you issue a certificate via Postman? Does the email arrive? Can you verify it?

---

## Phase 4 — Integration (Frontend ↔ Backend ↔ Blockchain) 🔗
**Goal:** Connect the real frontend to the real backend and blockchain. Remove all mock data.  
**Duration:** ~2-3 sessions  
**Prerequisites:** All 3 layers working independently

### Step 4.1 — Connect Frontend to Blockchain
> **What:** Replace mock wallet data with real Wagmi hooks.

- [ ] Update `client/.env` with real contract address and WalletConnect Project ID
- [ ] Replace dummy ABI with real ABI from Hardhat deployment
- [ ] `useIsAdmin` hook calls the real contract to check `owner()`
- [ ] `useVerify` hook calls `verifyCertificate()` on the real contract
- [ ] Test: Connect MetaMask → admin badge appears for owner wallet ✅

---

### Step 4.2 — Connect Verify Page to Backend
> **What:** The Verify page makes real API calls instead of showing mock data.

- [ ] Verify by Token ID → calls `GET /api/verify/:tokenId`
- [ ] Verify by PDF → uploads file to `POST /api/verify/pdf`
- [ ] Display real result with proper status badge
- [ ] Handle errors gracefully (network error, invalid token, etc.)

---

### Step 4.3 — Connect Admin Panel to Backend
> **What:** The Issue form actually mints real NFTs.

- [ ] Issue form → generates PDF in browser (html2canvas) → sends to `POST /api/issue`
- [ ] Show loading spinner during the ~30 second mint process
- [ ] Show success modal with Token ID and transaction hash
- [ ] Certificate list fetches from `GET /api/search`
- [ ] Revoke button calls `PUT /api/revoke`
- [ ] Admin auth: Sign message with MetaMask before admin actions

---

### Step 4.4 — Connect Student Portal to Backend
> **What:** Student sees their REAL NFTs after connecting wallet.

- [ ] Fetch certificates from `GET /api/student/:wallet`
- [ ] Display real NFT cards with data from MongoDB + blockchain
- [ ] Download PDF button fetches from IPFS gateway
- [ ] "View on Etherscan" links to real transaction

**Review checkpoint:** Full end-to-end flow: Admin issues → Student receives → Anyone verifies. ALL working with real blockchain?

---

## Phase 5 — Testing & Polish 🧪
**Goal:** Make sure nothing breaks. Handle edge cases. Make it demo-ready.  
**Duration:** ~1-2 sessions

### Step 5.1 — End-to-End Testing
- [ ] Issue 3 real certificates with different student data
- [ ] Verify each certificate by Token ID ✅
- [ ] Verify one by uploading the PDF ✅
- [ ] Revoke one certificate → verify again → shows REVOKED ✅
- [ ] Check student portal shows correct certificates per wallet ✅
- [ ] Check email delivery for all 3 certificates ✅

### Step 5.2 — Error Handling
- [ ] What happens when MetaMask is not installed? → Show helpful message
- [ ] What happens when user is on wrong network? → Show switch network prompt
- [ ] What happens when API is down? → Show error toast
- [ ] What happens with invalid Token ID? → Show "Not Found" gracefully
- [ ] What happens with corrupted PDF upload? → Show "Invalid File" error

### Step 5.3 — Performance & UX
- [ ] Add loading skeletons to every data-fetching component
- [ ] Add toast notifications for success/error actions
- [ ] Ensure all buttons have disabled states during loading
- [ ] Mobile responsiveness final check

---

## Phase 6 — Deployment 🚀
**Goal:** Put the app live on the internet. Anyone can access it.  
**Duration:** ~1 session  
**Cost:** ₹0 (all free tiers)

### Step 6.1 — Deploy Frontend to Vercel
- [ ] Push code to GitHub
- [ ] Connect repo to Vercel
- [ ] Set environment variables in Vercel dashboard
- [ ] Deploy → get URL like `certchain-mgm.vercel.app`

### Step 6.2 — Deploy Backend to Render
- [ ] Create Web Service on Render
- [ ] Connect to GitHub repo (server subdirectory)
- [ ] Set environment variables in Render dashboard
- [ ] Deploy → get URL like `certchain-api.onrender.com`
- [ ] Update frontend's `VITE_API_URL` to point to Render URL

### Step 6.3 — Final Verification on Production
- [ ] Issue a certificate on the LIVE site
- [ ] Verify it on the LIVE site
- [ ] Check email delivery from LIVE site
- [ ] Share the URL with friends to test

---

## 📋 Quick Reference — File Flow

Here's how a single **"Issue Certificate"** action flows through all layers:

```
Admin clicks "Issue" on Frontend
        │
        ▼
┌─────────────────────────────────┐
│  FRONTEND (React)               │
│  1. html2canvas → generates PDF │
│  2. POST /api/issue (with PDF)  │
└──────────────┬──────────────────┘
               │
               ▼
┌─────────────────────────────────┐
│  BACKEND (Express)              │
│  3. SHA256 hash the PDF         │
│  4. Upload PDF to Pinata (IPFS) │
│  5. Create metadata JSON        │
│  6. Upload metadata to IPFS     │
│  7. Call contract.issueCert()   │
│  8. Save to MongoDB             │
│  9. Send email to student       │
│  10. Return {tokenId, txHash}   │
└──────────────┬──────────────────┘
               │
               ▼
┌─────────────────────────────────┐
│  BLOCKCHAIN (Sepolia)           │
│  11. NFT minted to student      │
│  12. tokenURI → ipfs://CID      │
│  13. Certificate data on-chain  │
└─────────────────────────────────┘
```

---

## 🎯 Where We Start Next

**Our immediate next step is Phase 1, Step 1.1 — Redesigning the Landing Page.**

The current landing page has placeholder content and old purple/indigo colors scattered in the hardcoded styles. We'll rebuild it together — I'll make changes, you'll review in the browser, and we'll iterate until it looks amazing.

**Ready? Just say "Let's start with the landing page" and we'll begin! 🚀**
