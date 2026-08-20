const express = require("express");

const router = express.Router();

const {
  getDocuments,
} = require("../controllers/documentControllers");

router.get(
  "/documents",
  getDocuments
);

module.exports = router;