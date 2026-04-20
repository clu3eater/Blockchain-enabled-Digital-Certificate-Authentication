# GRADMINT — Frontend (Vite + React + Wagmi + RainbowKit + Tailwind)

Brand: **GRADMINT** — Royal Purple `#6045F4`, Neon Mint `#53E6D4`, Soft Gray `#EBEBED`, Carbon `#0F1417`. Typography: **Titillium Web** (display/headings), **Open Sans Condensed** (UI/body).

## Setup

1. Copy `.env.example` to `.env` and fill in:
   - `VITE_WALLETCONNECT_PROJECT_ID` — from [WalletConnect Cloud](https://cloud.walletconnect.com/)
   - `VITE_CONTRACT_ADDRESS` — deployed `CertificateNFT` on Sepolia
   - `VITE_API_URL` — Express backend (e.g. `http://localhost:5000`)

2. Install and run:

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Routes

| Path       | Description        |
| ---------- | ------------------ |
| `/`        | Landing page       |
| `/verify`  | Public verification |
| `/student` | Student portal     |
| `/admin`   | Admin panel        |

Backend routes expected: `POST /api/issue`, `GET /api/search`, `PUT /api/revoke`, `GET /api/student/:wallet`, `GET /api/verify/pdf?hash=...`.

## Contract ABI

Update `src/constants/contract.ts` if your Solidity function names or args differ from the template.
