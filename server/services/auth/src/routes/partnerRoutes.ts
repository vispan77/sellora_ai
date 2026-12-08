import express from "express";
const partnerRouter = express.Router();


//import the controller
import { getPartner, updatePartnerProfile } from "../controllers/partnerController.js";




//mapp the routes
partnerRouter.get("/get", getPartner);
partnerRouter.patch("/update", updatePartnerProfile);


//export the authrouter
export default partnerRouter;