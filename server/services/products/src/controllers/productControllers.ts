import { errorResponse, successResponse } from "../../../../shared/src/utils/helperFunction.js"
import { Request, Response } from "express";
import Product from "../models/products.js";
import redis from "../../../../shared/src/redis/redis.js"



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
        });

        await redis.del(`products: ${partnerId}`);

        if (product.status === "published") {
            await redis.del(`public: products`);
        }

        return successResponse(res, 201, true, "Product created successfully", product)


    } catch (error: any) {
        if (error.status === 11000) {
            return errorResponse(res, 409, false, "Product Slug already exists")
        }
        return errorResponse(res, 500, false, `Failed to create product ${error}`)
    }
}


const getAllPartnerProducts = async (req: Request, res: Response) => {
    try {
        const partnerId = req.headers["x-user-id"] as string;

        if (!partnerId) {
            return errorResponse(res, 401, false, "Unauthorized")
        }

        const chachedProducts = await redis.get(`products: ${partnerId}`);

        if (chachedProducts) {
            const parsedProducts = JSON.parse(chachedProducts);
            return successResponse(res, 200, true, "Products fetched successfully from redis", parsedProducts);
        }


        const products = await Product.find({
            partnerId: partnerId
        })

        await redis.set(`products: ${partnerId}`, JSON.stringify(products), "EX", 2 * 60 * 60);


        return successResponse(res, 200, true, "Products fetched successfully", products);

    } catch (error) {
        return errorResponse(res, 500, false, `Failed to fetched partner product ${error}`)
    }
}

const updateProduct = async (req: Request, res: Response) => {
    try {
        const partnerId = req.headers["x-user-id"] as string;

        if (!partnerId) {
            return errorResponse(res, 401, false, "Unauthorized")
        }

        const { productId } = req.params || {};

        const product = await Product.findOne({
            _id: productId,
            partnerId: partnerId
        })

        if (!product) {
            return errorResponse(res, 404, false, "Product not found")
        }

        const { title, description, type, price, status, links } = req.body || {};

        product.title = title ?? product.title;
        product.description = description ?? product.description;
        product.type = type ?? product.type;
        product.price = price ?? product.price;
        product.status = status ?? product.status;
        product.links = links ?? product.links;

        await product.save();

        await redis.del(`products: ${partnerId}`);

        if (product.status === "published") {
            await redis.del(`public: products`);
        }

        return successResponse(res, 200, true, "Product updated successfully", product);

    } catch (error) {
        return errorResponse(res, 500, false, `Failed to update product ${error}`)
    }
}

const deleteProduct = async (req: Request, res: Response) => {
    try {
        const partnerId = req.headers["x-user-id"] as string;

        if (!partnerId) {
            return errorResponse(res, 401, false, "Unauthorized")
        }

        const { productId } = req.params || {};

        const product = await Product.findOneAndDelete({
            _id: productId,
            partnerId: partnerId
        })

        if (!product) {
            return errorResponse(res, 404, false, "Product not found")
        }

        await redis.del(`products: ${partnerId}`);

        await redis.del(`public: products`);


        return successResponse(res, 200, true, "Product deleted successfully");

    } catch (error) {
        return errorResponse(res, 500, false, `Failed to delete product ${error}`)
    }
}



const getAllPublicProducts = async (req: Request, res: Response) => {
    try {

        const cachedProducts = await redis.get(`public: products`);

        if (cachedProducts) {
            const parsedProducts = JSON.parse(cachedProducts);
            return successResponse(res, 200, true, "Public products fetched successfully from redis", parsedProducts);
        }

        const products = await Product.find({
            status: "published"
        }).sort({ createdAt: -1 });

        await redis.set(`public: products`, JSON.stringify(products), "EX", 1 * 60 * 60);

        return successResponse(res, 200, true, "Public products fetched successfully from mongoDB", products);
    } catch (error) {
        return errorResponse(res, 500, false, `Failed to fetch public products ${error}`)
    }
}


const updateProductSale = async (req: Request, res: Response) => {
    try {
        const { productId, amount } = req.body || {};

        if (!productId || !amount) {
            return errorResponse(res, 400, false, "ProductId and amount are required")
        }

        const product = await Product.findById(productId);

        if (!product) {
            return errorResponse(res, 404, false, "Product not found")
        }

        const partnerRevenue = amount * 0.95;

        product.totalSales = product.totalSales + 1;
        product.totalRevenue = product.totalRevenue + partnerRevenue;

        await product.save();

        await redis.del(`products: ${product.partnerId}`);

        await redis.del(`public: products`);

        return successResponse(res, 200, true, "Product sale updated successfully", product);

    } catch (error) {
        return errorResponse(res, 500, false, `Failed to update product sale ${error}`)
    }
}

const handleDownload = async (req: Request, res: Response) => {
    try {
        const { url } = req.body || {};

        if (!url) {
            return errorResponse(res, 400, false, "Url is required")
        }

        const response = await fetch(url);

        if (!response.ok) {
            return errorResponse(res, 400, false, "Failed to fetch the file")
        }

        // Set the appropriate headers for file download
        const contentType = response.headers.get("content-type") || "application/octet-stream";

        // Get the content length from the response headers
        const contentLength = response.headers.get("content-length") || "0";

        // Set the headers for the response
        res.setHeader("Content-Type", contentType);

        if (contentLength) {
            res.setHeader("Content-Length", contentLength);
        }

        // Set the Content-Disposition header to indicate a file attachment with a default filename
        res.setHeader("Content-Disposition", `attachment; filename="product"`);

        if (!response.body) {
            return errorResponse(res, 500, false, "Failed to read the file stream or the file is empty")
        }

        // Stream the file content to the client
        for await (const chunk of response.body as any) {
            res.write(chunk);
        }

        res.end();

    } catch (error) {
        console.error("Error in handleDownload:", error);

        if (!res.headersSent) {
            return errorResponse(res, 500, false, `Failed to download the file ${error}`)
        }

        res.end();
    }
}

export {
    createProduct,
    getAllPartnerProducts,
    updateProduct,
    deleteProduct,
    getAllPublicProducts,
    updateProductSale,
    handleDownload
}