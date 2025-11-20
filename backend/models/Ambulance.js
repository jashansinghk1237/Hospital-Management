const mongoose = require("mongoose");

const ambulanceSchema = new mongoose.Schema({
  patientName: {
    type: String,
    required: true
  },
  condition: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },

  // Status for future expansion
  status: {
    type: String,
    enum: ["Pending", "Accepted", "On the way", "Completed"],
    default: "Pending"
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Ambulance", ambulanceSchema);
