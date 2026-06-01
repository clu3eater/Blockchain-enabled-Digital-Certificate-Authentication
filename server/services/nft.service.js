const { ethers } = require("ethers");

// The inline ABI for the required functions
const contractABI = [
  "function issueCertificate(address studentWallet, string name, string roll, string course, uint256 expiry, string metadataURI) returns (uint256)",
  "function revokeCertificate(uint256 tokenId)",
  "function verifyCertificate(uint256 tokenId) view returns (string)",
  "event Transfer(address indexed from, address indexed to, uint256 indexed tokenId)" // Add Transfer event to parse tokenId easily
];

// Load env variables
const PRIVATE_KEY = process.env.PRIVATE_KEY;
const SEPOLIA_RPC_URL = process.env.SEPOLIA_RPC_URL;
const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS;

let provider;
let wallet;
let contract;

if (PRIVATE_KEY && SEPOLIA_RPC_URL && CONTRACT_ADDRESS) {
  provider = new ethers.JsonRpcProvider(SEPOLIA_RPC_URL);
  wallet = new ethers.Wallet(PRIVATE_KEY, provider);
  contract = new ethers.Contract(CONTRACT_ADDRESS, contractABI, wallet);
}

/**
 * Mints a new Certificate NFT.
 * @param {Object} data 
 * @returns {Promise<{tokenId: number, txHash: string}>}
 */
exports.mintCertificateNFT = async ({
  studentWallet,
  name,
  roll,
  course,
  expiryTimestamp,
  metadataURI,
}) => {
  if (!contract) {
    throw new Error("Smart contract configuration is missing in .env");
  }

  try {
    const tx = await contract.issueCertificate(
      studentWallet,
      name,
      roll,
      course,
      expiryTimestamp,
      metadataURI
    );

    const receipt = await tx.wait();

    // Parse the tokenId from the Transfer event logs
    // Transfer event signature: Transfer(address from, address to, uint256 tokenId)
    let tokenId;
    for (const log of receipt.logs) {
      try {
        const parsedLog = contract.interface.parseLog(log);
        if (parsedLog && parsedLog.name === "Transfer") {
          tokenId = Number(parsedLog.args[2]);
          break;
        }
      } catch (e) {
        // Ignore logs that cannot be parsed by this interface
      }
    }

    if (tokenId === undefined) {
      throw new Error("Could not extract tokenId from transaction logs");
    }

    return {
      tokenId,
      txHash: receipt.hash,
    };
  } catch (error) {
    console.error("Error minting NFT:", error);
    throw new Error("Failed to mint certificate NFT");
  }
};

/**
 * Revokes an existing Certificate NFT.
 * @param {number} tokenId 
 * @returns {Promise<{txHash: string}>}
 */
exports.revokeNFT = async (tokenId) => {
  if (!contract) {
    throw new Error("Smart contract configuration is missing in .env");
  }

  try {
    const tx = await contract.revokeCertificate(tokenId);
    const receipt = await tx.wait();
    return {
      txHash: receipt.hash,
    };
  } catch (error) {
    console.error("Error revoking NFT:", error);
    throw new Error("Failed to revoke certificate NFT");
  }
};
