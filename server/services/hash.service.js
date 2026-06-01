const crypto = require("crypto");

/**
 * Computes the SHA-256 hash of a buffer.
 * @param {Buffer} pdfBuffer 
 * @returns {string} The hex string of the SHA-256 hash
 */
exports.hashPdfBuffer = (pdfBuffer) => {
  return crypto.createHash("sha256").update(pdfBuffer).digest("hex");
};
