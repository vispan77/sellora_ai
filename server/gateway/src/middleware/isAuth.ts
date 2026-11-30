import { Request, Response, NextFunction } from "express";
import { errorResponse } from "../../../shared/src/utils/helperFunction.js";
import redis from "../../../shared/src/redis/redis.js"

interface IUserSession {
    userId: string,
    name: string,
    email: string,
    role: string
}

//declare the user in the request
declare global {
    namespace Express {
        interface Request {
            user: IUserSession
        }
    }
}


const isAuth = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const sessionId = req?.cookies?.session;

        if (!sessionId) {
            return errorResponse(res, 401, false, "SessionId is Missing")
        }

        const session = await redis.get(`session: ${sessionId}`);

        if (!session) {
            return errorResponse(res, 401, false, "Session not found or expired")
        }

        req.user = JSON.parse(session) as IUserSession

        next();

    } catch (error) {
        return errorResponse(res, 500, false, `isAuth error ${error}`)
    }
}

export default isAuth;
