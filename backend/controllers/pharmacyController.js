const Medicine = require("../models/Medicine");

// Add
exports.addMedicine = async (req, res) => {
  try {
    const med = await Medicine.create(req.body);
    res.json(med);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// All Medicines
exports.getMedicines = async (req, res) => {
  try {
    const data = await Medicine.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Single Medicine
exports.getMedicineById = async (req, res) => {
  try {
    const med = await Medicine.findById(req.params.id);
    if (!med) return res.status(404).json({ error: "Not found" });
    res.json(med);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update
exports.updateMedicine = async (req, res) => {
  try {
    const updated = await Medicine.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete
exports.deleteMedicine = async (req, res) => {
  try {
    await Medicine.findByIdAndDelete(req.params.id);
    res.json({ message: "Medicine deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
