"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const config_1 = __importDefault(require("./app/config"));
const nodemailer_1 = require("./app/lib/nodemailer");
const prisma_1 = require("./app/lib/prisma");
const redis_1 = require("./app/lib/redis");
const seed_1 = require("./app/utils/seed");
const PORT = Number(config_1.default.port) || 5000;
const main = async () => {
    try {
        await prisma_1.prisma.$connect();
        console.log("Connected to PostgreSQL via Prisma");
        await redis_1.redisClient.connect().then(() => console.log("Connected to Redis"), (err) => {
            console.warn("Could not connect to Redis (server will still start):", err.message);
        });
        try {
            await nodemailer_1.transporter.verify();
            console.log("Nodemailer SMTP connection verified");
        }
        catch (mailError) {
            console.warn("Nodemailer could not verify SMTP connection (emails will fail until fixed):", mailError.message);
        }
        await (0, seed_1.seedSuperAdmin)();
        app_1.default.listen(PORT, () => {
            console.log(`Emergency Ambulance Dispatch API running on port ${PORT}`);
        });
    }
    catch (error) {
        console.error("Failed to start server:", error);
        await prisma_1.prisma.$disconnect();
        process.exit(1);
    }
};
main();
//# sourceMappingURL=server.js.map