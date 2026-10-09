"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.cloudinary = exports.extractPublicIdFromUrl = exports.deleteFromCloudinary = exports.uploadBufferToCloudinary = void 0;
const cloudinary_1 = require("cloudinary");
Object.defineProperty(exports, "cloudinary", { enumerable: true, get: function () { return cloudinary_1.v2; } });
const config_1 = __importDefault(require("../config"));
cloudinary_1.v2.config({
    cloud_name: config_1.default.cloudinary_cloude_name,
    api_key: config_1.default.cloudinary_cloude_key,
    api_secret: config_1.default.cloudinary_cloude_secret,
    secure: true,
});
const uploadBufferToCloudinary = (buffer, options) => {
    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary_1.v2.uploader.upload_stream({
            folder: options.folder,
            public_id: options.publicId,
            resource_type: "image",
            overwrite: true,
        }, (error, result) => {
            if (error || !result) {
                return reject(error || new Error("Cloudinary upload failed"));
            }
            resolve(result);
        });
        uploadStream.end(buffer);
    });
};
exports.uploadBufferToCloudinary = uploadBufferToCloudinary;
const deleteFromCloudinary = async (publicId) => {
    try {
        await cloudinary_1.v2.uploader.destroy(publicId, { resource_type: "image" });
    }
    catch (error) {
        console.error("Failed to delete old Cloudinary asset:", error);
    }
};
exports.deleteFromCloudinary = deleteFromCloudinary;
const extractPublicIdFromUrl = (secureUrl) => {
    try {
        const afterUpload = secureUrl.split("/upload/")[1];
        if (!afterUpload)
            return null;
        const withoutVersion = afterUpload.replace(/^v\d+\//, "");
        const withoutExtension = withoutVersion.replace(/\.[^/.]+$/, "");
        return withoutExtension;
    }
    catch {
        return null;
    }
};
exports.extractPublicIdFromUrl = extractPublicIdFromUrl;
//# sourceMappingURL=cloudinary.js.map