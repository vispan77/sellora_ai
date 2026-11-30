//helper for the js extension 
const successResponse = (res, status, success, message, data) => {
    return res.status(status).json({
        status,
        success,
        data,
        message,
    });
};

const errorResponse = (res, status, success, message) => {
    return res.status(status).json({
        status,
        success,
        message,
    });
};

export { successResponse, errorResponse };





//helper function for the ts extension
// import { Response } from "express";

// const successResponse = <T>(res: Response, status: number, success: boolean, message: string, data?: T) => {
//   return res.status(status).json({
//     status,
//     success,
//     data,
//     message,
//   });
// };

// const errorResponse = (res: Response, status: number, success: boolean, message: string) => {
//   return res.status(status).json({
//     status,
//     success,
//     message,
//   });
// };

// export { successResponse, errorResponse };