import type { IQuery } from "../../interfaces";
import { Prisma } from "../../../../prisma/generated/prisma/client";
declare const createHospital: (payload: Prisma.HospitalCreateInput, adminId: string) => Promise<{
    id: string;
    name: string;
    address: string;
    lat: number;
    lng: number;
    contactNumber: string;
    hasEmergencyUnit: boolean;
    bedCapacity: number;
    isActive: boolean;
    isDeleted: boolean;
    deletedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
}>;
declare const getAllHospitals: (query: IQuery, activeOnly?: boolean, isDemo?: boolean) => Promise<{
    data: {
        id: string;
        name: string;
        address: string;
        lat: number;
        lng: number;
        contactNumber: string;
        hasEmergencyUnit: boolean;
        bedCapacity: number;
        isActive: boolean;
        isDeleted: boolean;
        deletedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }[];
    meta: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}>;
declare const getSingleHospital: (id: string, isDemo?: boolean) => Promise<{
    id: string;
    name: string;
    address: string;
    lat: number;
    lng: number;
    contactNumber: string;
    hasEmergencyUnit: boolean;
    bedCapacity: number;
    isActive: boolean;
    isDeleted: boolean;
    deletedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
}>;
declare const updateHospital: (id: string, payload: Prisma.HospitalUpdateInput) => Promise<{
    id: string;
    name: string;
    address: string;
    lat: number;
    lng: number;
    contactNumber: string;
    hasEmergencyUnit: boolean;
    bedCapacity: number;
    isActive: boolean;
    isDeleted: boolean;
    deletedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
}>;
declare const softDeleteHospital: (id: string, adminId: string) => Promise<{
    id: string;
    name: string;
    address: string;
    lat: number;
    lng: number;
    contactNumber: string;
    hasEmergencyUnit: boolean;
    bedCapacity: number;
    isActive: boolean;
    isDeleted: boolean;
    deletedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
}>;
export declare const HospitalService: {
    createHospital: typeof createHospital;
    getAllHospitals: typeof getAllHospitals;
    getSingleHospital: typeof getSingleHospital;
    updateHospital: typeof updateHospital;
    softDeleteHospital: typeof softDeleteHospital;
};
export {};
//# sourceMappingURL=hospital.service.d.ts.map