const Employee = require("../models/Employee");
const User = require("../models/User");

exports.addEmployee = async (req, res) => {
  const { employeeId, email } = req.body;

  const exists = await Employee.findOne({ employeeId });
  if (exists) {
    return res.status(400).json({ message: "Employee already exists" });
  }

  await Employee.create({
    employeeId,
    email,
    active: true
  });

  res.json({ message: "Employee added successfully" });
};

exports.deactivateEmployee = async (req, res) => {
  const { employeeId } = req.body;

  const emp = await Employee.findOneAndUpdate(
    { employeeId },
    { active: false }
  );

  if (emp) {
    // 🔴 user account also deactivate
    await User.updateOne(
      { email: emp.email },
      { active: false }
    );
  }

  res.json({ message: "Employee deactivated successfully" });
};
