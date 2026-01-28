const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  employeeId: String,
  email: String,
  role: { type: String, default: "admin" },
  active: { type: Boolean, default: true }
});

module.exports = mongoose.model("Employee", employeeSchema);
