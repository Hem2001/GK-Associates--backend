const express = require("express");

const {
  getQueries,
} = require(
  "../controllers/adminControllers"
);

const router = express.Router();

router.get(
  "/admin/queries",
  getQueries
);

module.exports = router;