import express from "express";
import {
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
  deleteOrder,
  getUserOrders
} from "../controllers/orderController.js";

const OrderRouter = express.Router();

OrderRouter.post("/create", createOrder);
OrderRouter.get("/getall", getAllOrders);
OrderRouter.get("/:id/getid", getOrderById);
OrderRouter.put("/:id/update", updateOrderStatus);
OrderRouter.delete("/:id/delete", deleteOrder);
OrderRouter.get("/user/:id", getUserOrders);
export default OrderRouter;
