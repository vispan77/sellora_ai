import express from "express";
const partnerRouter = express.Router();


//import the controller
import { getPartner, updatePartnerProfile, getAllPublicPartner } from "../controllers/partnerController.js";




//mapp the routes
partnerRouter.get("/get", getPartner);
partnerRouter.patch("/update", updatePartnerProfile);
partnerRouter.get("/all", getAllPublicPartner);


//export the authrouter
export default partnerRouter;