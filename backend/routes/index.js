const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    app: "Hospital Management Backend",
    status: "Running",
    version: "1.0.0"
  });
});

module.exports = router;
