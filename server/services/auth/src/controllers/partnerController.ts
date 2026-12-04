import { Request, Response } from "express";
import { successResponse, errorResponse } from "../../../../shared/src/utils/helperFunction.js";
import redis from "../../../../shared/src/redis/redis.js"
import User from "../models/User.js";

//get the partner details
const getPartner = async (req: Request, res: Response) => {
    try {
        const sessionId = req?.cookies?.session;

        if (!sessionId) {
            return errorResponse(res, 401, false, "Unathorized")
        }

        const session = await redis.get(`session:${sessionId}`);

        if (!session) {
            return errorResponse(res, 401, false, "Session Expired")
        };

        const sessionData = JSON.parse(session);

        const userId = sessionData.userId;

        if (!userId) {
            return errorResponse(res, 401, false, "Invalid Session")
        }

        //serach in the redis search
        const cachedPartner = await redis.get(`partner:${userId}`);

        if (cachedPartner) {

            const partner = JSON.parse(cachedPartner);

            return successResponse(res, 200, true, "Partner found Successfully from redis", partner);
        }

        //search in the mongodb
        const partner = await User.findById({
            _id: userId
        });

        if (!partner) {
            return errorResponse(res, 404, false, "Partner not found")
        }

        //set this partner in the redis
        await redis.set(`partner:${userId}`, JSON.stringify(partner), "EX", 7 * 24 * 60 * 60);

        return successResponse(res, 200, true, "Partner found Successfully from mongodb", partner);

    } catch (error) {
        return errorResponse(res, 500, false, `Failed to fetch patner profile ${error}`)
    }
}

export {
    getPartner
}