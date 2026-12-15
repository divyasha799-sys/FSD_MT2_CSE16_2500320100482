
import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

// 1. POST - Add Product
router.post("/", async (req, res) => {
  try {
    const { productName, category, price, stock, description } = req.body;

    if (!productName || !category) {
      return res.status(400).json({
        message: "Product name and category are required"
      });
    }

    if (Number(price) <= 200) {
      return res.status(400).json({
        message: "Price must be greater than 200"
      });
    }

    if (stock === undefined || Number(stock) < 0) {
      return res.status(400).json({
        message: "Stock cannot be negative and is required"
      });
    }

    const product = await Product.create({
      productName,
      category,
      price: Number(price),
      stock: Number(stock),
      description
    });

    res.status(201).json({
      message: "Product added successfully",
      product
    });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


// 2. GET - Retrieve All Products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();

    res.status(200).json(products);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// 3. GET - Retrieve Product By ID
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.status(200).json(product);

  } catch (error) {
    res.status(400).json({ message: "Invalid product ID" });
  }
});


// 4. PUT - Update Product
router.put("/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.status(200).json({
      message: "Product updated successfully",
      product
    });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


// 5. DELETE - Delete Product
router.delete("/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.status(200).json({
      message: "Product deleted successfully"
    });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
