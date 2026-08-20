const express = require("express");

const multer = require("multer");

const {
  uploadDocument,
  saveQuery,
} = require(
  "../controllers/uploadcontrollers"
);

const router = express.Router();

const storage =
  multer.memoryStorage();

const upload = multer({
  storage,
});

router.post(
  "/upload",
  upload.single("file"),
  uploadDocument
);

router.post(
  "/query",
  saveQuery
);

module.exports = router;