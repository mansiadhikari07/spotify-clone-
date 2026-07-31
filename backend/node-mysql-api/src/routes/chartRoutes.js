const express = require("express");
const router = express.Router();

const chartController = require("../controllers/chartController");

console.log("Chart Controller:", chartController);

router.get("/", chartController.getCharts);
router.get("/:id", chartController.getChartById);

module.exports = router;