const Order = require("../models/Order");

exports.createOrder = async (req, res) => {
  const { products, totalAmount } = req.body;

  const order = await Order.create({
    user: req.user._id,
    products,
    totalAmount
  });

  res.json({ message: "Order placed", order });
};

exports.getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id });
  res.json(orders);
};

exports.getAllOrders = async (req, res) => {
  const orders = await Order.find().populate("user");
  res.json(orders);
};
