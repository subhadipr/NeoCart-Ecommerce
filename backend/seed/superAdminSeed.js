const User = require("../models/User");
const bcrypt = require("bcryptjs");

module.exports = async () => {
  const exists = await User.findOne({ role: "super_admin" });

  if (!exists) {
    const hash = await bcrypt.hash(
      process.env.SUPER_ADMIN_PASSWORD,
      10
    );

    await User.create({
      name: "Company Owner",
      email: process.env.SUPER_ADMIN_EMAIL,
      password: hash,
      role: "super_admin",
      isVerified: true,
      active: true
    });

    console.log("✅ Super Admin created");
  }
};
