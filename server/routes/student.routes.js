const express = require("express");
const router = express.Router();
const studentController = require("../controllers/student.controller");

router.get("/:wallet", studentController.getStudentCertificates);

module.exports = router;
