const express = require("express");
const router = express.Router();
const { getPdf } = require("../controllers/pdf.controller");

// GET /api/pdf/:tokenId
router.get("/:tokenId", getPdf);

module.exports = router;
