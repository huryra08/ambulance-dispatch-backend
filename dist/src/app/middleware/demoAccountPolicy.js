"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.demoAccountPolicy = exports.isDemoEmail = exports.demoEmailFilter = exports.DEMO_READ_ONLY_MESSAGE = exports.DEMO_EMAIL_SUFFIX = void 0;
const http_status_1 = __importDefault(require("http-status"));
const enums_1 = require("../../../prisma/generated/prisma/enums");
const prisma_1 = require("../lib/prisma");
const AppError_1 = require("../utils/AppError");
const catchAsync_1 = require("../utils/catchAsync");
exports.DEMO_EMAIL_SUFFIX = "@ambulance.app";
exports.DEMO_READ_ONLY_MESSAGE = "Demo accounts are read-only";
exports.demoEmailFilter = {
    endsWith: exports.DEMO_EMAIL_SUFFIX,
    mode: "insensitive",
};
const isDemoEmail = (email) => email.toLowerCase().endsWith(exports.DEMO_EMAIL_SUFFIX);
exports.isDemoEmail = isDemoEmail;
const isDemoAdmin = (user) => user.isDemo && user.role === enums_1.Role.ADMIN;
const rejectDemoWrite = () => {
    throw new AppError_1.AppError(http_status_1.default.FORBIDDEN, exports.DEMO_READ_ONLY_MESSAGE);
};
const getRouteParam = (value) => Array.isArray(value) ? value[0] : value;
const isDemoDriver = async (driverId) => {
    const driver = await prisma_1.prisma.driverProfile.findUnique({
        where: { id: driverId },
        select: { user: { select: { email: true } } },
    });
    return Boolean(driver && (0, exports.isDemoEmail)(driver.user.email));
};
const isDemoRequest = async (requestId) => {
    const request = await prisma_1.prisma.emergencyRequest.findUnique({
        where: { id: requestId },
        select: {
            caller: { select: { email: true } },
            driver: { select: { user: { select: { email: true } } } },
            ambulance: {
                select: {
                    driver: { select: { user: { select: { email: true } } } },
                },
            },
        },
    });
    return Boolean(request &&
        (0, exports.isDemoEmail)(request.caller.email) &&
        (!request.driver || (0, exports.isDemoEmail)(request.driver.user.email)) &&
        (!request.ambulance ||
            (request.ambulance.driver &&
                (0, exports.isDemoEmail)(request.ambulance.driver.user.email))));
};
const canDemoAdminWrite = async (req, user) => {
    const routePath = String(req.route?.path ?? "");
    if (req.method === "POST" &&
        req.baseUrl.endsWith("/drivers") &&
        routePath === "/" &&
        typeof req.body?.email === "string" &&
        (0, exports.isDemoEmail)(req.body.email)) {
        return true;
    }
    if (req.method === "POST" &&
        req.baseUrl.endsWith("/ambulances") &&
        routePath === "/" &&
        typeof req.body?.driverId === "string" &&
        (await isDemoDriver(req.body.driverId))) {
        return true;
    }
    const userId = getRouteParam(req.params.userId);
    if (userId && userId !== user.userId) {
        const target = await prisma_1.prisma.user.findUnique({
            where: { id: userId },
            select: { email: true },
        });
        if (target && (0, exports.isDemoEmail)(target.email))
            return true;
    }
    const driverId = getRouteParam(req.params.driverId);
    if (driverId && (await isDemoDriver(driverId)))
        return true;
    const requestId = getRouteParam(req.params.requestId);
    if (requestId && (await isDemoRequest(requestId))) {
        if (routePath.includes("assign")) {
            return (typeof req.body?.ambulanceId === "string" &&
                (await prisma_1.prisma.ambulance.findFirst({
                    where: {
                        id: req.body.ambulanceId,
                        driver: { is: { user: { is: { email: exports.demoEmailFilter } } } },
                    },
                    select: { id: true },
                })) !== null);
        }
        return true;
    }
    const ambulanceId = getRouteParam(req.params.ambulanceId);
    if (ambulanceId) {
        const ambulance = await prisma_1.prisma.ambulance.findUnique({
            where: { id: ambulanceId },
            select: { driverId: true },
        });
        if (ambulance?.driverId &&
            (await isDemoDriver(ambulance.driverId)) &&
            (req.body?.driverId === undefined ||
                req.body.driverId === null ||
                (typeof req.body.driverId === "string" &&
                    (await isDemoDriver(req.body.driverId))))) {
            return true;
        }
    }
    return false;
};
const redactRealUserFields = (value) => {
    if (Array.isArray(value)) {
        return value.map(redactRealUserFields);
    }
    if (!value ||
        typeof value !== "object" ||
        Object.getPrototypeOf(value) !== Object.prototype) {
        return value;
    }
    const record = value;
    for (const [key, nestedValue] of Object.entries(record)) {
        record[key] = redactRealUserFields(nestedValue);
    }
    if (typeof record.email === "string" && !(0, exports.isDemoEmail)(record.email)) {
        delete record.name;
        delete record.email;
        delete record.phone;
    }
    if (typeof record.payerEmail === "string" &&
        !(0, exports.isDemoEmail)(record.payerEmail)) {
        delete record.payerName;
        delete record.payerEmail;
        delete record.payerPhone;
    }
    return record;
};
exports.demoAccountPolicy = (0, catchAsync_1.catchAsync)(async (req, res, next) => {
    const user = req.user;
    if (req.baseUrl.endsWith("/auth") &&
        ["/forgot-password", "/reset-password"].includes(req.path) &&
        typeof req.body?.email === "string" &&
        (0, exports.isDemoEmail)(req.body.email)) {
        rejectDemoWrite();
    }
    if (!user) {
        next();
        return;
    }
    const isDemoCredentialChange = user?.isDemo &&
        (req.path === "/change-password" ||
            (req.baseUrl.endsWith("/users") &&
                req.path === "/me" &&
                Object.hasOwn(req.body ?? {}, "email")));
    if (isDemoCredentialChange) {
        rejectDemoWrite();
    }
    if (isDemoAdmin(user)) {
        const originalJson = res.json.bind(res);
        res.json = ((body) => originalJson(redactRealUserFields(body)));
        if (!["GET", "HEAD", "OPTIONS"].includes(req.method)) {
            if (!(await canDemoAdminWrite(req, user))) {
                rejectDemoWrite();
            }
        }
    }
    next();
});
//# sourceMappingURL=demoAccountPolicy.js.map