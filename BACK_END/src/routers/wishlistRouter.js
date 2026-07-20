import express from "express";
import {
  addToWishlist,
  removeFromWishlist,
  getUserWishlist,
} from "../controllers/wishlistController.js";

const wishlistRouter = express.Router();

wishlistRouter.post("/add", addToWishlist);
wishlistRouter.delete("/delete", removeFromWishlist);
wishlistRouter.get("/:userId", getUserWishlist);

export default wishlistRouter;
