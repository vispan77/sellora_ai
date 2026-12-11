import express from "express";
const productRouter = express.Router();


//import the cpntroller
import { createProduct } from "../controllers/productControllers.js"


//mount
productRouter.post("/create", createProduct)


//expor 
export default productRouter;