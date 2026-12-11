import proxy from "express-http-proxy"
import { Request } from "express";


const proxyWithHeaders = (serviceUrl: string) => {
    return proxy(serviceUrl, {

        proxyReqOptDecorator: (proxyReqOpts, srcReq: Request) => {

            if (srcReq.user) {
                proxyReqOpts.headers = {
                    ...proxyReqOpts.headers,
                    "x-user-id": srcReq.user.userId.toString()
                }
            }

            return proxyReqOpts;
        },
    })
}

export default proxyWithHeaders