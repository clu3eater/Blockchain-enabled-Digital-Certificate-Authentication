const pinataSDK = require("@pinata/sdk");
const stream = require("stream");

// Initialize Pinata using JWT Key
const pinata = new pinataSDK({ pinataJWTKey: process.env.PINATA_JWT });

/**
 * Uploads a PDF buffer to IPFS via Pinata.
 * @param {Buffer} pdfBuffer 
 * @param {string} filename 
 * @returns {Promise<string>} The IPFS CID
 */
exports.uploadPdfToIPFS = async (pdfBuffer, filename) => {
  try {
    const readableStreamForFile = new stream.Readable();
    readableStreamForFile.push(pdfBuffer);
    readableStreamForFile.push(null);

    const options = {
      pinataMetadata: {
        name: filename,
      },
    };

    const result = await pinata.pinFileToIPFS(readableStreamForFile, options);
    return result.IpfsHash;
  } catch (error) {
    console.error("Error uploading PDF to IPFS:", error);
    throw new Error("Failed to upload PDF to IPFS");
  }
};

/**
 * Uploads any file buffer to IPFS via Pinata.
 * @param {Buffer} buffer
 * @param {string} filename
 * @returns {Promise<string>} The IPFS CID
 */
exports.uploadBufferToIPFS = async (buffer, filename) => {
  try {
    const readableStreamForFile = new stream.Readable();
    readableStreamForFile.push(buffer);
    readableStreamForFile.push(null);

    const options = {
      pinataMetadata: {
        name: filename,
      },
    };

    const result = await pinata.pinFileToIPFS(readableStreamForFile, options);
    return result.IpfsHash;
  } catch (error) {
    console.error("Error uploading file to IPFS:", error);
    throw new Error(`Failed to upload ${filename} to IPFS`);
  }
};

/**
 * Uploads a JSON metadata object to IPFS via Pinata.
 * @param {Object} metadataObject 
 * @param {string} name 
 * @returns {Promise<string>} The IPFS CID
 */
exports.uploadMetadataToIPFS = async (metadataObject, name) => {
  try {
    const options = {
      pinataMetadata: {
        name: name,
      },
    };

    const result = await pinata.pinJSONToIPFS(metadataObject, options);
    return result.IpfsHash;
  } catch (error) {
    console.error("Error uploading metadata to IPFS:", error);
    throw new Error("Failed to upload metadata to IPFS");
  }
};
