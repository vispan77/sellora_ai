import {Request, Response} from "express"
import { successResponse, errorResponse } from "../../../shared/src/utils/helperFunction.js"

const getCurrentUser = async(req: Request, res: Response) => {
    try{
        const user = req.user;

        return successResponse(res, 200, true, "fetched currect user successfully", user);
        
    }catch(error){
        return errorResponse(res, 500, false, "getCurrentUser failed or Authentication failed")
    }
}

export default getCurrentUser;