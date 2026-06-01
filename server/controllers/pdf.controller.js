const Certificate = require("../models/Certificate.model");

/**
 * GET /api/pdf/:tokenId
 * Proxies the certificate PDF from Pinata IPFS to the client.
 * This avoids the dedicated gateway access restriction.
 */
exports.getPdf = async (req, res) => {
  try {
    const { tokenId } = req.params;

    if (!tokenId) {
      return res.status(400).json({ message: "tokenId param required" });
    }

    // Look up the certificate in MongoDB to get the IPFS CID
    const cert = await Certificate.findOne({ tokenId: Number(tokenId) });

    if (!cert || !cert.ipfsPdfCID) {
      return res.status(404).json({ message: "Certificate PDF not found" });
    }

    const cid = cert.ipfsPdfCID;

    // Fetch from Pinata using the dedicated gateway + JWT auth
    const gatewayBase = process.env.PINATA_GATEWAY || "https://gateway.pinata.cloud/ipfs/";
    const gateway = gatewayBase.endsWith("/") ? gatewayBase : `${gatewayBase}/`;
    const ipfsUrl = `${gateway}${cid}`;

    const response = await fetch(ipfsUrl, {
      headers: {
        "x-pinata-gateway-token": process.env.PINATA_GATEWAY_TOKEN || "",
      },
    });

    if (!response.ok) {
      // Fallback: try the public IPFS gateway
      const publicUrl = `https://gateway.pinata.cloud/ipfs/${cid}`;
      const fallback = await fetch(publicUrl);

      if (!fallback.ok) {
        return res.status(502).json({
          message: "Unable to retrieve PDF from IPFS",
        });
      }

      res.setHeader("Content-Type", "application/pdf");
      res.setHeader("Content-Disposition", `inline; filename="cert_${cert.rollNumber || tokenId}.pdf"`);

      const buffer = Buffer.from(await fallback.arrayBuffer());
      return res.send(buffer);
    }

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `inline; filename="cert_${cert.rollNumber || tokenId}.pdf"`);

    const buffer = Buffer.from(await response.arrayBuffer());
    return res.send(buffer);

  } catch (error) {
    console.error("Error proxying PDF:", error);
    return res.status(500).json({ message: "Failed to retrieve certificate PDF" });
  }
};
