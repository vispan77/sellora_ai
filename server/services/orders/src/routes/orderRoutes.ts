import express from "express";
import { createOrder, verifyPayment, getAllOrders } from "../controllers/orderControllers";
const orderRouter = express.Router();




orderRouter.post("/create", createOrder);
orderRouter.post("/verify", verifyPayment);
orderRouter.get("/all", getAllOrders);

export default orderRouter;