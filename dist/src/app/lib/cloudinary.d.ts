import { v2 as cloudinary, type UploadApiResponse } from "cloudinary";
export declare const uploadBufferToCloudinary: (buffer: Buffer, options: {
    folder: string;
    publicId?: string;
}) => Promise<UploadApiResponse>;
export declare const deleteFromCloudinary: (publicId: string) => Promise<void>;
export declare const extractPublicIdFromUrl: (secureUrl: string) => string | null;
export { cloudinary };
//# sourceMappingURL=cloudinary.d.ts.map