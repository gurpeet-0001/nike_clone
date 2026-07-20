import express from "express";
import {
  addToCart,
  getUserCart,
  updateCartQuantity,
  removeCartItem,
  clearCart
} from "../controllers/cartController.js";

const router = express.Router();

router.post("/add", addToCart);
router.get("/:userId", getUserCart);
router.put("/update/:id", updateCartQuantity);
router.delete("/remove/:id", removeCartItem);
router.delete("/clear/:userId", clearCart);

export default router;
