import express from "express";
const partnerRouter = express.Router();


//import the controller
import { getPartner } from "../controllers/partnerController.js";




//mapp the routes
partnerRouter.get("/get", getPartner)


//export the authrouter
export default partnerRouter;