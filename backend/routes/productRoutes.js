const express = require("express");
const {
  addProduct,
  getProducts,
  deleteProduct
} = require("../controllers/productController");

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const activeCheck = require("../middleware/activeCheck");

const router = express.Router();

router.get("/", getProducts);

router.post(
  "/add",
  auth,
  activeCheck,
  role("admin", "super_admin"),
  addProduct
);

router.delete(
  "/:id",
  auth,
  activeCheck,
  role("admin", "super_admin"),
  deleteProduct
);

module.exports = router;

const upload = require("../config/multer");

router.post(
  "/add",
  auth,
  activeCheck,
  role("admin", "super_admin"),
  upload.single("image"),
  addProduct
);

