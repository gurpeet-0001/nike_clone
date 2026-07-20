import Wishlist from "../models/wishlistModel.js";

export const addToWishlist = async (req, res) => {
  try {
    const { user, product } = req.body;

    const item = await Wishlist.create({ user, product });

    res.status(201).json({ message: "Added to wishlist", data: item });
  } catch (error) {
    res.status(400).json({ message: "Already in wishlist" });
  }
};
export const removeFromWishlist = async (req, res) => {
  try {
    const { user, product } = req.body;

    const removed = await Wishlist.findOneAndDelete({ user, product });

    if (!removed)
      return res.status(404).json({ message: "Item not found" });

    res.status(200).json({ message: "Removed from wishlist" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const getUserWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.find({ user: req.params.userId });

    res.status(200).json(wishlist);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};