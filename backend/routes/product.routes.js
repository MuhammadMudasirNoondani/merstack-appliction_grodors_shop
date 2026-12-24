import express from "express";
import { authSeller } from "../middlewares/authSeller.js";

import {
  addProduct,
  changeStock,
  getProductById,
  getProducts,
  updateProduct,
  deleteProduct,
} from "../controller/product.controller.js";

import { upload } from "../config/multer.js";

const router = express.Router();

// CREATE
router.post(
  "/add-product",
  authSeller,
  upload.array("image", 4),
  addProduct
);

// READ
router.get("/list", getProducts);
router.get("/id", getProductById);

// UPDATE
router.put(
  "/update/:id",
  authSeller,
  upload.array("image", 4),
  updateProduct
);

// DELETE
router.delete("/delete/:id", authSeller, deleteProduct);

// STOCK
router.post("/stock", authSeller, changeStock);

export default router;