import express from "express";
import {
  createCategory,
  getAllCategories,
  updateCategory,
  deleteCategory,
} from "../controllers/categoryController.js";

const categoryRouter = express.Router();

categoryRouter.post("/create", createCategory);
categoryRouter.get("/getall", getAllCategories);
categoryRouter.put("/:id/update", updateCategory);
categoryRouter.delete("/:id/delete", deleteCategory);

export default categoryRouter;
