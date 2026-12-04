import express from "express";
const adminRouter = express.Router();


//import the controller
import getAdmin from "../controllers/adminController.js";



//mapp the routes
adminRouter.get("/", getAdmin)


//export the authrouter
export default adminRouter;