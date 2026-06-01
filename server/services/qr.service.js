const qrcode = require("qrcode");

/**
 * Generates a base64 data URL for a given URL.
 * @param {string} verifyUrl 
 * @returns {Promise<string>} Base64 data URL
 */
exports.generateQRCode = async (verifyUrl) => {
  try {
    const dataUrl = await qrcode.toDataURL(verifyUrl, {
      width: 300,
      margin: 2,
    });
    return dataUrl;
  } catch (error) {
    console.error("Error generating QR code:", error);
    throw new Error("Failed to generate QR code");
  }
};
