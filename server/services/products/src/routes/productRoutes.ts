import express from "express";
const productRouter = express.Router();


//import the cpntroller
import { createProduct, deleteProduct, getAllPartnerProducts, updateProduct } from "../controllers/productControllers.js"


//mount
productRouter.post("/create", createProduct);
productRouter.get("/all", getAllPartnerProducts);
productRouter.patch("/update/:productId", updateProduct);
productRouter.delete("/delete/:productId", deleteProduct);


//expor 
export default productRouter;