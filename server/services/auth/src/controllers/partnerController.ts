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


const updatePartnerProfile = async (req: Request, res: Response) => {
    try {
        const sessionId = req?.cookies?.session;

        if (!sessionId) {
            return errorResponse(res, 401, false, "Unauthorized");
        }

        const session = await redis.get(`session:${sessionId}`);

        if (!session) {
            return errorResponse(res, 401, false, "Session Expired");
        }

        const sessionData = JSON.parse(session);
        const userId = sessionData.userId;

        if (!userId) {
            return errorResponse(res, 401, false, "Invalid Session");
        }

        const partner = await User.findById(userId);

        if (!partner) {
            return errorResponse(res, 404, false, "Partner not found");
        }

        const { name, newPartnerProfile, newPaymentDetails } = req.body;

        if (name !== undefined) {
            partner.name = name.trim();
        }

        if (newPartnerProfile) {

            const currentProfile = partner.partnerProfile;

            const currentSlug = currentProfile?.slug?.trim() || "";

            const newSlug = newPartnerProfile?.slug?.trim().toLowerCase();

            if (currentSlug) {

                // Partner already has the slug and slug cannot be updated
                if (newSlug && newSlug !== currentSlug.toLowerCase()) {
                    return errorResponse(res, 409, false, "Partner Profile slug cannot be updated once created");
                }

            } else {

                if (!newSlug) {
                    return errorResponse(res, 400, false, "Partner Profile slug is required");
                }

                // Check the uniqueness of the slug
                const existingPartner = await User.findOne({
                    "partnerProfile.slug": newSlug,
                    _id: {
                        $ne: partner._id
                    }
                });

                if (existingPartner) {
                    return errorResponse(res, 409, false, "This Profile slug is already taken");
                }
            }

            const currentSocialLinks = currentProfile?.socialLinks;

            // Create complete partnerProfile object
            partner.partnerProfile = {
                slug: currentSlug || newSlug || "",

                bio: newPartnerProfile?.bio?.trim()
                    ?? currentProfile?.bio
                    ?? "",

                website: newPartnerProfile?.website?.trim()
                    ?? currentProfile?.website
                    ?? "",

                socialLinks: {
                    youtube: newPartnerProfile?.socialLinks?.youtube?.trim() ?? currentSocialLinks?.youtube ?? "",
                    instagram: newPartnerProfile?.socialLinks?.instagram?.trim() ?? currentSocialLinks?.instagram ?? "",
                    facebook: newPartnerProfile?.socialLinks?.facebook?.trim() ?? currentSocialLinks?.facebook ?? "",
                    twitter: newPartnerProfile?.socialLinks?.twitter?.trim() ?? currentSocialLinks?.twitter ?? "",
                    linkedin: newPartnerProfile?.socialLinks?.linkedin?.trim() ?? currentSocialLinks?.linkedin ?? "",
                    github: newPartnerProfile?.socialLinks?.github?.trim() ?? currentSocialLinks?.github ?? "",
                },



            };
        }

        if (newPaymentDetails) {
            const currentPaymentDetails = partner.paymentDetails;

            partner.paymentDetails = {
                method: newPaymentDetails?.method?.trim() ?? currentPaymentDetails?.method ?? "upi",
                upiId: newPaymentDetails?.upiId?.trim() ?? currentPaymentDetails?.upiId ?? "",
                accountHolderName: newPaymentDetails?.accountHolderName?.trim() ?? currentPaymentDetails?.accountHolderName?.trim() ?? "",
                accountNumber: newPaymentDetails?.accountNumber?.trim() ?? currentPaymentDetails?.accountNumber?.trim() ?? "",
                ifscCode: newPaymentDetails?.ifscCode?.trim() ?? currentPaymentDetails?.ifscCode?.trim() ?? "",
            };
        }

        await partner.save();

        const updatedSession = {
            userId: partner._id,
            name: partner.name,
            email: partner.email,
            role: partner.role
        }

        await redis.set(`session:${sessionId}`, JSON.stringify(updatedSession), "EX", 7 * 24 * 60 * 60);

        const updatedPartner = partner.toObject();

        await redis.set(`partner:${partner._id}`, JSON.stringify(updatedPartner));

        await redis.del("public: partners");

        return successResponse(res, 200, true, "Partner profile updated successfully", updatedPartner);

    } catch (error: any) {
        if (error.code === 11000) {
            return errorResponse(res, 409, false, "This Profile slug is already taken");
        }
        return errorResponse(res, 500, false, `Failed to update partner profile ${error}`);
    }
};


const getAllPublicPartner = async (req: Request, res: Response) => {
    try {

        const cachedPartners = await redis.get("public: partners");

        if (cachedPartners) {
            const partners = JSON.parse(cachedPartners);
            return successResponse(res, 200, true, "Public partners fetched successfully from redis", partners);
        }

        const partners = await User.find({
            role: "partner",
            "partnerProfile.slug": { $exists: true, $ne: "" }
        })

        await redis.set("public: partners", JSON.stringify(partners), "EX", 1 * 60 * 60);

        return successResponse(res, 200, true, "Public partners fetched successfully from mongoDb", partners);
    } catch (error) {
        return errorResponse(res, 500, false, `Failed to fetch public partners ${error}`);
    }
}

const updatePatnerSales = async (req: Request, res: Response) => {
    try {
        const { partnerId, amount } = req.body;

        if (!partnerId || amount === undefined || amount === null) {
            return errorResponse(res, 400, false, "partnerId and amount is required")
        }

        const partner = await User.findOne({
            _id: partnerId,
            role: "partner"
        });

        if (!partner) {
            return errorResponse(res, 404, false, "Partner not found")
        }

        const partnerAmount = Number(amount) * 0.95;

        partner.totalSales = partner.totalSales + 1;

        partner.totalRevenue = partner.totalRevenue + partnerAmount;

        await partner.save();

        await redis.del("public: partners");

        await redis.del(`partner:${partnerId}`);

        const data = {
            totolSales: partner.totalSales,
            totalRevenue: partner.totalRevenue
        }

        return successResponse(res, 200, true, "Partner Sales Updated", data);


    } catch (error) {
        return errorResponse(res, 500, false, `Failed to update partner sales ${error}`)
    }
}





export {
    getPartner,
    updatePartnerProfile,
    getAllPublicPartner,
    updatePatnerSales
}