import {Request, Response} from 'express';
import { successResponse, errorResponse } from "../../../../shared/src/utils/helperFunction.js"
import User from '../models/User.js';


//get the admin detials
const getAdmin = async(req: Request, res: Response) => {
    try {
        const admin = await User.findOne({
            role: "admin",
            isActive: true
        }).select("name email").lean();

        if(!admin){
            return errorResponse(res, 400, false, `Admin not Found`)
        }

        return successResponse(res, 200, true, "Admin Found Successfully", admin)
    } catch (error) {
        return errorResponse(res, 500, false, `Failed to get admin ${error}`)
    }
}

export default getAdmin;