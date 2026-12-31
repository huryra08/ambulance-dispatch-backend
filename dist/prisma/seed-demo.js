"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const prisma_1 = require("../src/app/lib/prisma");
// Adjust this path to wherever your Prisma client instance lives.
//import { prisma } from "../src/lib/prisma";
const DEMO_PASSWORD = "Demo@12345";
async function main() {
    // Use the same salt rounds as your register service.
    const hash = await bcryptjs_1.default.hash(DEMO_PASSWORD, 10);
    const base = {
        password: hash,
        emailVerified: true,
        needPasswordChange: false,
        status: "ACTIVE",
        authProvider: "CREDENTIAL",
    };
    await prisma_1.prisma.user.upsert({
        where: { email: "demo.user@ambulance.app" },
        update: { ...base },
        create: {
            ...base,
            name: "Demo User",
            email: "demo.user@ambulance.app",
            phone: "01700000001",
            role: "USER",
        },
    });
    await prisma_1.prisma.user.upsert({
        where: { email: "demo.admin@ambulance.app" },
        update: { ...base },
        create: {
            ...base,
            name: "Demo Admin",
            email: "demo.admin@ambulance.app",
            phone: "01700000002",
            role: "ADMIN",
        },
    });
    const driverUser = await prisma_1.prisma.user.upsert({
        where: { email: "demo.driver@ambulance.app" },
        update: { ...base },
        create: {
            ...base,
            name: "Demo Driver",
            email: "demo.driver@ambulance.app",
            phone: "01700000003",
            role: "DRIVER",
        },
    });
    const driverProfile = await prisma_1.prisma.driverProfile.upsert({
        where: { userId: driverUser.id },
        update: {
            verificationStatus: "APPROVED",
            availability: "AVAILABLE",
        },
        create: {
            userId: driverUser.id,
            licenseNumber: "DEMO-LIC-0001",
            yearsOfExperience: 5,
            verificationStatus: "APPROVED",
            availability: "AVAILABLE",
            currentLat: 23.8103,
            currentLng: 90.4125,
            locationUpdatedAt: new Date(),
        },
    });
    let hospital = await prisma_1.prisma.hospital.findFirst({
        where: { name: "Demo General Hospital" },
    });
    if (!hospital) {
        hospital = await prisma_1.prisma.hospital.create({
            data: {
                name: "Demo General Hospital",
                address: "Dhaka, Bangladesh",
                lat: 23.7808,
                lng: 90.4073,
                contactNumber: "01700000009",
                bedCapacity: 100,
            },
        });
    }
    await prisma_1.prisma.ambulance.upsert({
        where: { plateNumber: "DHAKA-METRO-DEMO-01" },
        update: { driverId: driverProfile.id, status: "AVAILABLE" },
        create: {
            plateNumber: "DHAKA-METRO-DEMO-01",
            type: "BASIC",
            status: "AVAILABLE",
            currentLat: 23.8103,
            currentLng: 90.4125,
            locationUpdatedAt: new Date(),
            driverId: driverProfile.id,
            homeHospitalId: hospital.id,
        },
    });
    console.log("Demo accounts ready.");
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma_1.prisma.$disconnect();
});
//# sourceMappingURL=seed-demo.js.map