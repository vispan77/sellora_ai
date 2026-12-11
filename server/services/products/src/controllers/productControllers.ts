import { errorResponse, successResponse } from "../../../../shared/src/utils/helperFunction.js"
import { Request, Response } from "express";
import Product from "../models/products.js";



const createProduct = async (req: Request, res: Response) => {
    try {
        const partnerId = req.headers["x-user-id"] as string;

        if (!partnerId) {
            return errorResponse(res, 401, false, "Unauthorized")
        }

        const { title, slug, description, type, price, links, status } = req.body || {};

        if (!slug || !slug.trim()) {
            return errorResponse(res, 400, false, "Product Slug is required")
        }

        const cleanSlug = slug.trim().toLowerCase();

        const existingSlug = await Product.findOne({
            slug: cleanSlug
        })

        if (existingSlug) {
            return errorResponse(res, 400, false, "Product Slug already exists")
        }

        const product = await Product.create({
            partnerId,
            title: title.trim(),
            slug: cleanSlug,
            description: description?.trim(),
            type,
            price,
            links,
            status: status || "draft"
        })

        return successResponse(res, 201, true, "Product created successfully", product)


    } catch (error: any) {
        if (error.status === 11000) {
            return errorResponse(res, 409, false, "Product Slug already exists")
        }
        return errorResponse(res, 500, false, `Failed to create product ${error}`)
    }
}

export {
    createProduct
}