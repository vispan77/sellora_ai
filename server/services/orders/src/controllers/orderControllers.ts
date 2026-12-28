import { Request, Response } from "express";
import { errorResponse, successResponse } from "../../../../shared/src/utils/helperFunction.js"
import razorpay from "../config/razorpay";
import Order from "../model/order.js";


const createOrder = async (req: Request, res: Response) => {
    try {
        const { productId, partnerId, amount, customerName, customerEmail, partnerEmail, productTitle, links } = req?.body || {};

        if (!productId || !partnerId || !amount || !customerName || !customerEmail || !partnerEmail || !productTitle || !links) {
            return errorResponse(res, 400, false, "All field are required")
        }

        const razorpayOrder = await razorpay.orders.create({
            amount: amount * 100,
            currency: "INR",
            receipt: `reciept_${Date.now()}`
        })

        const order = await Order.create({
            productId,
            partnerId,
            productPrice: amount,
            customerName,
            customerEmail,
            partnerEmail,
            productTitle,
            links,

            razorpayOrderId: razorpayOrder.id,
            paymentStatus: "pending",

            partnerAmount: amount * 0.95,
            adminAmount: amount * 0.05
        })

        const data = {
            orderId: order._id,
            razorpayOrderId: razorpayOrder.id,
            amount,
            key: process.env.RAZORPAY_KEY_ID
        }

        return successResponse(res, 201, true, "Order created Successfully", data)


    } catch (error) {
        return errorResponse(res, 500, false, `Failed to create Order = ${error}`);
    }
}

export {
    createOrder
}