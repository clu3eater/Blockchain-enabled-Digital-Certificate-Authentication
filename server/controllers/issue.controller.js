const Certificate = require("../models/Certificate.model");
const { hashPdfBuffer } = require("../services/hash.service");
const { uploadPdfToIPFS, uploadBufferToIPFS, uploadMetadataToIPFS } = require("../services/ipfs.service");
const { generateQRCode } = require("../services/qr.service");
const { mintCertificateNFT } = require("../services/nft.service");
const puppeteer = require("puppeteer-core");
const chromiumPkg = require("@sparticuz/chromium");
// Package uses default export
const chromium = chromiumPkg.default || chromiumPkg;

// Get the correct Chrome executable for the current environment
async function getChromiumExecutable() {
  // On cloud servers (Render/Lambda) use the sparticuz binary
  if (process.env.NODE_ENV === "production" || process.env.RENDER) {
    // Handle both old API (function) and new API (string property)
    const ep = chromium.executablePath;
    return typeof ep === "function" ? await ep() : ep;
  }
  // Locally, use the Chrome that ships with puppeteer
  const localPuppeteer = require("puppeteer");
  return localPuppeteer.executablePath();
}

/**
 * Builds the certificate HTML template.
 * @param {Object} data - Certificate data fields
 * @param {string|null} qrDataURL - Base64 QR code data URL (null for no QR)
 * @returns {string} Full HTML string
 */
function buildCertificateHTML({ studentName, rollNumber, course, college, issueDateIso, expiryDateIso, certID }, qrDataURL) {
  const qrSection = qrDataURL
    ? `
      <div class="qr-section">
        <img src="${qrDataURL}" alt="QR Code" class="qr-img" />
        <p class="qr-label">Scan to verify</p>
        ${certID ? `<p class="cert-id">${certID}</p>` : ""}
      </div>
    `
    : "";

  return `
    <html>
      <head>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body {
            font-family: 'Georgia', serif;
            text-align: center;
            margin: 0;
            padding: 40px;
            background-color: #f8f9fa;
          }
          .certificate {
            position: relative;
            border: 10px solid #4F46E5;
            padding: 40px 50px;
            background-color: white;
            border-radius: 10px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            min-height: 500px;
          }
          h1 { font-size: 44px; color: #4F46E5; margin-bottom: 8px; }
          h2 { font-size: 26px; color: #333; margin-top: 0; margin-bottom: 20px; }
          p { font-size: 18px; color: #555; line-height: 1.6; }
          .student-name { font-size: 34px; font-weight: bold; color: #111; margin: 8px 0; }
          .course-name { font-size: 26px; font-weight: bold; color: #4F46E5; margin: 8px 0; }
          .highlight { font-weight: bold; color: #222; text-decoration: underline; }
          .seal { font-size: 36px; color: #F59E0B; margin-top: 20px; }
          .footer {
            margin-top: 40px;
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            padding: 0 30px;
            font-size: 16px;
            color: #666;
          }
          .footer-item { text-align: left; }
          .qr-section {
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .qr-img {
            width: 120px;
            height: 120px;
            border: 2px solid #e2e8f0;
            border-radius: 8px;
          }
          .qr-label {
            font-size: 11px;
            color: #888;
            margin-top: 4px;
          }
          .cert-id {
            font-size: 10px;
            color: #aaa;
            font-family: monospace;
            margin-top: 2px;
          }
        </style>
      </head>
      <body>
        <div class="certificate">
          <h1>Certificate of Completion</h1>
          <h2>${college}</h2>
          <p>This is to certify that</p>
          <p class="student-name">${studentName}</p>
          <p>Roll Number: <span class="highlight">${rollNumber}</span></p>
          <p>has successfully completed the requirements for the</p>
          <p class="course-name">${course}</p>

          <div class="seal">★ GRADMINT VERIFIED ★</div>

          <div class="footer">
            <div class="footer-item">
              Issue Date:<br><strong>${issueDateIso}</strong>
            </div>
            ${qrSection}
            <div class="footer-item" style="text-align: right;">
              Expiry Date:<br><strong>${expiryDateIso}</strong>
            </div>
          </div>
        </div>
      </body>
    </html>
  `;
}

/**
 * Renders HTML to both a PDF buffer and a PNG screenshot using Puppeteer.
 * @param {string} html
 * @returns {Promise<{ pdfBuffer: Buffer, pngBuffer: Buffer }>}
 */
async function renderCertificate(html) {
  const executablePath = await getChromiumExecutable();

  const browser = await puppeteer.launch({
    executablePath,
    headless: true,
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      "--disable-gpu",
      "--single-process",
      "--no-zygote",
    ],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1122, height: 794 }); // A4 landscape ratio

  // Use setContent instead of goto with data URI to avoid URL length limits
  await page.setContent(html, { waitUntil: "networkidle0" });

  // Generate PDF
  const pdfBuffer = await page.pdf({ format: "A4", landscape: true, printBackground: true });

  // Generate PNG screenshot (for NFT image in MetaMask)
  const element = await page.$(".certificate");
  const pngBuffer = await element.screenshot({ type: "png" });

  await browser.close();
  return { pdfBuffer, pngBuffer };
}

exports.issueCertificate = async (req, res) => {
  try {
    const { studentName, rollNumber, course, college, email, studentWallet, expiryDate } = req.body;

    // 1. Validate required fields
    if (!studentName || !rollNumber || !course || !college || !studentWallet || !expiryDate) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // 2. Validate expiry date is in the future
    const expiryDateObj = new Date(expiryDate);
    if (isNaN(expiryDateObj.getTime())) {
      return res.status(400).json({ message: "Invalid expiry date format" });
    }
    if (expiryDateObj <= new Date()) {
      return res.status(400).json({ message: "Expiry date must be in the future" });
    }

    // 3. Convert expiryDate string to Unix timestamp (in seconds)
    const expiryTimestamp = Math.floor(expiryDateObj.getTime() / 1000);
    const issueDateIso = new Date().toISOString().split("T")[0];
    const expiryDateIso = new Date(expiryDate).toISOString().split("T")[0];

    const templateData = { studentName, rollNumber, course, college, issueDateIso, expiryDateIso };

    // ──────────────────────────────────────────────────
    // PHASE 1: Mint NFT first (with preliminary metadata, no PDF)
    // ──────────────────────────────────────────────────

    // 3. Build preliminary metadata (no image yet — will be finalized after minting)
    const preliminaryMetadata = {
      name: `Certificate - ${studentName}`,
      description: `Academic Certificate for ${studentName} from ${college}`,
      attributes: [
        { trait_type: "Student Name", value: studentName },
        { trait_type: "Roll Number", value: rollNumber },
        { trait_type: "Course", value: course },
        { trait_type: "College", value: college },
        { trait_type: "Issue Date", value: new Date().toISOString() },
        { trait_type: "Expiry Date", value: new Date(expiryDate).toISOString() },
      ],
    };

    // 4. Upload preliminary metadata to IPFS
    const prelimMetadataCID = await uploadMetadataToIPFS(preliminaryMetadata, `meta_prelim_${rollNumber}.json`);
    const metadataURI = `ipfs://${prelimMetadataCID}`;

    // 5. Mint NFT on-chain → get tokenId
    const { tokenId, txHash } = await mintCertificateNFT({
      studentWallet,
      name: studentName,
      roll: rollNumber,
      course,
      expiryTimestamp,
      metadataURI,
    });

    // ──────────────────────────────────────────────────
    // PHASE 2: Generate final PDF with QR code embedded
    // ──────────────────────────────────────────────────

    // 6. Generate certID
    const certID = `CERT-${new Date().getFullYear()}-${String(tokenId).padStart(4, "0")}`;

    // 7. Generate QR code for the verify URL
    const frontendUrl = process.env.FRONTEND_URL || "http://localhost:5173";
    const verifyUrl = `${frontendUrl}/verify?tokenId=${tokenId}`;
    const qrDataURL = await generateQRCode(verifyUrl);

    // 8. Generate the FINAL certificate PDF + PNG with QR code embedded
    const finalHtml = buildCertificateHTML({ ...templateData, certID }, qrDataURL);
    const { pdfBuffer, pngBuffer } = await renderCertificate(finalHtml);

    // 9. Hash the final PDF
    const pdfHash = hashPdfBuffer(pdfBuffer);

    // 10. Upload the final PDF to IPFS
    const ipfsPdfCID = await uploadPdfToIPFS(pdfBuffer, `cert_${rollNumber}.pdf`);

    // 11. Upload the PNG image to IPFS (this is what MetaMask/OpenSea displays)
    const ipfsImageCID = await uploadBufferToIPFS(pngBuffer, `cert_${rollNumber}.png`);

    // 12. Build final metadata with PNG as image (ERC-721 standard)
    // Use ipfs:// protocol — MetaMask & OpenSea resolve this through their own gateways
    const finalMetadata = {
      ...preliminaryMetadata,
      image: `ipfs://${ipfsImageCID}`,
      attributes: [
        ...preliminaryMetadata.attributes,
        { trait_type: "PDF Hash", value: pdfHash },
      ],
    };

    // 12. Upload final metadata to IPFS
    const ipfsMetadataCID = await uploadMetadataToIPFS(finalMetadata, `meta_${rollNumber}.json`);

    // 13. Save to MongoDB (with final CIDs)
    await Certificate.create({
      certID,
      tokenId,
      studentName,
      rollNumber,
      course,
      college,
      email,
      studentWallet: studentWallet.toLowerCase(),
      ipfsPdfCID,
      ipfsMetadataCID,
      pdfHash,
      txHash,
      expiryDate,
    });

    // 14. Return 201 response
    return res.status(201).json({
      success: true,
      tokenId,
      txHash,
      certID,
      ipfsPdfCID,
      ipfsMetadataCID,
      message: "Certificate issued successfully",
    });

  } catch (error) {
    console.error("Error issuing certificate:", error);
    return res.status(500).json({ message: error.message || "Internal server error" });
  }
};
