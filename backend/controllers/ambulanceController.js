const Ambulance = require("../models/Ambulance");

// Book
exports.bookAmbulance = async (req, res) => {
  try {
    const booking = await Ambulance.create(req.body);
    res.json(booking);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// All Bookings
exports.getBookings = async (req, res) => {
  try {
    const data = await Ambulance.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update status
exports.updateStatus = async (req, res) => {
  try {
    const updated = await Ambulance.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
