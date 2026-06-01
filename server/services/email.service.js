const nodemailer = require("nodemailer");

/**
 * Sends a certificate email to the student.
 * @param {Object} options 
 */
exports.sendCertificateEmail = async (options) => {
  const {
    to,
    studentName,
    course,
    college,
    tokenId,
    txHash,
    ipfsGatewayUrl,
    qrCodeDataURL,
    expiryDate,
  } = options;

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const htmlTemplate = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e0e0e0; border-radius: 10px; overflow: hidden;">
      <div style="background-color: #4F46E5; color: white; padding: 20px; text-align: center;">
        <h1 style="margin: 0; font-size: 24px;">Your Academic Certificate</h1>
        <p style="margin: 5px 0 0 0; opacity: 0.9;">GRADMINT Verification System</p>
      </div>
      
      <div style="padding: 30px;">
        <h2 style="color: #333;">Hello ${studentName},</h2>
        <p style="color: #555; line-height: 1.6;">
          Congratulations! Your academic certificate for <strong>${course}</strong> from <strong>${college}</strong> has been successfully issued and secured on the blockchain.
        </p>
        
        <div style="background-color: #f9fafb; border-radius: 8px; padding: 15px; margin: 20px 0;">
          <p style="margin: 5px 0; color: #444;"><strong>Token ID:</strong> ${tokenId}</p>
          <p style="margin: 5px 0; color: #444;"><strong>Expiry Date:</strong> ${new Date(expiryDate).toLocaleDateString()}</p>
          <p style="margin: 5px 0; color: #444; word-break: break-all;">
            <strong>Transaction Hash:</strong> 
            <a href="https://sepolia.etherscan.io/tx/${txHash}" target="_blank" style="color: #4F46E5; text-decoration: none;">
              ${txHash}
            </a>
          </p>
        </div>

        <div style="text-align: center; margin: 30px 0;">
          <a href="${ipfsGatewayUrl}" target="_blank" style="background-color: #4F46E5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">
            Download Certificate PDF
          </a>
        </div>

        <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
          <p style="color: #666; font-size: 14px; margin-bottom: 10px;">Scan to Verify Instantly:</p>
          <img src="${qrCodeDataURL}" alt="Verification QR Code" style="width: 150px; height: 150px; border: 1px solid #ddd; border-radius: 8px; padding: 5px;" />
        </div>
      </div>
      
      <div style="background-color: #f3f4f6; color: #888; padding: 15px; text-align: center; font-size: 12px;">
        <p style="margin: 0;">Secured by GRADMINT • Blockchain Certification</p>
      </div>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: '"GRADMINT System" <' + process.env.EMAIL_USER + '>',
      to: to,
      subject: "Your Academic Certificate has been Issued — GRADMINT",
      html: htmlTemplate,
    });
    console.log("Email sent successfully to", to);
  } catch (error) {
    console.error("Error sending email:", error);
    throw new Error("Failed to send email");
  }
};
