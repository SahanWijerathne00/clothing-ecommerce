const Cart = require("../models/Cart");
const Order = require("../models/Order");
const sendEmail = require("../utils/sendEmail");
const orderEmailTemplate = require("../utils/orderEmailTemplate");

exports.checkout = async (req, res) => {
  const userId = req.user;

  // 1. Get cart
  const cart = await Cart.findOne({ user: userId }).populate("items.product");

  if (!cart || cart.items.length === 0) {
    return res.status(400).json({ message: "Cart is empty" });
  }

  // 2. Calculate total & prepare order items
  let totalPrice = 0;

  const orderItems = cart.items.map((item) => {
    totalPrice += item.product.price * item.quantity;

    return {
      product: item.product._id,
      name: item.product.name,
      price: item.product.price,
      size: item.size,
      quantity: item.quantity,
    };
  });

  // 3. Create order
  const order = await Order.create({
    user: userId,
    orderItems,
    totalPrice,
  });

  // 4. Clear cart
  cart.items = [];
  await cart.save();

  // 5. Send confirmation email
  if (req.body.email) {
    await sendEmail(
      req.body.email,
      "Order Confirmation - Clothing Store",
      orderEmailTemplate(order)
    );
  }

  res.status(201).json(order);
};

exports.getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user }).sort({
    createdAt: -1,
  });

  res.json(orders);
};

exports.createOrder = async (req, res) => {
  try {
    const { items, totalPrice } = req.body;
    const userId = req.user.id; // from auth middleware

    const orderRef = `ORD${Math.floor(100000 + Math.random() * 900000)}`;

    // 1. Save order
    const order = new Order({
      user: userId,
      orderRef,
      items,
      totalPrice,
      orderDate: new Date(),
    });

    await order.save();

    // 2. Clear cart for that user
    await Cart.findOneAndUpdate({ user: userId }, { items: [] });

    res.status(201).json({
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Order failed" });
  }
};
