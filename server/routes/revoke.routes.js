const express = require("express");
const router = express.Router();
const revokeController = require("../controllers/revoke.controller");

router.put("/", revokeController.revokeCertificate);

module.exports = router;
