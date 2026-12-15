
import express from "express";
import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

const router = express.Router();

// 1. GET - View Cart
router.get("/:customerId", async (req, res) => {
  try {
    const cart = await Cart.findOne({
      customerId: req.params.customerId
    }).populate("items.product");

    res.status(200).json(
      cart || { customerId: req.params.customerId, items: [] }
    );

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// 2. POST - Add Product to Cart
router.post("/:customerId/items", async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;

    const qty = Number(quantity);

    if (!Number.isInteger(qty) || qty < 1) {
      return res.status(400).json({
        message: "Quantity must be at least 1"
      });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    let cart = await Cart.findOne({
      customerId: req.params.customerId
    });

    if (!cart) {
      cart = new Cart({
        customerId: req.params.customerId,
        items: []
      });
    }

    const existingItem = cart.items.find(
      item => item.product.toString() === productId
    );

    const newQuantity = (existingItem?.quantity || 0) + qty;

    if (newQuantity > product.stock) {
      return res.status(400).json({
        message: "Insufficient stock"
      });
    }

    if (existingItem) {
      existingItem.quantity = newQuantity;
    } else {
      cart.items.push({
        product: productId,
        quantity: qty
      });
    }

    await cart.save();
    await cart.populate("items.product");

    res.status(200).json({
      message: "Product added to cart",
      cart
    });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


// 3. PUT - Update Cart Quantity
router.put("/:customerId/items/:productId", async (req, res) => {
  try {
    const quantity = Number(req.body.quantity);

    if (!Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({
        message: "Invalid quantity"
      });
    }

    const cart = await Cart.findOne({
      customerId: req.params.customerId
    });

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found"
      });
    }

    const item = cart.items.find(
      i => i.product.toString() === req.params.productId
    );

    if (!item) {
      return res.status(404).json({
        message: "Item not found"
      });
    }

    const product = await Product.findById(req.params.productId);

    if (!product || quantity > product.stock) {
      return res.status(400).json({
        message: "Insufficient stock"
      });
    }

    item.quantity = quantity;

    await cart.save();
    await cart.populate("items.product");

    res.status(200).json({
      message: "Cart updated",
      cart
    });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


// 4. DELETE - Remove Product from Cart
router.delete("/:customerId/items/:productId", async (req, res) => {
  try {
    const cart = await Cart.findOne({
      customerId: req.params.customerId
    });

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found"
      });
    }

    cart.items = cart.items.filter(
      item => item.product.toString() !== req.params.productId
    );

    await cart.save();

    res.status(200).json({
      message: "Product removed from cart",
      cart
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
