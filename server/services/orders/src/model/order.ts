import mongoose, { Document } from "mongoose";



export interface IOrder extends Document {
    productId: mongoose.Schema.Types.ObjectId;
    partnerId: mongoose.Schema.Types.ObjectId;

    //product snapshot
    productTitle: string;
    productPrice: number;

    //product accessLinks
    links: [
        title: string,
        url: string
    ]

    //partner details
    partnerEmail: string;


    //customer details
    customerName: string;
    customerEmail: string;

    //razorpay details
    razorpayOrderId: string;
    razorpayPaymentId: string;
    razorpaySignature: string;

    //paymentStatus
    paymentStatus: "pending" | "paid" | "failed";

    //revenue share details
    partnerAmount: number;
    adminAmount: number;

    createdAt: Date;
    updatedAt: Date
}


const orderSchema = new mongoose.Schema<IOrder>({
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        index: true
    },

    partnerId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        index: true
    },

    productTitle: {
        type: String
    },
    productPrice: {
        type: Number,
        required: true
    },

    partnerEmail: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },

    links: [
        {
            title: {
                type: String,
                required: true,
                trim: true
            },
            url: {
                type: String,
                required: true,
                trim: true
            }
        }
    ],

    customerName: {
        type: String,
        required: true,
        trim: true
    },
    customerEmail: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },

    razorpayOrderId: {
        type: String,
        index: true
    },
    razorpayPaymentId: {
        type: String
    },
    razorpaySignature: {
        type: String
    },

    paymentStatus: {
        Type: String,
        enum: ["pending", "paid", "failed"],
        default: "pending",
        index: true
    },

    partnerAmount: {
        type: Number,
        default: 0
    },
    adminAmount: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true
})

const Order = mongoose.model("Order", orderSchema);

export default Order;