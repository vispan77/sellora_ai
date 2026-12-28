declare module "*redis.js" {
    redis: any

    export default redis
}

declare module "*helperFunction.js" {
    import { Response } from "express";

    function successResponse<T>(res: Response, status: number, success: boolean, message: string, data?: T): Response

    function errorResponse(res: Response, status: number, success: boolean, message: string): Response

    export { successResponse, errorResponse }
}