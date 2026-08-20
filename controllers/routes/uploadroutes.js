const express = require("express");
const multer = require("multer");

const {
  uploadDocument,
} = require("../controllers/uploadcontrollers");

const router = express.Router();

const storage = multer.memoryStorage();

const upload = multer({
  storage: storage,
});

router.post(
  "/upload",
  upload.single("file"),
  uploadDocument
);

module.exports = router;