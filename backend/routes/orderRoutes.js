const express = require("express");
const protect = require("../middleware/authMiddleware");
const {
  createOrder,
  checkout,
  getMyOrders,
} = require("../controllers/orderController");

const router = express.Router();

// Checkout
router.post("/checkout", protect, checkout);

// Order history
router.get("/myorders", protect, getMyOrders);

router.post("/create", protect, createOrder);

module.exports = router;
