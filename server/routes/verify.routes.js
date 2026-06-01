const express = require("express");
const router = express.Router();
const verifyController = require("../controllers/verify.controller");

router.get("/pdf", verifyController.verifyByPdfHash);

module.exports = router;
