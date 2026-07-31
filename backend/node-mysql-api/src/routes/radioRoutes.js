const express = require("express");
const router = express.Router();

const {
  getRadio,
  getRadioById,
} = require("../controllers/radioController");

router.get("/", getRadio);
router.get("/:id", getRadioById);

module.exports = router;