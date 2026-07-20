import express from "express";
import {
  createPayment,
  getAllPayments,
  getPaymentById,
  updatePaymentStatus,
  deletePayment,
} from "../controllers/paymentController.js";

const paymentRouter = express.Router();

paymentRouter.post("/create", createPayment);
paymentRouter.get("/gatall", getAllPayments);
paymentRouter.get("/:id/getid", getPaymentById);
paymentRouter.put("/:id/update", updatePaymentStatus);
paymentRouter.delete("/:id/delete", deletePayment);

export default paymentRouter;
