const express = require("express");
const {
  createOrder,
  getMyOrders,
  getAllOrders
} = require("../controllers/orderController");

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const activeCheck = require("../middleware/activeCheck");

const router = express.Router();

router.post(
  "/create",
  auth,
  activeCheck,
  role("user"),
  createOrder
);

router.get(
  "/my",
  auth,
  activeCheck,
  role("user"),
  getMyOrders
);

router.get(
  "/all",
  auth,
  activeCheck,
  role("admin", "super_admin"),
  getAllOrders
);

module.exports = router;
