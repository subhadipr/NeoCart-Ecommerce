const express = require("express");
const {
  addEmployee,
  deactivateEmployee
} = require("../controllers/employeeController");

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const activeCheck = require("../middleware/activeCheck");

const router = express.Router();

// ✅ Only Super Admin
router.post(
  "/add",
  auth,
  activeCheck,
  role("super_admin"),
  addEmployee
);

router.post(
  "/deactivate",
  auth,
  activeCheck,
  role("super_admin"),
  deactivateEmployee
);

module.exports = router;
