import { expect } from "chai";
import hre from "hardhat";

const { ethers, networkHelpers } = await hre.network.create();

describe("CertificateNFT", function () {
  // Fixture: deploy the contract and return useful references
  async function deployCertificateFixture() {
    const [owner, student, other] = await ethers.getSigners();

    const certificate = await ethers.deployContract("CertificateNFT");

    // Expiry 1 year from now
    const currentBlock = await ethers.provider.getBlock("latest");
    const futureExpiry = currentBlock.timestamp + 365 * 24 * 60 * 60;
    // Already expired
    const pastExpiry = currentBlock.timestamp - 1;

    const metadataURI = "ipfs://QmTestHash123";

    return {
      certificate,
      owner,
      student,
      other,
      futureExpiry,
      pastExpiry,
      metadataURI,
    };
  }

  // ─── Test 1: Deployment ───────────────────────────────────────────
  it("Should set the correct name, symbol, and owner on deployment", async function () {
    const { certificate, owner } = await networkHelpers.loadFixture(
      deployCertificateFixture
    );

    expect(await certificate.name()).to.equal("CertificateNFT");
    expect(await certificate.symbol()).to.equal("CERT");
    expect(await certificate.owner()).to.equal(owner.address);
  });

  // ─── Test 2: Issue a certificate ──────────────────────────────────
  it("Should issue a certificate and emit CertificateIssued event", async function () {
    const { certificate, student, futureExpiry, metadataURI } =
      await networkHelpers.loadFixture(deployCertificateFixture);

    const tx = certificate.issueCertificate(
      student.address,
      "Alice",
      "CS-101",
      "Blockchain",
      futureExpiry,
      metadataURI
    );

    await expect(tx)
      .to.emit(certificate, "CertificateIssued")
      .withArgs(1n, student.address, metadataURI);

    // Verify NFT ownership and tokenURI
    expect(await certificate.ownerOf(1)).to.equal(student.address);
    expect(await certificate.tokenURI(1)).to.equal(metadataURI);
  });

  // ─── Test 3: Only owner can issue ─────────────────────────────────
  it("Should revert when non-owner tries to issue a certificate", async function () {
    const { certificate, student, other, futureExpiry, metadataURI } =
      await networkHelpers.loadFixture(deployCertificateFixture);

    await expect(
      certificate
        .connect(other)
        .issueCertificate(
          student.address,
          "Bob",
          "CS-102",
          "DeFi",
          futureExpiry,
          metadataURI
        )
    ).to.be.revert(ethers);
  });

  // ─── Test 4: Verify a valid certificate ───────────────────────────
  it('Should return "VALID" for a valid certificate', async function () {
    const { certificate, student, futureExpiry, metadataURI } =
      await networkHelpers.loadFixture(deployCertificateFixture);

    await certificate.issueCertificate(
      student.address,
      "Alice",
      "CS-101",
      "Blockchain",
      futureExpiry,
      metadataURI
    );

    expect(await certificate.verifyCertificate(1)).to.equal("VALID");
  });

  // ─── Test 5: Revoke and verify ────────────────────────────────────
  it('Should revoke a certificate and return "REVOKED" on verify', async function () {
    const { certificate, student, futureExpiry, metadataURI } =
      await networkHelpers.loadFixture(deployCertificateFixture);

    await certificate.issueCertificate(
      student.address,
      "Alice",
      "CS-101",
      "Blockchain",
      futureExpiry,
      metadataURI
    );

    await expect(certificate.revokeCertificate(1))
      .to.emit(certificate, "CertificateRevoked")
      .withArgs(1n);

    expect(await certificate.verifyCertificate(1)).to.equal("REVOKED");
  });

  // ─── Test 6: Cannot revoke twice ──────────────────────────────────
  it("Should revert when revoking an already-revoked certificate", async function () {
    const { certificate, student, futureExpiry, metadataURI } =
      await networkHelpers.loadFixture(deployCertificateFixture);

    await certificate.issueCertificate(
      student.address,
      "Alice",
      "CS-101",
      "Blockchain",
      futureExpiry,
      metadataURI
    );

    await certificate.revokeCertificate(1);

    await expect(certificate.revokeCertificate(1)).to.be.revertedWith(
      "Certificate is already revoked"
    );
  });

  // ─── Test 7: Verify returns INVALID for non-existent token ────────
  it('Should return "INVALID" for a non-existent token', async function () {
    const { certificate } = await networkHelpers.loadFixture(
      deployCertificateFixture
    );

    expect(await certificate.verifyCertificate(999)).to.equal("INVALID");
  });
});
