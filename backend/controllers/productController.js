const Product = require("../models/Product");

exports.addProduct = async (req, res) => {
  const { name, description, price, stock } = req.body;

  const product = await Product.create({
    name,
    description,
    price,
    stock,
    createdBy: req.user._id
  });

  res.json({ message: "Product added", product });
};

exports.getProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};

exports.deleteProduct = async (req, res) => {
  const { id } = req.params;

  await Product.findByIdAndDelete(id);
  res.json({ message: "Product deleted" });
};
