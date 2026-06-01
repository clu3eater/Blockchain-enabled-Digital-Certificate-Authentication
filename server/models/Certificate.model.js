const mongoose = require("mongoose");

const CertificateSchema = new mongoose.Schema(
  {
    certID: { 
      type: String, 
      unique: true 
    },
    tokenId: { 
      type: Number, 
      unique: true, 
      required: true 
    },
    studentName: { 
      type: String, 
      required: true, 
      trim: true 
    },
    rollNumber: { 
      type: String, 
      required: true, 
      trim: true 
    },
    course: { 
      type: String, 
      required: true 
    },
    college: { 
      type: String, 
      required: true 
    },
    email: { 
      type: String, 
      lowercase: true  // optional — email notification skipped for now
    },
    studentWallet: { 
      type: String, 
      required: true, 
      lowercase: true 
    },
    ipfsPdfCID: { 
      type: String 
    },
    ipfsMetadataCID: { 
      type: String 
    },
    pdfHash: { 
      type: String 
    },
    txHash: { 
      type: String 
    },
    issueDate: { 
      type: Date, 
      default: Date.now 
    },
    expiryDate: { 
      type: Date, 
      required: true 
    },
    status: { 
      type: String, 
      enum: ["active", "revoked", "expired"], 
      default: "active" 
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Certificate", CertificateSchema);
