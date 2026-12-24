
import mongoose from "mongoose";
import Product from "../models/product.model.js";

// CREATE PRODUCT
// POST /api/product/add-product
export const addProduct = async (req, res) => {
  try {
    const { name, price, offerPrice, description, category } = req.body;
    const image = req.files?.map((file) => file.filename);

    if (
      !name ||
      price === undefined ||
      offerPrice === undefined ||
      !description ||
      !category ||
      !image ||
      image.length === 0
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields including images are required",
      });
    }

    const product = await Product.create({
      name,
      price: Number(price),
      offerPrice: Number(offerPrice),
      description: Array.isArray(description)
        ? description
        : [description],
      category,
      image,
    });

    return res.status(201).json({
      success: true,
      product,
      message: "Product added successfully",
    });
  } catch (error) {
    console.error("Add product error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while adding product",
    });
  }
};

// READ ALL PRODUCTS
// GET /api/product/list
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find({});

    return res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    console.error("Get products error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

// READ SINGLE PRODUCT
// GET /api/product/id?id=PRODUCT_ID
export const getProductById = async (req, res) => {
  try {
    const id = req.params.id || req.query.id;

    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "A valid product ID is required",
      });
    }

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      product,
    });
  } catch (error) {
    console.error("Get product error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

// UPDATE PRODUCT
// PUT /api/product/update/:id
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    const { name, description, price, offerPrice, category, inStock } =
      req.body;

    if (name !== undefined) product.name = name;

    if (description !== undefined) {
      product.description = Array.isArray(description)
        ? description
        : [description];
    }

    if (price !== undefined) {
      const parsedPrice = Number(price);
      if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
        return res.status(400).json({
          success: false,
          message: "Price must be a valid non-negative number",
        });
      }
      product.price = parsedPrice;
    }

    if (offerPrice !== undefined) {
      const parsedOfferPrice = Number(offerPrice);
      if (!Number.isFinite(parsedOfferPrice) || parsedOfferPrice < 0) {
        return res.status(400).json({
          success: false,
          message: "Offer price must be a valid non-negative number",
        });
      }
      product.offerPrice = parsedOfferPrice;
    }

    if (category !== undefined) product.category = category;

    if (inStock !== undefined) {
      if (inStock !== true && inStock !== false &&
          inStock !== "true" && inStock !== "false") {
        return res.status(400).json({
          success: false,
          message: "inStock must be true or false",
        });
      }
      product.inStock = inStock === true || inStock === "true";
    }

    // Replace existing images only if new images are uploaded.
    if (req.files?.length > 0) {
      product.image = req.files.map((file) => file.filename);
    }

    await product.save();

    return res.status(200).json({
      success: true,
      product,
      message: "Product updated successfully",
    });
  } catch (error) {
    console.error("Update product error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while updating product",
    });
  }
};

// DELETE PRODUCT
// DELETE /api/product/delete/:id
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.error("Delete product error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while deleting product",
    });
  }
};

// CHANGE PRODUCT STOCK
// POST /api/product/stock
export const changeStock = async (req, res) => {
  try {
    const { id, inStock } = req.body;

    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "A valid product ID is required",
      });
    }

    if (inStock === undefined) {
      return res.status(400).json({
        success: false,
        message: "inStock is required",
      });
    }

    if (inStock !== true && inStock !== false &&
        inStock !== "true" && inStock !== "false") {
      return res.status(400).json({
        success: false,
        message: "inStock must be true or false",
      });
    }

    const product = await Product.findByIdAndUpdate(
      id,
      { inStock: inStock === true || inStock === "true" },
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      product,
      message: "Stock updated successfully",
    });
  } catch (error) {
    console.error("Change stock error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while changing stock",
    });
  }
};
