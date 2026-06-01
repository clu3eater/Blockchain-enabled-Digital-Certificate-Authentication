const Certificate = require("../models/Certificate.model");

exports.revokeCertificate = async (req, res) => {
  try {
    const { tokenId } = req.body;

    if (tokenId === undefined || tokenId === null) {
      return res.status(400).json({ message: "tokenId is required" });
    }

    const cert = await Certificate.findOne({ tokenId });

    if (!cert) {
      return res.status(404).json({ message: "Certificate not found" });
    }

    if (cert.status === "revoked") {
      return res.status(400).json({ message: "Certificate is already revoked" });
    }

    cert.status = "revoked";
    await cert.save();

    return res.status(200).json({ success: true, message: "Certificate revoked in database" });
  } catch (error) {
    console.error("Error revoking certificate:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
