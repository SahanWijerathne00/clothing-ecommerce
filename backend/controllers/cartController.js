const Cart = require("../models/Cart");

// GET USER CART
const getCart = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id }).populate(
    "items.product"
  );

  if (!cart) {
    return res.json({ items: [] });
  }

  res.json({
    items: cart.items.map((item) => ({
      _id: item._id,
      productId: item.product._id,
      name: item.product.name,
      image: item.product.image,
      price: item.product.price,
      size: item.size,
      quantity: item.quantity,
    })),
  });
};

// ADD / UPDATE CART ITEM
const addToCart = async (req, res) => {
  const { product, size, quantity } = req.body;

  let cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    cart = new Cart({ user: req.user._id, items: [] });
  }

  const itemIndex = cart.items.findIndex(
    (i) => i.product.toString() === product && i.size === size
  );

  if (itemIndex > -1) {
    cart.items[itemIndex].quantity += quantity;
  } else {
    cart.items.push({
      product,
      size,
      quantity,
    });
  }

  await cart.save();
  res.json(cart);
};

// REMOVE ITEM
const removeFromCart = async (req, res) => {
  const { productId, size } = req.body;

  const cart = await Cart.findOne({ user: req.user._id });

  cart.items = cart.items.filter(
    (i) => !(i.product.toString() === productId && i.size === size)
  );

  await cart.save();
  res.json(cart);
};

module.exports = {
  getCart,
  addToCart,
  removeFromCart,
};
