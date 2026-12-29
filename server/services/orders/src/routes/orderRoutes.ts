import express from "express";
import { createOrder, verifyPayment } from "../controllers/orderControllers";
const orderRouter = express.Router();




orderRouter.post("/create", createOrder);
orderRouter.post("/verify", verifyPayment);

export default orderRouter;