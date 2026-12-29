import { Request, Response } from "express";
import { errorResponse, successResponse } from "../../../../shared/src/utils/helperFunction.js"
import razorpay from "../config/razorpay";
import Order from "../model/order.js";
import { createHmac } from "crypto";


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


const verifyPayment = async (req: Request, res: Response) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

        if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
            return errorResponse(res, 400, false, "All field are required")
        }

        const generatedSignature = createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!).
            update(razorpay_order_id + "|" + razorpay_payment_id).digest("hex");

        const order = await Order.findOne({
            razorpayOrderId: razorpay_order_id
        });

        if (!order) {
            return errorResponse(res, 404, false, "Order not found")
        }

        if (generatedSignature != razorpay_signature) {
            order.paymentStatus = "failed";
            await order.save();
            return errorResponse(res, 400, false, "Payment Verification Failed");
        }

        order.paymentStatus = "paid";
        order.razorpayPaymentId = razorpay_payment_id;
        order.razorpaySignature = razorpay_signature;

        await order.save();

        return successResponse(res, 200, true, "Payment Verified Successfully");

    } catch (error) {
        return errorResponse(res, 500, false, `Failed to verify payment = ${error}`)
    }
}

export {
    createOrder,
    verifyPayment
}