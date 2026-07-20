import express from "express";
import {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getProductBycategoryId,
} from "../controllers/productController.js";

const productRouter = express.Router();

productRouter.post("/create", createProduct);
productRouter.get("/getall", getAllProducts);
productRouter.get("/:id/getid", getProductById);
productRouter.get("/category/:catName", getProductBycategoryId);
productRouter.put("/:id/update", updateProduct);
productRouter.delete("/:id/delete", deleteProduct);

export default productRouter;
