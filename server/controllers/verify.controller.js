const Certificate = require("../models/Certificate.model");

exports.verifyByPdfHash = async (req, res) => {
  try {
    const { hash } = req.query;

    if (!hash) {
      return res.status(400).json({ message: "hash query param required" });
    }

    const cert = await Certificate.findOne({ pdfHash: hash });

    if (!cert) {
      return res.status(404).json({ found: false, message: "No certificate found with this PDF hash" });
    }

    return res.status(200).json({ found: true, tokenId: cert.tokenId, certificate: cert });
  } catch (error) {
    console.error("Error verifying by PDF hash:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
