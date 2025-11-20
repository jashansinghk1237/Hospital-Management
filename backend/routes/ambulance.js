const express = require("express");
const router = express.Router();
const {
  bookAmbulance,
  getBookings,
  updateStatus
} = require("../controllers/ambulanceController");

router.post("/", bookAmbulance);
router.get("/", getBookings);
router.put("/:id/status", updateStatus);

module.exports = router;
