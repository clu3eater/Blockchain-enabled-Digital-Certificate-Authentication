const Certificate = require("../models/Certificate.model");

exports.getStudentCertificates = async (req, res) => {
  try {
    const { wallet } = req.params;

    if (!wallet) {
      return res.status(400).json({ message: "wallet param required" });
    }

    const results = await Certificate.find({ studentWallet: wallet.toLowerCase() })
      .sort({ issueDate: -1 });

    return res.status(200).json({ certificates: results });
  } catch (error) {
    console.error("Error fetching student certificates:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
