

//declaration module for the redis type
declare module "*redis.js"{
    redis: any

    export default redis
}


//declareation module for the helperfunction type
declare module "*helperFunction.js"{

    import type {Response} from "express"
    
    function successResponse<T>(res: Response, status: number, success: boolean, message: string, data?: T): Response
    function errorResponse(res: Response, status: number, success: boolean, message: string): Response

    export { successResponse, errorResponse }
}