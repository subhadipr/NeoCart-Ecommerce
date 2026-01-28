const User = require("../models/User");
const Employee = require("../models/Employee");
const Otp = require("../models/Otp");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const generateOtp = require("../utils/generateOtp");
const sendEmail = require("../utils/sendEmail");

exports.register = async (req, res) => {
  try {
    const { name, email, password, employeeId } = req.body;

    let role = "user";
    let isVerified = false;

    if (employeeId) {
      const emp = await Employee.findOne({ employeeId, email, active: true });
      if (!emp) {
        return res.status(403).json({ message: "Invalid Employee ID" });
      }
      role = "admin";
      isVerified = true;
    }

    const hash = await bcrypt.hash(password, 10);

    await User.create({
      name,
      email,
      password: hash,
      role,
      isVerified
    });

    if (role === "user") {
      const otp = generateOtp();
      await Otp.create({
        email,
        otp,
        expiresAt: Date.now() + 10 * 60 * 1000
      });
      await sendEmail(email, "NeoCart OTP", `Your OTP is ${otp}`);
    }

    res.json({ message: "Registered successfully", role });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user || !user.active)
    return res.status(401).json({ message: "Access denied" });

  const match = await bcrypt.compare(password, user.password);
  if (!match)
    return res.status(401).json({ message: "Wrong password" });

  if (user.role === "user" && !user.isVerified) {
    return res.status(403).json({ message: "OTP not verified" });
  }

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  res.json({ token, role: user.role });
};
