import { Link } from "react-router-dom";
import { Shield, Globe, Zap, Lock, FileCheck, Users, ArrowRight, ChevronRight } from "lucide-react";

const stats = [
  { value: "ERC-721", label: "NFT Standard" },
  { value: "IPFS",    label: "Decentralized Storage" },
  { value: "100%",    label: "On-chain Proof" },
  { value: "0",       label: "Central Authority" },
];

const crisis = [
  { icon: Shield,    title: "Rampant Fraud",   body: "Fake degrees cost institutions and employers billions annually." },
  { icon: Globe,     title: "Fake Helpers",     body: "Third-party verification services are slow, costly, and centralized." },
  { icon: Zap,       title: "Time-Consuming",   body: "Manual checks take days — blocking hiring and enrollment decisions." },
  { icon: Lock,      title: "Zero Ownership",   body: "Students have no portable proof of their own credentials." },
];

const features = [
  { icon: Shield,    title: "Immutable Storage",    body: "Every certificate is minted as an ERC-721 NFT on Ethereum. Once issued, it cannot be altered or deleted.",                    tags: ["On-chain", "Tamper-proof"] },
  { icon: FileCheck, title: "IPFS-Backed Files",    body: "PDFs and metadata are content-addressed on IPFS via Pinata — no single server to attack or censor.",                         tags: ["Decentralized", "Content-addressed"] },
  { icon: Zap,       title: "Instant Verification", body: "Anyone can verify a certificate in seconds by token ID or PDF hash — no institutional gatekeeping.",                          tags: ["Public", "No login"] },
  { icon: Users,     title: "Student Ownership",    body: "Certificates live in the student's own wallet. They share a link or QR code — no middleman needed.",                          tags: ["Self-sovereign", "Portable"] },
];

const flow = [
  { num: "01", label: "Ingestion",    body: "Admin submits student details and the certificate PDF to the backend API." },
  { num: "02", label: "Distribution", body: "PDF is pinned to IPFS. Metadata JSON is generated and also pinned." },
  { num: "03", label: "Minting",      body: "Smart contract mints an ERC-721 NFT to the student's wallet with the IPFS tokenURI." },
  { num: "04", label: "Validation",   body: "Anyone queries the contract by token ID or PDF hash to get live status." },
];

const trust = [
  { title: "Open-source contract", body: "The Solidity contract is fully auditable. No hidden logic, no admin backdoors." },
  { title: "Student-first design", body: "Credentials belong to the student's wallet — not locked in a university database." },
  { title: "Future-proof",         body: "Built on Ethereum standards. Any wallet, any dApp, any verifier can read it." },
];

// Eyebrow label — Space Grotesk, small caps
function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-widest text-brand-600 dark:text-mint-400">
      {children}
    </p>
  );
}

export function Home() {
  return (
    <div className="overflow-x-hidden">

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section className="relative flex min-h-[90vh] flex-col justify-center overflow-hidden px-4 py-24 sm:px-6">
        <div className="pointer-events-none absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-brand-600/20 blur-[120px] dark:bg-brand-500/15" />
        <div className="pointer-events-none absolute -right-40 bottom-10 h-[400px] w-[400px] rounded-full bg-mint-400/15 blur-[100px] dark:bg-mint-400/10" />

        <div className="relative mx-auto max-w-6xl">
          {/* eyebrow badge — Space Grotesk */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500 dark:bg-mint-400" />
            <span className="font-sans text-xs font-semibold uppercase tracking-widest text-brand-600 dark:text-mint-400">
              Blockchain-Powered Credentials
            </span>
          </div>

          {/* headline — Syne */}
          <h1 className="max-w-4xl font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-slate-900 sm:text-6xl lg:text-7xl dark:text-white">
            Your Academic{" "}
            <span className="bg-gradient-to-r from-brand-500 to-mint-400 bg-clip-text text-transparent">
              Legacy,
            </span>
            <br />
            Secured Forever.
          </h1>

          {/* subheading — Space Grotesk */}
          <p className="mt-6 max-w-xl font-sans text-lg text-slate-600 dark:text-slate-400">
            Issue, store, and verify academic certificates as ERC-721 NFTs on Ethereum —
            backed by IPFS, owned by students, readable by anyone.
          </p>

          {/* buttons — Syne for labels */}
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/verify"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 font-display font-semibold text-white transition hover:bg-brand-700 active:scale-95 dark:bg-brand-500 dark:hover:bg-brand-600"
            >
              Start Verifying <ArrowRight size={16} />
            </Link>
            <a
              href="#protocol"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 font-display font-semibold text-slate-900 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/60 dark:text-white dark:hover:bg-slate-700"
            >
              How it works <ChevronRight size={16} />
            </a>
          </div>

          {/* fine print — Space Grotesk */}
          <p className="mt-6 font-sans text-xs text-slate-400 dark:text-slate-600">
            Sepolia testnet · IPFS via Pinata · ERC-721 standard
          </p>
        </div>
      </section>

      {/* ── STAT STRIP ────────────────────────────────────────────────────── */}
      <section className="border-y border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/60">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px px-4 sm:grid-cols-4 sm:px-6">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center py-8 text-center">
              {/* stat value — Syne, display number */}
              <span className="font-display text-3xl font-extrabold text-brand-600 dark:text-mint-400">
                {s.value}
              </span>
              {/* stat label — Space Grotesk */}
              <span className="mt-1 font-sans text-xs font-medium uppercase tracking-widest text-slate-500 dark:text-slate-500">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ── CRISIS ────────────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <Eyebrow>The Problem</Eyebrow>
        {/* section heading — Syne */}
        <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          The Crisis of Credential Trust
        </h2>
        {/* description — Space Grotesk */}
        <p className="mt-4 max-w-2xl font-sans text-slate-500 dark:text-slate-400">
          The global credentialing system is broken. Fraud is rampant, verification is slow,
          and students have zero ownership of their own records.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {crisis.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-brand-500/40 hover:shadow-lg hover:shadow-brand-500/5 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-mint-400/30"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950/50 dark:text-mint-400">
                <Icon size={20} />
              </div>
              {/* card title — Syne */}
              <h3 className="font-display font-semibold text-slate-900 dark:text-white">{title}</h3>
              {/* card body — Space Grotesk */}
              <p className="mt-2 font-sans text-sm text-slate-500 dark:text-slate-400">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── IMMUTABLE SHIFT ───────────────────────────────────────────────── */}
      <section className="border-y border-slate-200 bg-slate-50 py-24 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <Eyebrow>The Solution</Eyebrow>
              {/* heading — Syne */}
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                The Immutable Shift.
              </h2>
              {/* body — Space Grotesk */}
              <p className="mt-5 font-sans text-slate-500 dark:text-slate-400">
                GRADMINT replaces fragile paper and siloed databases with blockchain-native
                credentials. Each certificate is an{" "}
                <span className="font-semibold text-brand-600 dark:text-mint-400">ERC-721 token</span>{" "}
                — permanently anchored on Ethereum, stored on{" "}
                <span className="font-semibold text-brand-600 dark:text-mint-400">IPFS</span>,
                and owned by the student.
              </p>
              <div className="mt-8 flex gap-8">
                {[{ val: "100%", lbl: "On-chain" }, { val: "Global", lbl: "Accessible" }].map((b) => (
                  <div key={b.lbl}>
                    {/* big number — Syne */}
                    <div className="font-display text-2xl font-extrabold text-brand-600 dark:text-mint-400">{b.val}</div>
                    {/* label — Space Grotesk */}
                    <div className="font-sans text-xs font-medium uppercase tracking-widest text-slate-500">{b.lbl}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* NFT data card */}
            <div className="relative">
              <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-brand-500/20 to-mint-400/10 blur-2xl" />
              <div className="relative rounded-3xl border border-slate-200 bg-white p-8 dark:border-slate-700/60 dark:bg-slate-900">
                {/* card label — Space Grotesk */}
                <div className="mb-4 font-sans text-xs font-semibold uppercase tracking-widest text-slate-400">
                  Certificate NFT
                </div>
                {[
                  { k: "Token ID",  v: "#0042" },
                  { k: "Recipient", v: "0x4f3c…8a1d" },
                  { k: "IPFS CID",  v: "Qm7xK…p9Rz" },
                  { k: "Status",    v: "✓ Valid", accent: true },
                ].map((row) => (
                  <div key={row.k} className="flex items-center justify-between border-b border-slate-100 py-3 last:border-0 dark:border-slate-800">
                    {/* key — Space Grotesk */}
                    <span className="font-sans text-sm text-slate-500 dark:text-slate-400">{row.k}</span>
                    {/* value — Space Grotesk, tabular */}
                    <span className={`font-sans text-sm font-semibold tabular-nums ${row.accent ? "text-mint-500" : "text-slate-900 dark:text-white"}`}>
                      {row.v}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROTOCOL FEATURES ─────────────────────────────────────────────── */}
      <section id="protocol" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6">
        <Eyebrow>Protocol Features</Eyebrow>
        <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Built different.
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {features.map(({ icon: Icon, title, body, tags }) => (
            <div
              key={title}
              className="group rounded-2xl border border-slate-200 bg-white p-7 transition hover:border-brand-500/40 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-mint-400/30"
            >
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950/50 dark:text-mint-400">
                <Icon size={22} />
              </div>
              {/* title — Syne */}
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
              {/* body — Space Grotesk */}
              <p className="mt-2 font-sans text-sm text-slate-500 dark:text-slate-400">{body}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {tags.map((t) => (
                  <span key={t} className="rounded-full border border-brand-500/20 bg-brand-50 px-2.5 py-0.5 font-sans text-xs font-medium text-brand-700 dark:border-mint-400/20 dark:bg-mint-400/10 dark:text-mint-400">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PROTOCOL FLOW ─────────────────────────────────────────────────── */}
      <section className="border-y border-slate-200 bg-slate-50 py-24 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Eyebrow>Protocol Flow</Eyebrow>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            From upload to on-chain.
          </h2>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {flow.map((step, i) => (
              <div key={step.num} className="relative">
                {i < flow.length - 1 && (
                  <div className="absolute left-full top-5 hidden h-px w-6 bg-brand-500/30 lg:block" />
                )}
                {/* step number — Syne */}
                <div className="mb-3 font-display text-sm font-extrabold text-brand-600 dark:text-mint-400">
                  {step.num}
                </div>
                <div className="mb-1 h-px w-8 bg-brand-500 dark:bg-mint-400" />
                {/* step label — Syne */}
                <h3 className="mt-3 font-display font-bold text-slate-900 dark:text-white">{step.label}</h3>
                {/* step body — Space Grotesk */}
                <p className="mt-2 font-sans text-sm text-slate-500 dark:text-slate-400">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY TRUST ─────────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <div className="grid items-start gap-16 lg:grid-cols-2">
          <div>
            <Eyebrow>Why Trust GRADMINT?</Eyebrow>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Trustless by design.
            </h2>
            <div className="mt-8 space-y-6">
              {trust.map((t) => (
                <div key={t.title} className="flex gap-4">
                  <div className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand-500 dark:bg-mint-400" />
                  <div>
                    {/* trust title — Syne */}
                    <div className="font-display font-semibold text-slate-900 dark:text-white">{t.title}</div>
                    {/* trust body — Space Grotesk */}
                    <div className="mt-1 font-sans text-sm text-slate-500 dark:text-slate-400">{t.body}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* quote card */}
          <div className="rounded-2xl border border-brand-500/20 bg-brand-50/50 p-8 dark:border-mint-400/20 dark:bg-mint-400/5">
            {/* quote — Space Grotesk italic */}
            <p className="font-sans text-lg font-medium italic text-slate-700 dark:text-slate-300">
              "The future of education is not just what you earn. It's how you prove it.
              GRADMINT is the bridge to a credentialless, digital economy."
            </p>
            <div className="mt-6 flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-brand-500/20 dark:bg-mint-400/20" />
              <div>
                {/* name — Syne */}
                <div className="font-display text-sm font-semibold text-slate-900 dark:text-white">GRADMINT Team</div>
                {/* role — Space Grotesk */}
                <div className="font-sans text-xs text-slate-500">Blockchain Credentials Protocol</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-t border-slate-200 py-28 dark:border-slate-800">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-600/10 via-transparent to-mint-400/10 dark:from-brand-500/20 dark:to-mint-400/15" />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          {/* CTA heading — Syne */}
          <h2 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            Ready to Anchor
            <br />
            Your Future?
          </h2>
          {/* CTA sub — Space Grotesk */}
          <p className="mx-auto mt-5 max-w-lg font-sans text-slate-500 dark:text-slate-400">
            Connect your wallet and start issuing tamper-proof academic credentials on Ethereum today.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/admin"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-8 py-3.5 font-display font-semibold text-white transition hover:bg-brand-700 active:scale-95 dark:bg-brand-500 dark:hover:bg-brand-600"
            >
              Connect Wallet to Begin <ArrowRight size={16} />
            </Link>
            <Link
              to="/verify"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-8 py-3.5 font-display font-semibold text-slate-900 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/60 dark:text-white dark:hover:bg-slate-700"
            >
              Verify a Certificate
            </Link>
          </div>
          {/* fine print — Space Grotesk */}
          <p className="mt-6 font-sans text-xs text-slate-400 dark:text-slate-600">
            Sepolia testnet · No gas fees for verification
          </p>
        </div>
      </section>

    </div>
  );
}
