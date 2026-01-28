require("dotenv").config();
const app = require("./app");
const connectDB = require("./config/db");
const seedSuperAdmin = require("./seed/superAdminSeed");

connectDB();
seedSuperAdmin();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ NeoCart backend running on port ${PORT}`);
});
