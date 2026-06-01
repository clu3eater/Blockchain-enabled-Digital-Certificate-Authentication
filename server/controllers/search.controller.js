const Certificate = require("../models/Certificate.model");

exports.searchCertificates = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || q.length < 2) {
      return res.status(400).json({ message: "q must be at least 2 characters" });
    }

    const results = await Certificate.find({
      $or: [
        { studentName: { $regex: q, $options: "i" } },
        { rollNumber: { $regex: q, $options: "i" } },
      ],
    })
      .sort({ issueDate: -1 })
      .limit(20);

    return res.status(200).json({ certificates: results });
  } catch (error) {
    console.error("Error searching certificates:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
