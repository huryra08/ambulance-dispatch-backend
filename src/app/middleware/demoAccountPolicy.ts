import type { NextFunction, Request, Response } from "express";
import httpStatus from "http-status";
import { Role } from "../../../prisma/generated/prisma/enums";
import { prisma } from "../lib/prisma";
import { AppError } from "../utils/AppError";
import { catchAsync } from "../utils/catchAsync";
import type { RequestUser } from "./checkAuth";

export const DEMO_EMAIL_SUFFIX = "@ambulance.app";
export const DEMO_READ_ONLY_MESSAGE = "Demo accounts are read-only";
export const demoEmailFilter = {
	endsWith: DEMO_EMAIL_SUFFIX,
	mode: "insensitive",
} as const;

export const isDemoEmail = (email: string) =>
	email.toLowerCase().endsWith(DEMO_EMAIL_SUFFIX);

const isDemoAdmin = (user: RequestUser) =>
	user.isDemo && user.role === Role.ADMIN;

const rejectDemoWrite = () => {
	throw new AppError(httpStatus.FORBIDDEN, DEMO_READ_ONLY_MESSAGE);
};

const getRouteParam = (value: string | string[] | undefined) =>
	Array.isArray(value) ? value[0] : value;

const isDemoDriver = async (driverId: string) => {
	const driver = await prisma.driverProfile.findUnique({
		where: { id: driverId },
		select: { user: { select: { email: true } } },
	});
	return Boolean(driver && isDemoEmail(driver.user.email));
};

const isDemoRequest = async (requestId: string) => {
	const request = await prisma.emergencyRequest.findUnique({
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
	return Boolean(
		request &&
			isDemoEmail(request.caller.email) &&
			(!request.driver || isDemoEmail(request.driver.user.email)) &&
			(!request.ambulance ||
				(request.ambulance.driver &&
					isDemoEmail(request.ambulance.driver.user.email))),
	);
};

const canDemoAdminWrite = async (req: Request, user: RequestUser) => {
	const routePath = String(req.route?.path ?? "");

	if (
		req.method === "POST" &&
		req.baseUrl.endsWith("/drivers") &&
		routePath === "/" &&
		typeof req.body?.email === "string" &&
		isDemoEmail(req.body.email)
	) {
		return true;
	}

	if (
		req.method === "POST" &&
		req.baseUrl.endsWith("/ambulances") &&
		routePath === "/" &&
		typeof req.body?.driverId === "string" &&
		(await isDemoDriver(req.body.driverId))
	) {
		return true;
	}

	const userId = getRouteParam(req.params.userId);
	if (userId && userId !== user.userId) {
		const target = await prisma.user.findUnique({
			where: { id: userId },
			select: { email: true },
		});
		if (target && isDemoEmail(target.email)) return true;
	}

	const driverId = getRouteParam(req.params.driverId);
	if (driverId && (await isDemoDriver(driverId))) return true;

	const requestId = getRouteParam(req.params.requestId);
	if (requestId && (await isDemoRequest(requestId))) {
		if (routePath.includes("assign")) {
			return (
				typeof req.body?.ambulanceId === "string" &&
				(await prisma.ambulance.findFirst({
					where: {
						id: req.body.ambulanceId,
						driver: { is: { user: { is: { email: demoEmailFilter } } } },
					},
					select: { id: true },
				})) !== null
			);
		}
		return true;
	}

	const ambulanceId = getRouteParam(req.params.ambulanceId);
	if (ambulanceId) {
		const ambulance = await prisma.ambulance.findUnique({
			where: { id: ambulanceId },
			select: { driverId: true },
		});
		if (
			ambulance?.driverId &&
			(await isDemoDriver(ambulance.driverId)) &&
			(req.body?.driverId === undefined ||
				req.body.driverId === null ||
				(typeof req.body.driverId === "string" &&
					(await isDemoDriver(req.body.driverId))))
		) {
			return true;
		}
	}

	return false;
};

const redactRealUserFields = (value: unknown): unknown => {
	if (Array.isArray(value)) {
		return value.map(redactRealUserFields);
	}
	if (
		!value ||
		typeof value !== "object" ||
		Object.getPrototypeOf(value) !== Object.prototype
	) {
		return value;
	}

	const record = value as Record<string, unknown>;
	for (const [key, nestedValue] of Object.entries(record)) {
		record[key] = redactRealUserFields(nestedValue);
	}

	if (typeof record.email === "string" && !isDemoEmail(record.email)) {
		delete record.name;
		delete record.email;
		delete record.phone;
	}
	if (
		typeof record.payerEmail === "string" &&
		!isDemoEmail(record.payerEmail)
	) {
		delete record.payerName;
		delete record.payerEmail;
		delete record.payerPhone;
	}

	return record;
};

export const demoAccountPolicy = catchAsync(
	async (req: Request, res: Response, next: NextFunction) => {
		const user = req.user;

		if (
			req.baseUrl.endsWith("/auth") &&
			["/forgot-password", "/reset-password"].includes(req.path) &&
			typeof req.body?.email === "string" &&
			isDemoEmail(req.body.email)
		) {
			rejectDemoWrite();
		}

		if (!user) {
			next();
			return;
		}

		const isDemoCredentialChange =
			user?.isDemo &&
			(req.path === "/change-password" ||
				(req.baseUrl.endsWith("/users") &&
					req.path === "/me" &&
					Object.hasOwn(req.body ?? {}, "email")));
		if (isDemoCredentialChange) {
			rejectDemoWrite();
		}

		if (isDemoAdmin(user)) {
			const originalJson = res.json.bind(res);
			res.json = ((body: unknown) =>
				originalJson(redactRealUserFields(body))) as Response["json"];

			if (!["GET", "HEAD", "OPTIONS"].includes(req.method)) {
				if (!(await canDemoAdminWrite(req, user))) {
					rejectDemoWrite();
				}
			}
		}

		next();
	},
);
