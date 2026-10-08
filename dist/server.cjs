
      import { createRequire } from 'module';
      const require = createRequire(import.meta.url);
    
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// src/app.ts
var import_cookie_parser = __toESM(require("cookie-parser"), 1);
var import_cors = __toESM(require("cors"), 1);
var import_express10 = __toESM(require("express"), 1);
var import_helmet = __toESM(require("helmet"), 1);
var import_http_status25 = __toESM(require("http-status"), 1);

// src/app/config/index.ts
var import_dotenv = __toESM(require("dotenv"), 1);
var import_path = __toESM(require("path"), 1);
import_dotenv.default.config({ path: import_path.default.join(process.cwd(), ".env") });
var env = (key, fallback) => {
  const value = process.env[key] ?? fallback ?? "";
  return value.trim();
};
var config_default = {
  node_env: env("NODE_ENV"),
  port: Number(env("PORT", "5000")) || 5e3,
  app_url: env("APP_URL"),
  frontend_url: env("FRONTEND_URL"),
  database_url: env("DATABASE_URL"),
  bcrypt_salt_rounds: env("BCRYPT_SALT_ROUNDS", "10"),
  jwt_access_secret: env("JWT_ACCESS_SECRET"),
  jwt_refresh_secret: env("JWT_REFRESH_SECRET"),
  jwt_access_expires_in: env("JWT_ACCESS_EXPIRES_IN"),
  jwt_refresh_expires_in: env("JWT_REFRESH_EXPIRES_IN"),
  google_client_id: env("GOOGLE_CLIENT_ID"),
  super_admin_name: env("SUPER_ADMIN_NAME"),
  super_admin_email: env("SUPER_ADMIN_EMAIL"),
  super_admin_password: env("SUPER_ADMIN_PASSWORD"),
  redis_host: env("REDIS_HOST"),
  redis_port: env("REDIS_PORT"),
  redis_user: env("REDIS_USER"),
  redis_password: env("REDIS_PASSWORD"),
  smtp_host: env("SMTP_HOST"),
  smtp_port: env("SMTP_PORT"),
  smtp_user: env("SMTP_USER"),
  smtp_password: env("SMTP_PASSWORD"),
  email_sender: env("EMAIL_SENDER"),
  cloudinary_cloude_name: env("CLOUDINARY_CLOUD_NAME"),
  cloudinary_cloude_key: env("CLOUDINARY_API_KEY"),
  cloudinary_cloude_secret: env("CLOUDINARY_API_SECRET"),
  bkash_base_url: env("BKASH_BASE_URL"),
  bkash_username: env("BKASH_USERNAME"),
  bkash_password: env("BKASH_PASSWORD"),
  bkash_app_key: env("BKASH_APP_KEY"),
  bkash_app_secret: env("BKASH_APP_SECRET"),
  bkash_callback_url: env("BKASH_CALLBACK_URL"),
  sslcommerz_store_id: env("SSLCOMMERZ_STORE_ID"),
  sslcommerz_sanbox_url: env("SSLCOMMERZ_SANDBOX_URL"),
  sslcommerz_store_password: env("SSLCOMMERZ_STORE_PASSWORD"),
  sslcommerz_is_live: env("SSLCOMMERZ_IS_LIVE") === "true",
  sslcommerz_success_url: env("SSLCOMMERZ_SUCCESS_URL"),
  sslcommerz_fail_url: env("SSLCOMMERZ_FAIL_URL"),
  sslcommerz_cancel_url: env("SSLCOMMERZ_CANCEL_URL"),
  sslcommerz_ipn_url: env("SSLCOMMERZ_IPN_URL")
};

// src/app/middleware/globalErrorHandler.ts
var import_http_status = __toESM(require("http-status"), 1);

// src/app/utils/AppError.ts
var AppError = class extends Error {
  statusCode;
  constructor(statusCode, message, stack = "") {
    super(message);
    this.statusCode = statusCode;
    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
};

// prisma/generated/prisma/client.ts
var path2 = __toESM(require("path"), 1);
var import_node_url = require("url");

// prisma/generated/prisma/internal/class.ts
var runtime = __toESM(require("@prisma/client/runtime/client"), 1);
var config = {
  "previewFeatures": [],
  "clientVersion": "7.10.0",
  "engineVersion": "0edf323efd1d98336f3f0a68684b56f689b900d3",
  "activeProvider": "postgresql",
  "inlineSchema": '// This is your Prisma schema file,\n// learn more about it in the docs: https://pris.ly/d/prisma-schema\n\n// Get a free hosted Postgres database in seconds: `npx create-db`\n\ngenerator client {\n  provider = "prisma-client"\n  output   = "../generated/prisma"\n}\n\ndatasource db {\n  provider = "postgresql"\n}\n\nenum Role {\n  USER\n  DRIVER\n  ADMIN\n}\n\nenum UserStatus {\n  ACTIVE\n  BLOCKED\n  DELETED\n}\n\nenum AuthProvider {\n  CREDENTIAL\n  GOOGLE\n}\n\nenum Gender {\n  MALE\n  FEMALE\n  OTHER\n}\n\nenum DriverVerificationStatus {\n  PENDING\n  APPROVED\n  REJECTED\n}\n\nenum DriverAvailability {\n  OFFLINE\n  AVAILABLE\n  ON_TRIP\n}\n\nenum AmbulanceType {\n  BASIC\n  ADVANCED_LIFE_SUPPORT\n  ICU\n  NEONATAL\n}\n\nenum AmbulanceStatus {\n  AVAILABLE\n  ON_TRIP\n  MAINTENANCE\n  OUT_OF_SERVICE\n}\n\nenum RequestPriority {\n  CRITICAL\n  HIGH\n  MEDIUM\n  LOW\n}\n\nenum RequestStatus {\n  REQUESTED\n  ASSIGNED\n  DRIVER_EN_ROUTE\n  ARRIVED_AT_PICKUP\n  PATIENT_ONBOARD\n  EN_ROUTE_TO_HOSPITAL\n  ARRIVED_AT_HOSPITAL\n  COMPLETED\n  CANCELLED\n}\n\nenum PaymentGateway {\n  BKASH\n  SSLCOMMERZ\n}\n\nenum PaymentStatus {\n  PENDING\n  PAID\n  FAILED\n  CANCELLED\n  REFUNDED\n}\n\nenum NotificationType {\n  REQUEST_CREATED\n  REQUEST_ASSIGNED\n  REQUEST_STATUS_UPDATED\n  REQUEST_CANCELLED\n  PAYMENT_RECEIVED\n  DRIVER_VERIFICATION\n  GENERAL\n}\n\nenum AuditAction {\n  CREATE\n  UPDATE\n  DELETE\n  STATUS_CHANGE\n  ASSIGN\n  LOGIN\n  PAYMENT\n}\n\nmodel User {\n  id                 String       @id @default(uuid())\n  name               String\n  email              String       @unique\n  phone              String?\n  password           String?\n  googleId           String?      @unique\n  authProvider       AuthProvider @default(CREDENTIAL)\n  emailVerified      Boolean      @default(false)\n  role               Role         @default(USER)\n  status             UserStatus   @default(ACTIVE)\n  needPasswordChange Boolean      @default(false)\n\n  isDeleted Boolean   @default(false)\n  deletedAt DateTime?\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  driver            DriverProfile?\n  emergencyRequests EmergencyRequest[] @relation("CallerRequests")\n  assignedByAdmin   EmergencyRequest[] @relation("AssignedByAdmin")\n  cancelledRequests EmergencyRequest[] @relation("CancelledByUser")\n  notifications     Notification[]\n  auditLogs         AuditLog[]\n\n  @@index([role])\n  @@index([email])\n  @@map("users")\n}\n\nmodel Notification {\n  id String @id @default(uuid())\n\n  type    NotificationType @default(GENERAL)\n  title   String\n  message String\n  isRead  Boolean          @default(false)\n  meta    Json?\n\n  userId String\n  user   User   @relation(fields: [userId], references: [id], onDelete: Cascade, onUpdate: Cascade)\n\n  createdAt DateTime @default(now())\n\n  @@index([userId, isRead])\n  @@map("notifications")\n}\n\nmodel AuditLog {\n  id String @id @default(uuid())\n\n  action     AuditAction\n  entityType String\n  entityId   String?\n  message    String\n  meta       Json?\n\n  actorId String?\n  actor   User?   @relation(fields: [actorId], references: [id], onDelete: SetNull, onUpdate: Cascade)\n\n  createdAt DateTime @default(now())\n\n  @@index([entityType, entityId])\n  @@index([actorId])\n  @@index([createdAt])\n  @@map("audit_logs")\n}\n\nmodel DriverProfile {\n  id String @id @default(uuid())\n\n  licenseNumber     String  @unique\n  licensePhoto      String?\n  yearsOfExperience Int     @default(0)\n\n  verificationStatus DriverVerificationStatus @default(PENDING)\n  rejectionReason    String?\n  reviewedById       String?\n  reviewedAt         DateTime?\n\n  availability DriverAvailability @default(OFFLINE)\n\n  currentLat        Float?\n  currentLng        Float?\n  locationUpdatedAt DateTime?\n\n  isDeleted Boolean   @default(false)\n  deletedAt DateTime?\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  userId String @unique\n  user   User   @relation(fields: [userId], references: [id], onDelete: Cascade, onUpdate: Cascade)\n\n  ambulance Ambulance?\n\n  emergencyRequests EmergencyRequest[] @relation("DriverRequests")\n\n  @@index([availability])\n  @@index([verificationStatus])\n  @@map("driver_profiles")\n}\n\nmodel Ambulance {\n  id String @id @default(uuid())\n\n  plateNumber String          @unique\n  type        AmbulanceType   @default(BASIC)\n  status      AmbulanceStatus @default(AVAILABLE)\n\n  currentLat        Float?\n  currentLng        Float?\n  locationUpdatedAt DateTime?\n\n  isDeleted Boolean   @default(false)\n  deletedAt DateTime?\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  driverId String?        @unique\n  driver   DriverProfile? @relation(fields: [driverId], references: [id], onDelete: SetNull, onUpdate: Cascade)\n\n  homeHospitalId String?\n  homeHospital   Hospital? @relation(fields: [homeHospitalId], references: [id], onDelete: SetNull, onUpdate: Cascade)\n\n  emergencyRequests EmergencyRequest[]\n\n  @@index([status])\n  @@index([type])\n  @@map("ambulances")\n}\n\nmodel Hospital {\n  id String @id @default(uuid())\n\n  name          String\n  address       String\n  lat           Float\n  lng           Float\n  contactNumber String\n\n  hasEmergencyUnit Boolean @default(true)\n  bedCapacity      Int     @default(0)\n\n  isActive  Boolean   @default(true)\n  isDeleted Boolean   @default(false)\n  deletedAt DateTime?\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  ambulances        Ambulance[]\n  emergencyRequests EmergencyRequest[]\n\n  @@index([isActive])\n  @@map("hospitals")\n}\n\nmodel EmergencyRequest {\n  id String @id @default(uuid())\n\n  callerId String\n  caller   User   @relation("CallerRequests", fields: [callerId], references: [id], onDelete: Cascade, onUpdate: Cascade)\n\n  patientName   String\n  patientPhone  String\n  patientAge    Int?\n  patientGender Gender?\n  notes         String?\n\n  pickupAddress String\n  pickupLat     Float\n  pickupLng     Float\n\n  priority RequestPriority @default(MEDIUM)\n  status   RequestStatus   @default(REQUESTED)\n\n  ambulanceId String?\n  ambulance   Ambulance? @relation(fields: [ambulanceId], references: [id], onDelete: SetNull, onUpdate: Cascade)\n\n  driverId String?\n  driver   DriverProfile? @relation("DriverRequests", fields: [driverId], references: [id], onDelete: SetNull, onUpdate: Cascade)\n\n  assignedById String?\n  assignedBy   User?     @relation("AssignedByAdmin", fields: [assignedById], references: [id], onDelete: SetNull, onUpdate: Cascade)\n  assignedAt   DateTime?\n\n  hospitalId String?\n  hospital   Hospital? @relation(fields: [hospitalId], references: [id], onDelete: SetNull, onUpdate: Cascade)\n\n  driverEnRouteAt     DateTime?\n  arrivedAtPickupAt   DateTime?\n  patientOnboardAt    DateTime?\n  enRouteToHospitalAt DateTime?\n  arrivedAtHospitalAt DateTime?\n  completedAt         DateTime?\n\n  cancelledById String?\n  cancelledBy   User?     @relation("CancelledByUser", fields: [cancelledById], references: [id], onDelete: SetNull, onUpdate: Cascade)\n  cancelReason  String?\n  cancelledAt   DateTime?\n\n  distanceKm Decimal? @db.Decimal(10, 2)\n  fareAmount Decimal? @db.Decimal(10, 2)\n\n  isDeleted Boolean   @default(false)\n  deletedAt DateTime?\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  payment Payment?\n\n  @@index([status])\n  @@index([priority])\n  @@index([callerId])\n  @@index([driverId])\n  @@index([ambulanceId])\n  @@index([createdAt])\n  @@map("emergency_requests")\n}\n\nmodel Payment {\n  id String @id @default(uuid())\n\n  gateway PaymentGateway\n  status  PaymentStatus  @default(PENDING)\n\n  amount   Decimal @db.Decimal(10, 2)\n  currency String  @default("BDT")\n\n  merchantInvoiceNumber String @unique\n\n  bkashPaymentId String? @unique\n  bkashTrxId     String?\n\n  sslTranId     String? @unique\n  sslValId      String?\n  sslCardType   String?\n  sslBankTranId String?\n\n  payerName  String?\n  payerEmail String?\n  payerPhone String?\n\n  paidAt DateTime?\n\n  gatewayInitResponse   Json?\n  gatewayVerifyResponse Json?\n\n  failureReason String?\n\n  refundAmount Decimal?  @db.Decimal(10, 2)\n  refundReason String?\n  refundedAt   DateTime?\n\n  emergencyRequestId String           @unique\n  emergencyRequest   EmergencyRequest @relation(fields: [emergencyRequestId], references: [id], onDelete: Cascade, onUpdate: Cascade)\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  @@index([status])\n  @@index([gateway])\n  @@map("payments")\n}\n',
  "runtimeDataModel": {
    "models": {},
    "enums": {},
    "types": {}
  },
  "parameterizationSchema": {
    "strings": [],
    "graph": ""
  }
};
config.runtimeDataModel = JSON.parse('{"models":{"User":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"email","kind":"scalar","type":"String"},{"name":"phone","kind":"scalar","type":"String"},{"name":"password","kind":"scalar","type":"String"},{"name":"googleId","kind":"scalar","type":"String"},{"name":"authProvider","kind":"enum","type":"AuthProvider"},{"name":"emailVerified","kind":"scalar","type":"Boolean"},{"name":"role","kind":"enum","type":"Role"},{"name":"status","kind":"enum","type":"UserStatus"},{"name":"needPasswordChange","kind":"scalar","type":"Boolean"},{"name":"isDeleted","kind":"scalar","type":"Boolean"},{"name":"deletedAt","kind":"scalar","type":"DateTime"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"driver","kind":"object","type":"DriverProfile","relationName":"DriverProfileToUser"},{"name":"emergencyRequests","kind":"object","type":"EmergencyRequest","relationName":"CallerRequests"},{"name":"assignedByAdmin","kind":"object","type":"EmergencyRequest","relationName":"AssignedByAdmin"},{"name":"cancelledRequests","kind":"object","type":"EmergencyRequest","relationName":"CancelledByUser"},{"name":"notifications","kind":"object","type":"Notification","relationName":"NotificationToUser"},{"name":"auditLogs","kind":"object","type":"AuditLog","relationName":"AuditLogToUser"}],"dbName":"users","schema":null},"Notification":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"type","kind":"enum","type":"NotificationType"},{"name":"title","kind":"scalar","type":"String"},{"name":"message","kind":"scalar","type":"String"},{"name":"isRead","kind":"scalar","type":"Boolean"},{"name":"meta","kind":"scalar","type":"Json"},{"name":"userId","kind":"scalar","type":"String"},{"name":"user","kind":"object","type":"User","relationName":"NotificationToUser"},{"name":"createdAt","kind":"scalar","type":"DateTime"}],"dbName":"notifications","schema":null},"AuditLog":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"action","kind":"enum","type":"AuditAction"},{"name":"entityType","kind":"scalar","type":"String"},{"name":"entityId","kind":"scalar","type":"String"},{"name":"message","kind":"scalar","type":"String"},{"name":"meta","kind":"scalar","type":"Json"},{"name":"actorId","kind":"scalar","type":"String"},{"name":"actor","kind":"object","type":"User","relationName":"AuditLogToUser"},{"name":"createdAt","kind":"scalar","type":"DateTime"}],"dbName":"audit_logs","schema":null},"DriverProfile":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"licenseNumber","kind":"scalar","type":"String"},{"name":"licensePhoto","kind":"scalar","type":"String"},{"name":"yearsOfExperience","kind":"scalar","type":"Int"},{"name":"verificationStatus","kind":"enum","type":"DriverVerificationStatus"},{"name":"rejectionReason","kind":"scalar","type":"String"},{"name":"reviewedById","kind":"scalar","type":"String"},{"name":"reviewedAt","kind":"scalar","type":"DateTime"},{"name":"availability","kind":"enum","type":"DriverAvailability"},{"name":"currentLat","kind":"scalar","type":"Float"},{"name":"currentLng","kind":"scalar","type":"Float"},{"name":"locationUpdatedAt","kind":"scalar","type":"DateTime"},{"name":"isDeleted","kind":"scalar","type":"Boolean"},{"name":"deletedAt","kind":"scalar","type":"DateTime"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"userId","kind":"scalar","type":"String"},{"name":"user","kind":"object","type":"User","relationName":"DriverProfileToUser"},{"name":"ambulance","kind":"object","type":"Ambulance","relationName":"AmbulanceToDriverProfile"},{"name":"emergencyRequests","kind":"object","type":"EmergencyRequest","relationName":"DriverRequests"}],"dbName":"driver_profiles","schema":null},"Ambulance":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"plateNumber","kind":"scalar","type":"String"},{"name":"type","kind":"enum","type":"AmbulanceType"},{"name":"status","kind":"enum","type":"AmbulanceStatus"},{"name":"currentLat","kind":"scalar","type":"Float"},{"name":"currentLng","kind":"scalar","type":"Float"},{"name":"locationUpdatedAt","kind":"scalar","type":"DateTime"},{"name":"isDeleted","kind":"scalar","type":"Boolean"},{"name":"deletedAt","kind":"scalar","type":"DateTime"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"driverId","kind":"scalar","type":"String"},{"name":"driver","kind":"object","type":"DriverProfile","relationName":"AmbulanceToDriverProfile"},{"name":"homeHospitalId","kind":"scalar","type":"String"},{"name":"homeHospital","kind":"object","type":"Hospital","relationName":"AmbulanceToHospital"},{"name":"emergencyRequests","kind":"object","type":"EmergencyRequest","relationName":"AmbulanceToEmergencyRequest"}],"dbName":"ambulances","schema":null},"Hospital":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"address","kind":"scalar","type":"String"},{"name":"lat","kind":"scalar","type":"Float"},{"name":"lng","kind":"scalar","type":"Float"},{"name":"contactNumber","kind":"scalar","type":"String"},{"name":"hasEmergencyUnit","kind":"scalar","type":"Boolean"},{"name":"bedCapacity","kind":"scalar","type":"Int"},{"name":"isActive","kind":"scalar","type":"Boolean"},{"name":"isDeleted","kind":"scalar","type":"Boolean"},{"name":"deletedAt","kind":"scalar","type":"DateTime"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"ambulances","kind":"object","type":"Ambulance","relationName":"AmbulanceToHospital"},{"name":"emergencyRequests","kind":"object","type":"EmergencyRequest","relationName":"EmergencyRequestToHospital"}],"dbName":"hospitals","schema":null},"EmergencyRequest":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"callerId","kind":"scalar","type":"String"},{"name":"caller","kind":"object","type":"User","relationName":"CallerRequests"},{"name":"patientName","kind":"scalar","type":"String"},{"name":"patientPhone","kind":"scalar","type":"String"},{"name":"patientAge","kind":"scalar","type":"Int"},{"name":"patientGender","kind":"enum","type":"Gender"},{"name":"notes","kind":"scalar","type":"String"},{"name":"pickupAddress","kind":"scalar","type":"String"},{"name":"pickupLat","kind":"scalar","type":"Float"},{"name":"pickupLng","kind":"scalar","type":"Float"},{"name":"priority","kind":"enum","type":"RequestPriority"},{"name":"status","kind":"enum","type":"RequestStatus"},{"name":"ambulanceId","kind":"scalar","type":"String"},{"name":"ambulance","kind":"object","type":"Ambulance","relationName":"AmbulanceToEmergencyRequest"},{"name":"driverId","kind":"scalar","type":"String"},{"name":"driver","kind":"object","type":"DriverProfile","relationName":"DriverRequests"},{"name":"assignedById","kind":"scalar","type":"String"},{"name":"assignedBy","kind":"object","type":"User","relationName":"AssignedByAdmin"},{"name":"assignedAt","kind":"scalar","type":"DateTime"},{"name":"hospitalId","kind":"scalar","type":"String"},{"name":"hospital","kind":"object","type":"Hospital","relationName":"EmergencyRequestToHospital"},{"name":"driverEnRouteAt","kind":"scalar","type":"DateTime"},{"name":"arrivedAtPickupAt","kind":"scalar","type":"DateTime"},{"name":"patientOnboardAt","kind":"scalar","type":"DateTime"},{"name":"enRouteToHospitalAt","kind":"scalar","type":"DateTime"},{"name":"arrivedAtHospitalAt","kind":"scalar","type":"DateTime"},{"name":"completedAt","kind":"scalar","type":"DateTime"},{"name":"cancelledById","kind":"scalar","type":"String"},{"name":"cancelledBy","kind":"object","type":"User","relationName":"CancelledByUser"},{"name":"cancelReason","kind":"scalar","type":"String"},{"name":"cancelledAt","kind":"scalar","type":"DateTime"},{"name":"distanceKm","kind":"scalar","type":"Decimal"},{"name":"fareAmount","kind":"scalar","type":"Decimal"},{"name":"isDeleted","kind":"scalar","type":"Boolean"},{"name":"deletedAt","kind":"scalar","type":"DateTime"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"payment","kind":"object","type":"Payment","relationName":"EmergencyRequestToPayment"}],"dbName":"emergency_requests","schema":null},"Payment":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"gateway","kind":"enum","type":"PaymentGateway"},{"name":"status","kind":"enum","type":"PaymentStatus"},{"name":"amount","kind":"scalar","type":"Decimal"},{"name":"currency","kind":"scalar","type":"String"},{"name":"merchantInvoiceNumber","kind":"scalar","type":"String"},{"name":"bkashPaymentId","kind":"scalar","type":"String"},{"name":"bkashTrxId","kind":"scalar","type":"String"},{"name":"sslTranId","kind":"scalar","type":"String"},{"name":"sslValId","kind":"scalar","type":"String"},{"name":"sslCardType","kind":"scalar","type":"String"},{"name":"sslBankTranId","kind":"scalar","type":"String"},{"name":"payerName","kind":"scalar","type":"String"},{"name":"payerEmail","kind":"scalar","type":"String"},{"name":"payerPhone","kind":"scalar","type":"String"},{"name":"paidAt","kind":"scalar","type":"DateTime"},{"name":"gatewayInitResponse","kind":"scalar","type":"Json"},{"name":"gatewayVerifyResponse","kind":"scalar","type":"Json"},{"name":"failureReason","kind":"scalar","type":"String"},{"name":"refundAmount","kind":"scalar","type":"Decimal"},{"name":"refundReason","kind":"scalar","type":"String"},{"name":"refundedAt","kind":"scalar","type":"DateTime"},{"name":"emergencyRequestId","kind":"scalar","type":"String"},{"name":"emergencyRequest","kind":"object","type":"EmergencyRequest","relationName":"EmergencyRequestToPayment"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"}],"dbName":"payments","schema":null}},"enums":{},"types":{}}');
config.parameterizationSchema = {
  strings: JSON.parse('["where","user","driver","orderBy","cursor","ambulances","caller","ambulance","assignedBy","hospital","cancelledBy","emergencyRequest","payment","emergencyRequests","_count","homeHospital","assignedByAdmin","cancelledRequests","notifications","actor","auditLogs","User.findUnique","User.findUniqueOrThrow","User.findFirst","User.findFirstOrThrow","User.findMany","data","User.createOne","User.createMany","User.createManyAndReturn","User.updateOne","User.updateMany","User.updateManyAndReturn","create","update","User.upsertOne","User.deleteOne","User.deleteMany","having","_min","_max","User.groupBy","User.aggregate","Notification.findUnique","Notification.findUniqueOrThrow","Notification.findFirst","Notification.findFirstOrThrow","Notification.findMany","Notification.createOne","Notification.createMany","Notification.createManyAndReturn","Notification.updateOne","Notification.updateMany","Notification.updateManyAndReturn","Notification.upsertOne","Notification.deleteOne","Notification.deleteMany","Notification.groupBy","Notification.aggregate","AuditLog.findUnique","AuditLog.findUniqueOrThrow","AuditLog.findFirst","AuditLog.findFirstOrThrow","AuditLog.findMany","AuditLog.createOne","AuditLog.createMany","AuditLog.createManyAndReturn","AuditLog.updateOne","AuditLog.updateMany","AuditLog.updateManyAndReturn","AuditLog.upsertOne","AuditLog.deleteOne","AuditLog.deleteMany","AuditLog.groupBy","AuditLog.aggregate","DriverProfile.findUnique","DriverProfile.findUniqueOrThrow","DriverProfile.findFirst","DriverProfile.findFirstOrThrow","DriverProfile.findMany","DriverProfile.createOne","DriverProfile.createMany","DriverProfile.createManyAndReturn","DriverProfile.updateOne","DriverProfile.updateMany","DriverProfile.updateManyAndReturn","DriverProfile.upsertOne","DriverProfile.deleteOne","DriverProfile.deleteMany","_avg","_sum","DriverProfile.groupBy","DriverProfile.aggregate","Ambulance.findUnique","Ambulance.findUniqueOrThrow","Ambulance.findFirst","Ambulance.findFirstOrThrow","Ambulance.findMany","Ambulance.createOne","Ambulance.createMany","Ambulance.createManyAndReturn","Ambulance.updateOne","Ambulance.updateMany","Ambulance.updateManyAndReturn","Ambulance.upsertOne","Ambulance.deleteOne","Ambulance.deleteMany","Ambulance.groupBy","Ambulance.aggregate","Hospital.findUnique","Hospital.findUniqueOrThrow","Hospital.findFirst","Hospital.findFirstOrThrow","Hospital.findMany","Hospital.createOne","Hospital.createMany","Hospital.createManyAndReturn","Hospital.updateOne","Hospital.updateMany","Hospital.updateManyAndReturn","Hospital.upsertOne","Hospital.deleteOne","Hospital.deleteMany","Hospital.groupBy","Hospital.aggregate","EmergencyRequest.findUnique","EmergencyRequest.findUniqueOrThrow","EmergencyRequest.findFirst","EmergencyRequest.findFirstOrThrow","EmergencyRequest.findMany","EmergencyRequest.createOne","EmergencyRequest.createMany","EmergencyRequest.createManyAndReturn","EmergencyRequest.updateOne","EmergencyRequest.updateMany","EmergencyRequest.updateManyAndReturn","EmergencyRequest.upsertOne","EmergencyRequest.deleteOne","EmergencyRequest.deleteMany","EmergencyRequest.groupBy","EmergencyRequest.aggregate","Payment.findUnique","Payment.findUniqueOrThrow","Payment.findFirst","Payment.findFirstOrThrow","Payment.findMany","Payment.createOne","Payment.createMany","Payment.createManyAndReturn","Payment.updateOne","Payment.updateMany","Payment.updateManyAndReturn","Payment.upsertOne","Payment.deleteOne","Payment.deleteMany","Payment.groupBy","Payment.aggregate","AND","OR","NOT","id","PaymentGateway","gateway","PaymentStatus","status","amount","currency","merchantInvoiceNumber","bkashPaymentId","bkashTrxId","sslTranId","sslValId","sslCardType","sslBankTranId","payerName","payerEmail","payerPhone","paidAt","gatewayInitResponse","gatewayVerifyResponse","failureReason","refundAmount","refundReason","refundedAt","emergencyRequestId","createdAt","updatedAt","equals","in","notIn","lt","lte","gt","gte","not","string_contains","string_starts_with","string_ends_with","array_starts_with","array_ends_with","array_contains","contains","startsWith","endsWith","callerId","patientName","patientPhone","patientAge","Gender","patientGender","notes","pickupAddress","pickupLat","pickupLng","RequestPriority","priority","RequestStatus","ambulanceId","driverId","assignedById","assignedAt","hospitalId","driverEnRouteAt","arrivedAtPickupAt","patientOnboardAt","enRouteToHospitalAt","arrivedAtHospitalAt","completedAt","cancelledById","cancelReason","cancelledAt","distanceKm","fareAmount","isDeleted","deletedAt","name","address","lat","lng","contactNumber","hasEmergencyUnit","bedCapacity","isActive","every","some","none","plateNumber","AmbulanceType","type","AmbulanceStatus","currentLat","currentLng","locationUpdatedAt","homeHospitalId","licenseNumber","licensePhoto","yearsOfExperience","DriverVerificationStatus","verificationStatus","rejectionReason","reviewedById","reviewedAt","DriverAvailability","availability","userId","AuditAction","action","entityType","entityId","message","meta","actorId","NotificationType","title","isRead","email","phone","password","googleId","AuthProvider","authProvider","emailVerified","Role","role","UserStatus","needPasswordChange","is","isNot","connectOrCreate","upsert","disconnect","delete","connect","createMany","set","updateMany","deleteMany","increment","decrement","multiply","divide"]'),
  graph: "ngVPgAEYAgAA6wIAIA0AALkCACAQAAC5AgAgEQAAuQIAIBIAAOwCACAUAADtAgAgnQEAAOcCADCeAQAAEwAQnwEAAOcCADCgAQEAAAABpAEAAOoCnQIiuQFAAJwCACG6AUAAnAIAIekBIAC2AgAh6gFAAJkCACHrAQEAlwIAIZMCAQAAAAGUAgEAmAIAIZUCAQCYAgAhlgIBAAAAAZgCAADoApgCIpkCIAC2AgAhmwIAAOkCmwIinQIgALYCACEBAAAAAQAgFwEAAM4CACAHAADPAgAgDQAAuQIAIJ0BAADKAgAwngEAAAMAEJ8BAADKAgAwoAEBAJcCACG5AUAAnAIAIboBQACcAgAh6QEgALYCACHqAUAAmQIAIfoBCADNAgAh-wEIAM0CACH8AUAAmQIAIf4BAQCXAgAh_wEBAJgCACGAAgIAtwIAIYICAADLAoICIoMCAQCYAgAhhAIBAJgCACGFAkAAmQIAIYcCAADMAocCIogCAQCXAgAhAQAAAAMAIBMCAADrAgAgDQAAuQIAIA8AAPMCACCdAQAA9QIAMJ4BAAAFABCfAQAA9QIAMKABAQCXAgAhpAEAAPcC-gEiuQFAAJwCACG6AUAAnAIAIdoBAQCYAgAh6QEgALYCACHqAUAAmQIAIfYBAQCXAgAh-AEAAPYC-AEi-gEIAM0CACH7AQgAzQIAIfwBQACZAgAh_QEBAJgCACEBAAAABQAgAQAAAAMAIBIFAAC4AgAgDQAAuQIAIJ0BAAC0AgAwngEAAAgAEJ8BAAC0AgAwoAEBAJcCACG5AUAAnAIAIboBQACcAgAh6QEgALYCACHqAUAAmQIAIesBAQCXAgAh7AEBAJcCACHtAQgAtQIAIe4BCAC1AgAh7wEBAJcCACHwASAAtgIAIfEBAgC3AgAh8gEgALYCACEBAAAACAAgCQIAANUEACANAADaAwAgDwAA2AQAINoBAAD4AgAg6gEAAPgCACD6AQAA-AIAIPsBAAD4AgAg_AEAAPgCACD9AQAA-AIAIBMCAADrAgAgDQAAuQIAIA8AAPMCACCdAQAA9QIAMJ4BAAAFABCfAQAA9QIAMKABAQAAAAGkAQAA9wL6ASK5AUAAnAIAIboBQACcAgAh2gEBAAAAAekBIAC2AgAh6gFAAJkCACH2AQEAAAAB-AEAAPYC-AEi-gEIAM0CACH7AQgAzQIAIfwBQACZAgAh_QEBAJgCACEDAAAABQAgAwAACgAwBAAACwAgKgIAAOsCACAGAADOAgAgBwAAzwIAIAgAAOQCACAJAADzAgAgCgAA5AIAIAwAAPQCACCdAQAA7gIAMJ4BAAANABCfAQAA7gIAMKABAQCXAgAhpAEAAPIC2QEiuQFAAJwCACG6AUAAnAIAIcwBAQCXAgAhzQEBAJcCACHOAQEAlwIAIc8BAgDvAgAh0QEAAPAC0QEj0gEBAJgCACHTAQEAlwIAIdQBCAC1AgAh1QEIALUCACHXAQAA8QLXASLZAQEAmAIAIdoBAQCYAgAh2wEBAJgCACHcAUAAmQIAId0BAQCYAgAh3gFAAJkCACHfAUAAmQIAIeABQACZAgAh4QFAAJkCACHiAUAAmQIAIeMBQACZAgAh5AEBAJgCACHlAQEAmAIAIeYBQACZAgAh5wEQAJsCACHoARAAmwIAIekBIAC2AgAh6gFAAJkCACEbAgAA1QQAIAYAAP0DACAHAAD-AwAgCAAA_QMAIAkAANgEACAKAAD9AwAgDAAA2QQAIM8BAAD4AgAg0QEAAPgCACDSAQAA-AIAINkBAAD4AgAg2gEAAPgCACDbAQAA-AIAINwBAAD4AgAg3QEAAPgCACDeAQAA-AIAIN8BAAD4AgAg4AEAAPgCACDhAQAA-AIAIOIBAAD4AgAg4wEAAPgCACDkAQAA-AIAIOUBAAD4AgAg5gEAAPgCACDnAQAA-AIAIOgBAAD4AgAg6gEAAPgCACAqAgAA6wIAIAYAAM4CACAHAADPAgAgCAAA5AIAIAkAAPMCACAKAADkAgAgDAAA9AIAIJ0BAADuAgAwngEAAA0AEJ8BAADuAgAwoAEBAAAAAaQBAADyAtkBIrkBQACcAgAhugFAAJwCACHMAQEAlwIAIc0BAQCXAgAhzgEBAJcCACHPAQIA7wIAIdEBAADwAtEBI9IBAQCYAgAh0wEBAJcCACHUAQgAtQIAIdUBCAC1AgAh1wEAAPEC1wEi2QEBAJgCACHaAQEAmAIAIdsBAQCYAgAh3AFAAJkCACHdAQEAmAIAId4BQACZAgAh3wFAAJkCACHgAUAAmQIAIeEBQACZAgAh4gFAAJkCACHjAUAAmQIAIeQBAQCYAgAh5QEBAJgCACHmAUAAmQIAIecBEACbAgAh6AEQAJsCACHpASAAtgIAIeoBQACZAgAhAwAAAA0AIAMAAA4AMAQAAA8AIAEAAAAFACABAAAAAwAgGAIAAOsCACANAAC5AgAgEAAAuQIAIBEAALkCACASAADsAgAgFAAA7QIAIJ0BAADnAgAwngEAABMAEJ8BAADnAgAwoAEBAJcCACGkAQAA6gKdAiK5AUAAnAIAIboBQACcAgAh6QEgALYCACHqAUAAmQIAIesBAQCXAgAhkwIBAJcCACGUAgEAmAIAIZUCAQCYAgAhlgIBAJgCACGYAgAA6AKYAiKZAiAAtgIAIZsCAADpApsCIp0CIAC2AgAhAQAAABMAIAEAAAAIACABAAAAEwAgHQsAAJ0CACCdAQAAkwIAMJ4BAAAXABCfAQAAkwIAMKABAQCXAgAhogEAAJQCogEipAEAAJUCpAEipQEQAJYCACGmAQEAlwIAIacBAQCXAgAhqAEBAJgCACGpAQEAmAIAIaoBAQCYAgAhqwEBAJgCACGsAQEAmAIAIa0BAQCYAgAhrgEBAJgCACGvAQEAmAIAIbABAQCYAgAhsQFAAJkCACGyAQAAmgIAILMBAACaAgAgtAEBAJgCACG1ARAAmwIAIbYBAQCYAgAhtwFAAJkCACG4AQEAlwIAIbkBQACcAgAhugFAAJwCACEBAAAAFwAgAQAAAAUAIAEAAAANACADAAAADQAgAwAADgAwBAAADwAgAQAAAA0AIAMAAAANACADAAAOADAEAAAPACABAAAADQAgAwAAAA0AIAMAAA4AMAQAAA8AIAMAAAANACADAAAOADAEAAAPACADAAAADQAgAwAADgAwBAAADwAgDAEAAM4CACCdAQAA5QIAMJ4BAAAiABCfAQAA5QIAMKABAQCXAgAhuQFAAJwCACH4AQAA5gKRAiKIAgEAlwIAIY0CAQCXAgAhjgIAAJoCACCRAgEAlwIAIZICIAC2AgAhAgEAAP0DACCOAgAA-AIAIAwBAADOAgAgnQEAAOUCADCeAQAAIgAQnwEAAOUCADCgAQEAAAABuQFAAJwCACH4AQAA5gKRAiKIAgEAlwIAIY0CAQCXAgAhjgIAAJoCACCRAgEAlwIAIZICIAC2AgAhAwAAACIAIAMAACMAMAQAACQAIAwTAADkAgAgnQEAAOICADCeAQAAJgAQnwEAAOICADCgAQEAlwIAIbkBQACcAgAhigIAAOMCigIiiwIBAJcCACGMAgEAmAIAIY0CAQCXAgAhjgIAAJoCACCPAgEAmAIAIQQTAAD9AwAgjAIAAPgCACCOAgAA-AIAII8CAAD4AgAgDBMAAOQCACCdAQAA4gIAMJ4BAAAmABCfAQAA4gIAMKABAQAAAAG5AUAAnAIAIYoCAADjAooCIosCAQCXAgAhjAIBAJgCACGNAgEAlwIAIY4CAACaAgAgjwIBAJgCACEDAAAAJgAgAwAAJwAwBAAAKAAgAQAAABMAIAEAAAANACABAAAADQAgAQAAAA0AIAEAAAAiACABAAAAJgAgAQAAAAEAIAoCAADVBAAgDQAA2gMAIBAAANoDACARAADaAwAgEgAA1gQAIBQAANcEACDqAQAA-AIAIJQCAAD4AgAglQIAAPgCACCWAgAA-AIAIAMAAAATACADAAAxADAEAAABACADAAAAEwAgAwAAMQAwBAAAAQAgAwAAABMAIAMAADEAMAQAAAEAIBUCAADPBAAgDQAA0AQAIBAAANEEACARAADSBAAgEgAA0wQAIBQAANQEACCgAQEAAAABpAEAAACdAgK5AUAAAAABugFAAAAAAekBIAAAAAHqAUAAAAAB6wEBAAAAAZMCAQAAAAGUAgEAAAABlQIBAAAAAZYCAQAAAAGYAgAAAJgCApkCIAAAAAGbAgAAAJsCAp0CIAAAAAEBGgAANQAgD6ABAQAAAAGkAQAAAJ0CArkBQAAAAAG6AUAAAAAB6QEgAAAAAeoBQAAAAAHrAQEAAAABkwIBAAAAAZQCAQAAAAGVAgEAAAABlgIBAAAAAZgCAAAAmAICmQIgAAAAAZsCAAAAmwICnQIgAAAAAQEaAAA3ADABGgAANwAwFQIAAJEEACANAACSBAAgEAAAkwQAIBEAAJQEACASAACVBAAgFAAAlgQAIKABAQD-AgAhpAEAAJAEnQIiuQFAAIUDACG6AUAAhQMAIekBIACTAwAh6gFAAIMDACHrAQEA_gIAIZMCAQD-AgAhlAIBAIIDACGVAgEAggMAIZYCAQCCAwAhmAIAAI4EmAIimQIgAJMDACGbAgAAjwSbAiKdAiAAkwMAIQIAAAABACAaAAA6ACAPoAEBAP4CACGkAQAAkASdAiK5AUAAhQMAIboBQACFAwAh6QEgAJMDACHqAUAAgwMAIesBAQD-AgAhkwIBAP4CACGUAgEAggMAIZUCAQCCAwAhlgIBAIIDACGYAgAAjgSYAiKZAiAAkwMAIZsCAACPBJsCIp0CIACTAwAhAgAAABMAIBoAADwAIAIAAAATACAaAAA8ACADAAAAAQAgIQAANQAgIgAAOgAgAQAAAAEAIAEAAAATACAHDgAAiwQAICcAAI0EACAoAACMBAAg6gEAAPgCACCUAgAA-AIAIJUCAAD4AgAglgIAAPgCACASnQEAANgCADCeAQAAQwAQnwEAANgCADCgAQEA9wEAIaQBAADbAp0CIrkBQAD_AQAhugFAAP8BACHpASAApAIAIeoBQAD8AQAh6wEBAPcBACGTAgEA9wEAIZQCAQD7AQAhlQIBAPsBACGWAgEA-wEAIZgCAADZApgCIpkCIACkAgAhmwIAANoCmwIinQIgAKQCACEDAAAAEwAgAwAAQgAwJgAAQwAgAwAAABMAIAMAADEAMAQAAAEAIAEAAAAkACABAAAAJAAgAwAAACIAIAMAACMAMAQAACQAIAMAAAAiACADAAAjADAEAAAkACADAAAAIgAgAwAAIwAwBAAAJAAgCQEAAIoEACCgAQEAAAABuQFAAAAAAfgBAAAAkQICiAIBAAAAAY0CAQAAAAGOAoAAAAABkQIBAAAAAZICIAAAAAEBGgAASwAgCKABAQAAAAG5AUAAAAAB-AEAAACRAgKIAgEAAAABjQIBAAAAAY4CgAAAAAGRAgEAAAABkgIgAAAAAQEaAABNADABGgAATQAwCQEAAIkEACCgAQEA_gIAIbkBQACFAwAh-AEAAIgEkQIiiAIBAP4CACGNAgEA_gIAIY4CgAAAAAGRAgEA_gIAIZICIACTAwAhAgAAACQAIBoAAFAAIAigAQEA_gIAIbkBQACFAwAh-AEAAIgEkQIiiAIBAP4CACGNAgEA_gIAIY4CgAAAAAGRAgEA_gIAIZICIACTAwAhAgAAACIAIBoAAFIAIAIAAAAiACAaAABSACADAAAAJAAgIQAASwAgIgAAUAAgAQAAACQAIAEAAAAiACAEDgAAhQQAICcAAIcEACAoAACGBAAgjgIAAPgCACALnQEAANQCADCeAQAAWQAQnwEAANQCADCgAQEA9wEAIbkBQAD_AQAh-AEAANUCkQIiiAIBAPcBACGNAgEA9wEAIY4CAAD9AQAgkQIBAPcBACGSAiAApAIAIQMAAAAiACADAABYADAmAABZACADAAAAIgAgAwAAIwAwBAAAJAAgAQAAACgAIAEAAAAoACADAAAAJgAgAwAAJwAwBAAAKAAgAwAAACYAIAMAACcAMAQAACgAIAMAAAAmACADAAAnADAEAAAoACAJEwAAhAQAIKABAQAAAAG5AUAAAAABigIAAACKAgKLAgEAAAABjAIBAAAAAY0CAQAAAAGOAoAAAAABjwIBAAAAAQEaAABhACAIoAEBAAAAAbkBQAAAAAGKAgAAAIoCAosCAQAAAAGMAgEAAAABjQIBAAAAAY4CgAAAAAGPAgEAAAABARoAAGMAMAEaAABjADABAAAAEwAgCRMAAIMEACCgAQEA_gIAIbkBQACFAwAhigIAAIIEigIiiwIBAP4CACGMAgEAggMAIY0CAQD-AgAhjgKAAAAAAY8CAQCCAwAhAgAAACgAIBoAAGcAIAigAQEA_gIAIbkBQACFAwAhigIAAIIEigIiiwIBAP4CACGMAgEAggMAIY0CAQD-AgAhjgKAAAAAAY8CAQCCAwAhAgAAACYAIBoAAGkAIAIAAAAmACAaAABpACABAAAAEwAgAwAAACgAICEAAGEAICIAAGcAIAEAAAAoACABAAAAJgAgBg4AAP8DACAnAACBBAAgKAAAgAQAIIwCAAD4AgAgjgIAAPgCACCPAgAA-AIAIAudAQAA0AIAMJ4BAABxABCfAQAA0AIAMKABAQD3AQAhuQFAAP8BACGKAgAA0QKKAiKLAgEA9wEAIYwCAQD7AQAhjQIBAPcBACGOAgAA_QEAII8CAQD7AQAhAwAAACYAIAMAAHAAMCYAAHEAIAMAAAAmACADAAAnADAEAAAoACAXAQAAzgIAIAcAAM8CACANAAC5AgAgnQEAAMoCADCeAQAAAwAQnwEAAMoCADCgAQEAAAABuQFAAJwCACG6AUAAnAIAIekBIAC2AgAh6gFAAJkCACH6AQgAzQIAIfsBCADNAgAh_AFAAJkCACH-AQEAAAAB_wEBAJgCACGAAgIAtwIAIYICAADLAoICIoMCAQCYAgAhhAIBAJgCACGFAkAAmQIAIYcCAADMAocCIogCAQAAAAEBAAAAdAAgAQAAAHQAIAsBAAD9AwAgBwAA_gMAIA0AANoDACDqAQAA-AIAIPoBAAD4AgAg-wEAAPgCACD8AQAA-AIAIP8BAAD4AgAggwIAAPgCACCEAgAA-AIAIIUCAAD4AgAgAwAAAAMAIAMAAHcAMAQAAHQAIAMAAAADACADAAB3ADAEAAB0ACADAAAAAwAgAwAAdwAwBAAAdAAgFAEAAPoDACAHAAD7AwAgDQAA_AMAIKABAQAAAAG5AUAAAAABugFAAAAAAekBIAAAAAHqAUAAAAAB-gEIAAAAAfsBCAAAAAH8AUAAAAAB_gEBAAAAAf8BAQAAAAGAAgIAAAABggIAAACCAgKDAgEAAAABhAIBAAAAAYUCQAAAAAGHAgAAAIcCAogCAQAAAAEBGgAAewAgEaABAQAAAAG5AUAAAAABugFAAAAAAekBIAAAAAHqAUAAAAAB-gEIAAAAAfsBCAAAAAH8AUAAAAAB_gEBAAAAAf8BAQAAAAGAAgIAAAABggIAAACCAgKDAgEAAAABhAIBAAAAAYUCQAAAAAGHAgAAAIcCAogCAQAAAAEBGgAAfQAwARoAAH0AMBQBAADpAwAgBwAA6gMAIA0AAOsDACCgAQEA_gIAIbkBQACFAwAhugFAAIUDACHpASAAkwMAIeoBQACDAwAh-gEIAMcDACH7AQgAxwMAIfwBQACDAwAh_gEBAP4CACH_AQEAggMAIYACAgCsAwAhggIAAOcDggIigwIBAIIDACGEAgEAggMAIYUCQACDAwAhhwIAAOgDhwIiiAIBAP4CACECAAAAdAAgGgAAgAEAIBGgAQEA_gIAIbkBQACFAwAhugFAAIUDACHpASAAkwMAIeoBQACDAwAh-gEIAMcDACH7AQgAxwMAIfwBQACDAwAh_gEBAP4CACH_AQEAggMAIYACAgCsAwAhggIAAOcDggIigwIBAIIDACGEAgEAggMAIYUCQACDAwAhhwIAAOgDhwIiiAIBAP4CACECAAAAAwAgGgAAggEAIAIAAAADACAaAACCAQAgAwAAAHQAICEAAHsAICIAAIABACABAAAAdAAgAQAAAAMAIA0OAADiAwAgJwAA5QMAICgAAOQDACBZAADjAwAgWgAA5gMAIOoBAAD4AgAg-gEAAPgCACD7AQAA-AIAIPwBAAD4AgAg_wEAAPgCACCDAgAA-AIAIIQCAAD4AgAghQIAAPgCACAUnQEAAMMCADCeAQAAiQEAEJ8BAADDAgAwoAEBAPcBACG5AUAA_wEAIboBQAD_AQAh6QEgAKQCACHqAUAA_AEAIfoBCAC9AgAh-wEIAL0CACH8AUAA_AEAIf4BAQD3AQAh_wEBAPsBACGAAgIAsgIAIYICAADEAoICIoMCAQD7AQAhhAIBAPsBACGFAkAA_AEAIYcCAADFAocCIogCAQD3AQAhAwAAAAMAIAMAAIgBADAmAACJAQAgAwAAAAMAIAMAAHcAMAQAAHQAIAEAAAALACABAAAACwAgAwAAAAUAIAMAAAoAMAQAAAsAIAMAAAAFACADAAAKADAEAAALACADAAAABQAgAwAACgAwBAAACwAgEAIAANUDACANAADWAwAgDwAA4QMAIKABAQAAAAGkAQAAAPoBArkBQAAAAAG6AUAAAAAB2gEBAAAAAekBIAAAAAHqAUAAAAAB9gEBAAAAAfgBAAAA-AEC-gEIAAAAAfsBCAAAAAH8AUAAAAAB_QEBAAAAAQEaAACRAQAgDaABAQAAAAGkAQAAAPoBArkBQAAAAAG6AUAAAAAB2gEBAAAAAekBIAAAAAHqAUAAAAAB9gEBAAAAAfgBAAAA-AEC-gEIAAAAAfsBCAAAAAH8AUAAAAAB_QEBAAAAAQEaAACTAQAwARoAAJMBADABAAAAAwAgAQAAAAgAIBACAADJAwAgDQAAygMAIA8AAOADACCgAQEA_gIAIaQBAADGA_oBIrkBQACFAwAhugFAAIUDACHaAQEAggMAIekBIACTAwAh6gFAAIMDACH2AQEA_gIAIfgBAADFA_gBIvoBCADHAwAh-wEIAMcDACH8AUAAgwMAIf0BAQCCAwAhAgAAAAsAIBoAAJgBACANoAEBAP4CACGkAQAAxgP6ASK5AUAAhQMAIboBQACFAwAh2gEBAIIDACHpASAAkwMAIeoBQACDAwAh9gEBAP4CACH4AQAAxQP4ASL6AQgAxwMAIfsBCADHAwAh_AFAAIMDACH9AQEAggMAIQIAAAAFACAaAACaAQAgAgAAAAUAIBoAAJoBACABAAAAAwAgAQAAAAgAIAMAAAALACAhAACRAQAgIgAAmAEAIAEAAAALACABAAAABQAgCw4AANsDACAnAADeAwAgKAAA3QMAIFkAANwDACBaAADfAwAg2gEAAPgCACDqAQAA-AIAIPoBAAD4AgAg-wEAAPgCACD8AQAA-AIAIP0BAAD4AgAgEJ0BAAC6AgAwngEAAKMBABCfAQAAugIAMKABAQD3AQAhpAEAALwC-gEiuQFAAP8BACG6AUAA_wEAIdoBAQD7AQAh6QEgAKQCACHqAUAA_AEAIfYBAQD3AQAh-AEAALsC-AEi-gEIAL0CACH7AQgAvQIAIfwBQAD8AQAh_QEBAPsBACEDAAAABQAgAwAAogEAMCYAAKMBACADAAAABQAgAwAACgAwBAAACwAgEgUAALgCACANAAC5AgAgnQEAALQCADCeAQAACAAQnwEAALQCADCgAQEAAAABuQFAAJwCACG6AUAAnAIAIekBIAC2AgAh6gFAAJkCACHrAQEAlwIAIewBAQCXAgAh7QEIALUCACHuAQgAtQIAIe8BAQCXAgAh8AEgALYCACHxAQIAtwIAIfIBIAC2AgAhAQAAAKYBACABAAAApgEAIAMFAADZAwAgDQAA2gMAIOoBAAD4AgAgAwAAAAgAIAMAAKkBADAEAACmAQAgAwAAAAgAIAMAAKkBADAEAACmAQAgAwAAAAgAIAMAAKkBADAEAACmAQAgDwUAANcDACANAADYAwAgoAEBAAAAAbkBQAAAAAG6AUAAAAAB6QEgAAAAAeoBQAAAAAHrAQEAAAAB7AEBAAAAAe0BCAAAAAHuAQgAAAAB7wEBAAAAAfABIAAAAAHxAQIAAAAB8gEgAAAAAQEaAACtAQAgDaABAQAAAAG5AUAAAAABugFAAAAAAekBIAAAAAHqAUAAAAAB6wEBAAAAAewBAQAAAAHtAQgAAAAB7gEIAAAAAe8BAQAAAAHwASAAAAAB8QECAAAAAfIBIAAAAAEBGgAArwEAMAEaAACvAQAwDwUAAK0DACANAACuAwAgoAEBAP4CACG5AUAAhQMAIboBQACFAwAh6QEgAJMDACHqAUAAgwMAIesBAQD-AgAh7AEBAP4CACHtAQgAkAMAIe4BCACQAwAh7wEBAP4CACHwASAAkwMAIfEBAgCsAwAh8gEgAJMDACECAAAApgEAIBoAALIBACANoAEBAP4CACG5AUAAhQMAIboBQACFAwAh6QEgAJMDACHqAUAAgwMAIesBAQD-AgAh7AEBAP4CACHtAQgAkAMAIe4BCACQAwAh7wEBAP4CACHwASAAkwMAIfEBAgCsAwAh8gEgAJMDACECAAAACAAgGgAAtAEAIAIAAAAIACAaAAC0AQAgAwAAAKYBACAhAACtAQAgIgAAsgEAIAEAAACmAQAgAQAAAAgAIAYOAACnAwAgJwAAqgMAICgAAKkDACBZAACoAwAgWgAAqwMAIOoBAAD4AgAgEJ0BAACxAgAwngEAALsBABCfAQAAsQIAMKABAQD3AQAhuQFAAP8BACG6AUAA_wEAIekBIACkAgAh6gFAAPwBACHrAQEA9wEAIewBAQD3AQAh7QEIAKECACHuAQgAoQIAIe8BAQD3AQAh8AEgAKQCACHxAQIAsgIAIfIBIACkAgAhAwAAAAgAIAMAALoBADAmAAC7AQAgAwAAAAgAIAMAAKkBADAEAACmAQAgAQAAAA8AIAEAAAAPACADAAAADQAgAwAADgAwBAAADwAgAwAAAA0AIAMAAA4AMAQAAA8AIAMAAAANACADAAAOADAEAAAPACAnAgAAogMAIAYAAKADACAHAAChAwAgCAAAowMAIAkAAKQDACAKAAClAwAgDAAApgMAIKABAQAAAAGkAQAAANkBArkBQAAAAAG6AUAAAAABzAEBAAAAAc0BAQAAAAHOAQEAAAABzwECAAAAAdEBAAAA0QED0gEBAAAAAdMBAQAAAAHUAQgAAAAB1QEIAAAAAdcBAAAA1wEC2QEBAAAAAdoBAQAAAAHbAQEAAAAB3AFAAAAAAd0BAQAAAAHeAUAAAAAB3wFAAAAAAeABQAAAAAHhAUAAAAAB4gFAAAAAAeMBQAAAAAHkAQEAAAAB5QEBAAAAAeYBQAAAAAHnARAAAAAB6AEQAAAAAekBIAAAAAHqAUAAAAABARoAAMMBACAgoAEBAAAAAaQBAAAA2QECuQFAAAAAAboBQAAAAAHMAQEAAAABzQEBAAAAAc4BAQAAAAHPAQIAAAAB0QEAAADRAQPSAQEAAAAB0wEBAAAAAdQBCAAAAAHVAQgAAAAB1wEAAADXAQLZAQEAAAAB2gEBAAAAAdsBAQAAAAHcAUAAAAAB3QEBAAAAAd4BQAAAAAHfAUAAAAAB4AFAAAAAAeEBQAAAAAHiAUAAAAAB4wFAAAAAAeQBAQAAAAHlAQEAAAAB5gFAAAAAAecBEAAAAAHoARAAAAAB6QEgAAAAAeoBQAAAAAEBGgAAxQEAMAEaAADFAQAwAQAAAAUAIAEAAAADACABAAAAEwAgAQAAAAgAIAEAAAATACAnAgAAlgMAIAYAAJQDACAHAACVAwAgCAAAlwMAIAkAAJgDACAKAACZAwAgDAAAmgMAIKABAQD-AgAhpAEAAJID2QEiuQFAAIUDACG6AUAAhQMAIcwBAQD-AgAhzQEBAP4CACHOAQEA_gIAIc8BAgCOAwAh0QEAAI8D0QEj0gEBAIIDACHTAQEA_gIAIdQBCACQAwAh1QEIAJADACHXAQAAkQPXASLZAQEAggMAIdoBAQCCAwAh2wEBAIIDACHcAUAAgwMAId0BAQCCAwAh3gFAAIMDACHfAUAAgwMAIeABQACDAwAh4QFAAIMDACHiAUAAgwMAIeMBQACDAwAh5AEBAIIDACHlAQEAggMAIeYBQACDAwAh5wEQAIQDACHoARAAhAMAIekBIACTAwAh6gFAAIMDACECAAAADwAgGgAAzQEAICCgAQEA_gIAIaQBAACSA9kBIrkBQACFAwAhugFAAIUDACHMAQEA_gIAIc0BAQD-AgAhzgEBAP4CACHPAQIAjgMAIdEBAACPA9EBI9IBAQCCAwAh0wEBAP4CACHUAQgAkAMAIdUBCACQAwAh1wEAAJED1wEi2QEBAIIDACHaAQEAggMAIdsBAQCCAwAh3AFAAIMDACHdAQEAggMAId4BQACDAwAh3wFAAIMDACHgAUAAgwMAIeEBQACDAwAh4gFAAIMDACHjAUAAgwMAIeQBAQCCAwAh5QEBAIIDACHmAUAAgwMAIecBEACEAwAh6AEQAIQDACHpASAAkwMAIeoBQACDAwAhAgAAAA0AIBoAAM8BACACAAAADQAgGgAAzwEAIAEAAAAFACABAAAAAwAgAQAAABMAIAEAAAAIACABAAAAEwAgAwAAAA8AICEAAMMBACAiAADNAQAgAQAAAA8AIAEAAAANACAZDgAAiQMAICcAAIwDACAoAACLAwAgWQAAigMAIFoAAI0DACDPAQAA-AIAINEBAAD4AgAg0gEAAPgCACDZAQAA-AIAINoBAAD4AgAg2wEAAPgCACDcAQAA-AIAIN0BAAD4AgAg3gEAAPgCACDfAQAA-AIAIOABAAD4AgAg4QEAAPgCACDiAQAA-AIAIOMBAAD4AgAg5AEAAPgCACDlAQAA-AIAIOYBAAD4AgAg5wEAAPgCACDoAQAA-AIAIOoBAAD4AgAgI50BAACeAgAwngEAANsBABCfAQAAngIAMKABAQD3AQAhpAEAAKMC2QEiuQFAAP8BACG6AUAA_wEAIcwBAQD3AQAhzQEBAPcBACHOAQEA9wEAIc8BAgCfAgAh0QEAAKAC0QEj0gEBAPsBACHTAQEA9wEAIdQBCAChAgAh1QEIAKECACHXAQAAogLXASLZAQEA-wEAIdoBAQD7AQAh2wEBAPsBACHcAUAA_AEAId0BAQD7AQAh3gFAAPwBACHfAUAA_AEAIeABQAD8AQAh4QFAAPwBACHiAUAA_AEAIeMBQAD8AQAh5AEBAPsBACHlAQEA-wEAIeYBQAD8AQAh5wEQAP4BACHoARAA_gEAIekBIACkAgAh6gFAAPwBACEDAAAADQAgAwAA2gEAMCYAANsBACADAAAADQAgAwAADgAwBAAADwAgHQsAAJ0CACCdAQAAkwIAMJ4BAAAXABCfAQAAkwIAMKABAQAAAAGiAQAAlAKiASKkAQAAlQKkASKlARAAlgIAIaYBAQCXAgAhpwEBAAAAAagBAQAAAAGpAQEAmAIAIaoBAQAAAAGrAQEAmAIAIawBAQCYAgAhrQEBAJgCACGuAQEAmAIAIa8BAQCYAgAhsAEBAJgCACGxAUAAmQIAIbIBAACaAgAgswEAAJoCACC0AQEAmAIAIbUBEACbAgAhtgEBAJgCACG3AUAAmQIAIbgBAQAAAAG5AUAAnAIAIboBQACcAgAhAQAAAN4BACABAAAA3gEAIBELAACIAwAgqAEAAPgCACCpAQAA-AIAIKoBAAD4AgAgqwEAAPgCACCsAQAA-AIAIK0BAAD4AgAgrgEAAPgCACCvAQAA-AIAILABAAD4AgAgsQEAAPgCACCyAQAA-AIAILMBAAD4AgAgtAEAAPgCACC1AQAA-AIAILYBAAD4AgAgtwEAAPgCACADAAAAFwAgAwAA4QEAMAQAAN4BACADAAAAFwAgAwAA4QEAMAQAAN4BACADAAAAFwAgAwAA4QEAMAQAAN4BACAaCwAAhwMAIKABAQAAAAGiAQAAAKIBAqQBAAAApAECpQEQAAAAAaYBAQAAAAGnAQEAAAABqAEBAAAAAakBAQAAAAGqAQEAAAABqwEBAAAAAawBAQAAAAGtAQEAAAABrgEBAAAAAa8BAQAAAAGwAQEAAAABsQFAAAAAAbIBgAAAAAGzAYAAAAABtAEBAAAAAbUBEAAAAAG2AQEAAAABtwFAAAAAAbgBAQAAAAG5AUAAAAABugFAAAAAAQEaAADlAQAgGaABAQAAAAGiAQAAAKIBAqQBAAAApAECpQEQAAAAAaYBAQAAAAGnAQEAAAABqAEBAAAAAakBAQAAAAGqAQEAAAABqwEBAAAAAawBAQAAAAGtAQEAAAABrgEBAAAAAa8BAQAAAAGwAQEAAAABsQFAAAAAAbIBgAAAAAGzAYAAAAABtAEBAAAAAbUBEAAAAAG2AQEAAAABtwFAAAAAAbgBAQAAAAG5AUAAAAABugFAAAAAAQEaAADnAQAwARoAAOcBADAaCwAAhgMAIKABAQD-AgAhogEAAP8CogEipAEAAIADpAEipQEQAIEDACGmAQEA_gIAIacBAQD-AgAhqAEBAIIDACGpAQEAggMAIaoBAQCCAwAhqwEBAIIDACGsAQEAggMAIa0BAQCCAwAhrgEBAIIDACGvAQEAggMAIbABAQCCAwAhsQFAAIMDACGyAYAAAAABswGAAAAAAbQBAQCCAwAhtQEQAIQDACG2AQEAggMAIbcBQACDAwAhuAEBAP4CACG5AUAAhQMAIboBQACFAwAhAgAAAN4BACAaAADqAQAgGaABAQD-AgAhogEAAP8CogEipAEAAIADpAEipQEQAIEDACGmAQEA_gIAIacBAQD-AgAhqAEBAIIDACGpAQEAggMAIaoBAQCCAwAhqwEBAIIDACGsAQEAggMAIa0BAQCCAwAhrgEBAIIDACGvAQEAggMAIbABAQCCAwAhsQFAAIMDACGyAYAAAAABswGAAAAAAbQBAQCCAwAhtQEQAIQDACG2AQEAggMAIbcBQACDAwAhuAEBAP4CACG5AUAAhQMAIboBQACFAwAhAgAAABcAIBoAAOwBACACAAAAFwAgGgAA7AEAIAMAAADeAQAgIQAA5QEAICIAAOoBACABAAAA3gEAIAEAAAAXACAVDgAA-QIAICcAAPwCACAoAAD7AgAgWQAA-gIAIFoAAP0CACCoAQAA-AIAIKkBAAD4AgAgqgEAAPgCACCrAQAA-AIAIKwBAAD4AgAgrQEAAPgCACCuAQAA-AIAIK8BAAD4AgAgsAEAAPgCACCxAQAA-AIAILIBAAD4AgAgswEAAPgCACC0AQAA-AIAILUBAAD4AgAgtgEAAPgCACC3AQAA-AIAIBydAQAA9gEAMJ4BAADzAQAQnwEAAPYBADCgAQEA9wEAIaIBAAD4AaIBIqQBAAD5AaQBIqUBEAD6AQAhpgEBAPcBACGnAQEA9wEAIagBAQD7AQAhqQEBAPsBACGqAQEA-wEAIasBAQD7AQAhrAEBAPsBACGtAQEA-wEAIa4BAQD7AQAhrwEBAPsBACGwAQEA-wEAIbEBQAD8AQAhsgEAAP0BACCzAQAA_QEAILQBAQD7AQAhtQEQAP4BACG2AQEA-wEAIbcBQAD8AQAhuAEBAPcBACG5AUAA_wEAIboBQAD_AQAhAwAAABcAIAMAAPIBADAmAADzAQAgAwAAABcAIAMAAOEBADAEAADeAQAgHJ0BAAD2AQAwngEAAPMBABCfAQAA9gEAMKABAQD3AQAhogEAAPgBogEipAEAAPkBpAEipQEQAPoBACGmAQEA9wEAIacBAQD3AQAhqAEBAPsBACGpAQEA-wEAIaoBAQD7AQAhqwEBAPsBACGsAQEA-wEAIa0BAQD7AQAhrgEBAPsBACGvAQEA-wEAIbABAQD7AQAhsQFAAPwBACGyAQAA_QEAILMBAAD9AQAgtAEBAPsBACG1ARAA_gEAIbYBAQD7AQAhtwFAAPwBACG4AQEA9wEAIbkBQAD_AQAhugFAAP8BACEODgAAgQIAICcAAJICACAoAACSAgAguwEBAAAAAbwBAQAAAAS9AQEAAAAEvgEBAAAAAb8BAQAAAAHAAQEAAAABwQEBAAAAAcIBAQCRAgAhyQEBAAAAAcoBAQAAAAHLAQEAAAABBw4AAIECACAnAACQAgAgKAAAkAIAILsBAAAAogECvAEAAACiAQi9AQAAAKIBCMIBAACPAqIBIgcOAACBAgAgJwAAjgIAICgAAI4CACC7AQAAAKQBArwBAAAApAEIvQEAAACkAQjCAQAAjQKkASINDgAAgQIAICcAAIwCACAoAACMAgAgWQAAjAIAIFoAAIwCACC7ARAAAAABvAEQAAAABL0BEAAAAAS-ARAAAAABvwEQAAAAAcABEAAAAAHBARAAAAABwgEQAIsCACEODgAAhAIAICcAAIoCACAoAACKAgAguwEBAAAAAbwBAQAAAAW9AQEAAAAFvgEBAAAAAb8BAQAAAAHAAQEAAAABwQEBAAAAAcIBAQCJAgAhyQEBAAAAAcoBAQAAAAHLAQEAAAABCw4AAIQCACAnAACIAgAgKAAAiAIAILsBQAAAAAG8AUAAAAAFvQFAAAAABb4BQAAAAAG_AUAAAAABwAFAAAAAAcEBQAAAAAHCAUAAhwIAIQ8OAACEAgAgJwAAhgIAICgAAIYCACC7AYAAAAABvgGAAAAAAb8BgAAAAAHAAYAAAAABwQGAAAAAAcIBgAAAAAHDAQEAAAABxAEBAAAAAcUBAQAAAAHGAYAAAAABxwGAAAAAAcgBgAAAAAENDgAAhAIAICcAAIUCACAoAACFAgAgWQAAhQIAIFoAAIUCACC7ARAAAAABvAEQAAAABb0BEAAAAAW-ARAAAAABvwEQAAAAAcABEAAAAAHBARAAAAABwgEQAIMCACELDgAAgQIAICcAAIICACAoAACCAgAguwFAAAAAAbwBQAAAAAS9AUAAAAAEvgFAAAAAAb8BQAAAAAHAAUAAAAABwQFAAAAAAcIBQACAAgAhCw4AAIECACAnAACCAgAgKAAAggIAILsBQAAAAAG8AUAAAAAEvQFAAAAABL4BQAAAAAG_AUAAAAABwAFAAAAAAcEBQAAAAAHCAUAAgAIAIQi7AQIAAAABvAECAAAABL0BAgAAAAS-AQIAAAABvwECAAAAAcABAgAAAAHBAQIAAAABwgECAIECACEIuwFAAAAAAbwBQAAAAAS9AUAAAAAEvgFAAAAAAb8BQAAAAAHAAUAAAAABwQFAAAAAAcIBQACCAgAhDQ4AAIQCACAnAACFAgAgKAAAhQIAIFkAAIUCACBaAACFAgAguwEQAAAAAbwBEAAAAAW9ARAAAAAFvgEQAAAAAb8BEAAAAAHAARAAAAABwQEQAAAAAcIBEACDAgAhCLsBAgAAAAG8AQIAAAAFvQECAAAABb4BAgAAAAG_AQIAAAABwAECAAAAAcEBAgAAAAHCAQIAhAIAIQi7ARAAAAABvAEQAAAABb0BEAAAAAW-ARAAAAABvwEQAAAAAcABEAAAAAHBARAAAAABwgEQAIUCACEMuwGAAAAAAb4BgAAAAAG_AYAAAAABwAGAAAAAAcEBgAAAAAHCAYAAAAABwwEBAAAAAcQBAQAAAAHFAQEAAAABxgGAAAAAAccBgAAAAAHIAYAAAAABCw4AAIQCACAnAACIAgAgKAAAiAIAILsBQAAAAAG8AUAAAAAFvQFAAAAABb4BQAAAAAG_AUAAAAABwAFAAAAAAcEBQAAAAAHCAUAAhwIAIQi7AUAAAAABvAFAAAAABb0BQAAAAAW-AUAAAAABvwFAAAAAAcABQAAAAAHBAUAAAAABwgFAAIgCACEODgAAhAIAICcAAIoCACAoAACKAgAguwEBAAAAAbwBAQAAAAW9AQEAAAAFvgEBAAAAAb8BAQAAAAHAAQEAAAABwQEBAAAAAcIBAQCJAgAhyQEBAAAAAcoBAQAAAAHLAQEAAAABC7sBAQAAAAG8AQEAAAAFvQEBAAAABb4BAQAAAAG_AQEAAAABwAEBAAAAAcEBAQAAAAHCAQEAigIAIckBAQAAAAHKAQEAAAABywEBAAAAAQ0OAACBAgAgJwAAjAIAICgAAIwCACBZAACMAgAgWgAAjAIAILsBEAAAAAG8ARAAAAAEvQEQAAAABL4BEAAAAAG_ARAAAAABwAEQAAAAAcEBEAAAAAHCARAAiwIAIQi7ARAAAAABvAEQAAAABL0BEAAAAAS-ARAAAAABvwEQAAAAAcABEAAAAAHBARAAAAABwgEQAIwCACEHDgAAgQIAICcAAI4CACAoAACOAgAguwEAAACkAQK8AQAAAKQBCL0BAAAApAEIwgEAAI0CpAEiBLsBAAAApAECvAEAAACkAQi9AQAAAKQBCMIBAACOAqQBIgcOAACBAgAgJwAAkAIAICgAAJACACC7AQAAAKIBArwBAAAAogEIvQEAAACiAQjCAQAAjwKiASIEuwEAAACiAQK8AQAAAKIBCL0BAAAAogEIwgEAAJACogEiDg4AAIECACAnAACSAgAgKAAAkgIAILsBAQAAAAG8AQEAAAAEvQEBAAAABL4BAQAAAAG_AQEAAAABwAEBAAAAAcEBAQAAAAHCAQEAkQIAIckBAQAAAAHKAQEAAAABywEBAAAAAQu7AQEAAAABvAEBAAAABL0BAQAAAAS-AQEAAAABvwEBAAAAAcABAQAAAAHBAQEAAAABwgEBAJICACHJAQEAAAABygEBAAAAAcsBAQAAAAEdCwAAnQIAIJ0BAACTAgAwngEAABcAEJ8BAACTAgAwoAEBAJcCACGiAQAAlAKiASKkAQAAlQKkASKlARAAlgIAIaYBAQCXAgAhpwEBAJcCACGoAQEAmAIAIakBAQCYAgAhqgEBAJgCACGrAQEAmAIAIawBAQCYAgAhrQEBAJgCACGuAQEAmAIAIa8BAQCYAgAhsAEBAJgCACGxAUAAmQIAIbIBAACaAgAgswEAAJoCACC0AQEAmAIAIbUBEACbAgAhtgEBAJgCACG3AUAAmQIAIbgBAQCXAgAhuQFAAJwCACG6AUAAnAIAIQS7AQAAAKIBArwBAAAAogEIvQEAAACiAQjCAQAAkAKiASIEuwEAAACkAQK8AQAAAKQBCL0BAAAApAEIwgEAAI4CpAEiCLsBEAAAAAG8ARAAAAAEvQEQAAAABL4BEAAAAAG_ARAAAAABwAEQAAAAAcEBEAAAAAHCARAAjAIAIQu7AQEAAAABvAEBAAAABL0BAQAAAAS-AQEAAAABvwEBAAAAAcABAQAAAAHBAQEAAAABwgEBAJICACHJAQEAAAABygEBAAAAAcsBAQAAAAELuwEBAAAAAbwBAQAAAAW9AQEAAAAFvgEBAAAAAb8BAQAAAAHAAQEAAAABwQEBAAAAAcIBAQCKAgAhyQEBAAAAAcoBAQAAAAHLAQEAAAABCLsBQAAAAAG8AUAAAAAFvQFAAAAABb4BQAAAAAG_AUAAAAABwAFAAAAAAcEBQAAAAAHCAUAAiAIAIQy7AYAAAAABvgGAAAAAAb8BgAAAAAHAAYAAAAABwQGAAAAAAcIBgAAAAAHDAQEAAAABxAEBAAAAAcUBAQAAAAHGAYAAAAABxwGAAAAAAcgBgAAAAAEIuwEQAAAAAbwBEAAAAAW9ARAAAAAFvgEQAAAAAb8BEAAAAAHAARAAAAABwQEQAAAAAcIBEACFAgAhCLsBQAAAAAG8AUAAAAAEvQFAAAAABL4BQAAAAAG_AUAAAAABwAFAAAAAAcEBQAAAAAHCAUAAggIAISwCAADrAgAgBgAAzgIAIAcAAM8CACAIAADkAgAgCQAA8wIAIAoAAOQCACAMAAD0AgAgnQEAAO4CADCeAQAADQAQnwEAAO4CADCgAQEAlwIAIaQBAADyAtkBIrkBQACcAgAhugFAAJwCACHMAQEAlwIAIc0BAQCXAgAhzgEBAJcCACHPAQIA7wIAIdEBAADwAtEBI9IBAQCYAgAh0wEBAJcCACHUAQgAtQIAIdUBCAC1AgAh1wEAAPEC1wEi2QEBAJgCACHaAQEAmAIAIdsBAQCYAgAh3AFAAJkCACHdAQEAmAIAId4BQACZAgAh3wFAAJkCACHgAUAAmQIAIeEBQACZAgAh4gFAAJkCACHjAUAAmQIAIeQBAQCYAgAh5QEBAJgCACHmAUAAmQIAIecBEACbAgAh6AEQAJsCACHpASAAtgIAIeoBQACZAgAhngIAAA0AIJ8CAAANACAjnQEAAJ4CADCeAQAA2wEAEJ8BAACeAgAwoAEBAPcBACGkAQAAowLZASK5AUAA_wEAIboBQAD_AQAhzAEBAPcBACHNAQEA9wEAIc4BAQD3AQAhzwECAJ8CACHRAQAAoALRASPSAQEA-wEAIdMBAQD3AQAh1AEIAKECACHVAQgAoQIAIdcBAACiAtcBItkBAQD7AQAh2gEBAPsBACHbAQEA-wEAIdwBQAD8AQAh3QEBAPsBACHeAUAA_AEAId8BQAD8AQAh4AFAAPwBACHhAUAA_AEAIeIBQAD8AQAh4wFAAPwBACHkAQEA-wEAIeUBAQD7AQAh5gFAAPwBACHnARAA_gEAIegBEAD-AQAh6QEgAKQCACHqAUAA_AEAIQ0OAACEAgAgJwAAhAIAICgAAIQCACBZAACwAgAgWgAAhAIAILsBAgAAAAG8AQIAAAAFvQECAAAABb4BAgAAAAG_AQIAAAABwAECAAAAAcEBAgAAAAHCAQIArwIAIQcOAACEAgAgJwAArgIAICgAAK4CACC7AQAAANEBA7wBAAAA0QEJvQEAAADRAQnCAQAArQLRASMNDgAAgQIAICcAAKwCACAoAACsAgAgWQAArAIAIFoAAKwCACC7AQgAAAABvAEIAAAABL0BCAAAAAS-AQgAAAABvwEIAAAAAcABCAAAAAHBAQgAAAABwgEIAKsCACEHDgAAgQIAICcAAKoCACAoAACqAgAguwEAAADXAQK8AQAAANcBCL0BAAAA1wEIwgEAAKkC1wEiBw4AAIECACAnAACoAgAgKAAAqAIAILsBAAAA2QECvAEAAADZAQi9AQAAANkBCMIBAACnAtkBIgUOAACBAgAgJwAApgIAICgAAKYCACC7ASAAAAABwgEgAKUCACEFDgAAgQIAICcAAKYCACAoAACmAgAguwEgAAAAAcIBIAClAgAhArsBIAAAAAHCASAApgIAIQcOAACBAgAgJwAAqAIAICgAAKgCACC7AQAAANkBArwBAAAA2QEIvQEAAADZAQjCAQAApwLZASIEuwEAAADZAQK8AQAAANkBCL0BAAAA2QEIwgEAAKgC2QEiBw4AAIECACAnAACqAgAgKAAAqgIAILsBAAAA1wECvAEAAADXAQi9AQAAANcBCMIBAACpAtcBIgS7AQAAANcBArwBAAAA1wEIvQEAAADXAQjCAQAAqgLXASINDgAAgQIAICcAAKwCACAoAACsAgAgWQAArAIAIFoAAKwCACC7AQgAAAABvAEIAAAABL0BCAAAAAS-AQgAAAABvwEIAAAAAcABCAAAAAHBAQgAAAABwgEIAKsCACEIuwEIAAAAAbwBCAAAAAS9AQgAAAAEvgEIAAAAAb8BCAAAAAHAAQgAAAABwQEIAAAAAcIBCACsAgAhBw4AAIQCACAnAACuAgAgKAAArgIAILsBAAAA0QEDvAEAAADRAQm9AQAAANEBCcIBAACtAtEBIwS7AQAAANEBA7wBAAAA0QEJvQEAAADRAQnCAQAArgLRASMNDgAAhAIAICcAAIQCACAoAACEAgAgWQAAsAIAIFoAAIQCACC7AQIAAAABvAECAAAABb0BAgAAAAW-AQIAAAABvwECAAAAAcABAgAAAAHBAQIAAAABwgECAK8CACEIuwEIAAAAAbwBCAAAAAW9AQgAAAAFvgEIAAAAAb8BCAAAAAHAAQgAAAABwQEIAAAAAcIBCACwAgAhEJ0BAACxAgAwngEAALsBABCfAQAAsQIAMKABAQD3AQAhuQFAAP8BACG6AUAA_wEAIekBIACkAgAh6gFAAPwBACHrAQEA9wEAIewBAQD3AQAh7QEIAKECACHuAQgAoQIAIe8BAQD3AQAh8AEgAKQCACHxAQIAsgIAIfIBIACkAgAhDQ4AAIECACAnAACBAgAgKAAAgQIAIFkAAKwCACBaAACBAgAguwECAAAAAbwBAgAAAAS9AQIAAAAEvgECAAAAAb8BAgAAAAHAAQIAAAABwQECAAAAAcIBAgCzAgAhDQ4AAIECACAnAACBAgAgKAAAgQIAIFkAAKwCACBaAACBAgAguwECAAAAAbwBAgAAAAS9AQIAAAAEvgECAAAAAb8BAgAAAAHAAQIAAAABwQECAAAAAcIBAgCzAgAhEgUAALgCACANAAC5AgAgnQEAALQCADCeAQAACAAQnwEAALQCADCgAQEAlwIAIbkBQACcAgAhugFAAJwCACHpASAAtgIAIeoBQACZAgAh6wEBAJcCACHsAQEAlwIAIe0BCAC1AgAh7gEIALUCACHvAQEAlwIAIfABIAC2AgAh8QECALcCACHyASAAtgIAIQi7AQgAAAABvAEIAAAABL0BCAAAAAS-AQgAAAABvwEIAAAAAcABCAAAAAHBAQgAAAABwgEIAKwCACECuwEgAAAAAcIBIACmAgAhCLsBAgAAAAG8AQIAAAAEvQECAAAABL4BAgAAAAG_AQIAAAABwAECAAAAAcEBAgAAAAHCAQIAgQIAIQPzAQAABQAg9AEAAAUAIPUBAAAFACAD8wEAAA0AIPQBAAANACD1AQAADQAgEJ0BAAC6AgAwngEAAKMBABCfAQAAugIAMKABAQD3AQAhpAEAALwC-gEiuQFAAP8BACG6AUAA_wEAIdoBAQD7AQAh6QEgAKQCACHqAUAA_AEAIfYBAQD3AQAh-AEAALsC-AEi-gEIAL0CACH7AQgAvQIAIfwBQAD8AQAh_QEBAPsBACEHDgAAgQIAICcAAMICACAoAADCAgAguwEAAAD4AQK8AQAAAPgBCL0BAAAA-AEIwgEAAMEC-AEiBw4AAIECACAnAADAAgAgKAAAwAIAILsBAAAA-gECvAEAAAD6AQi9AQAAAPoBCMIBAAC_AvoBIg0OAACEAgAgJwAAsAIAICgAALACACBZAACwAgAgWgAAsAIAILsBCAAAAAG8AQgAAAAFvQEIAAAABb4BCAAAAAG_AQgAAAABwAEIAAAAAcEBCAAAAAHCAQgAvgIAIQ0OAACEAgAgJwAAsAIAICgAALACACBZAACwAgAgWgAAsAIAILsBCAAAAAG8AQgAAAAFvQEIAAAABb4BCAAAAAG_AQgAAAABwAEIAAAAAcEBCAAAAAHCAQgAvgIAIQcOAACBAgAgJwAAwAIAICgAAMACACC7AQAAAPoBArwBAAAA-gEIvQEAAAD6AQjCAQAAvwL6ASIEuwEAAAD6AQK8AQAAAPoBCL0BAAAA-gEIwgEAAMAC-gEiBw4AAIECACAnAADCAgAgKAAAwgIAILsBAAAA-AECvAEAAAD4AQi9AQAAAPgBCMIBAADBAvgBIgS7AQAAAPgBArwBAAAA-AEIvQEAAAD4AQjCAQAAwgL4ASIUnQEAAMMCADCeAQAAiQEAEJ8BAADDAgAwoAEBAPcBACG5AUAA_wEAIboBQAD_AQAh6QEgAKQCACHqAUAA_AEAIfoBCAC9AgAh-wEIAL0CACH8AUAA_AEAIf4BAQD3AQAh_wEBAPsBACGAAgIAsgIAIYICAADEAoICIoMCAQD7AQAhhAIBAPsBACGFAkAA_AEAIYcCAADFAocCIogCAQD3AQAhBw4AAIECACAnAADJAgAgKAAAyQIAILsBAAAAggICvAEAAACCAgi9AQAAAIICCMIBAADIAoICIgcOAACBAgAgJwAAxwIAICgAAMcCACC7AQAAAIcCArwBAAAAhwIIvQEAAACHAgjCAQAAxgKHAiIHDgAAgQIAICcAAMcCACAoAADHAgAguwEAAACHAgK8AQAAAIcCCL0BAAAAhwIIwgEAAMYChwIiBLsBAAAAhwICvAEAAACHAgi9AQAAAIcCCMIBAADHAocCIgcOAACBAgAgJwAAyQIAICgAAMkCACC7AQAAAIICArwBAAAAggIIvQEAAACCAgjCAQAAyAKCAiIEuwEAAACCAgK8AQAAAIICCL0BAAAAggIIwgEAAMkCggIiFwEAAM4CACAHAADPAgAgDQAAuQIAIJ0BAADKAgAwngEAAAMAEJ8BAADKAgAwoAEBAJcCACG5AUAAnAIAIboBQACcAgAh6QEgALYCACHqAUAAmQIAIfoBCADNAgAh-wEIAM0CACH8AUAAmQIAIf4BAQCXAgAh_wEBAJgCACGAAgIAtwIAIYICAADLAoICIoMCAQCYAgAhhAIBAJgCACGFAkAAmQIAIYcCAADMAocCIogCAQCXAgAhBLsBAAAAggICvAEAAACCAgi9AQAAAIICCMIBAADJAoICIgS7AQAAAIcCArwBAAAAhwIIvQEAAACHAgjCAQAAxwKHAiIIuwEIAAAAAbwBCAAAAAW9AQgAAAAFvgEIAAAAAb8BCAAAAAHAAQgAAAABwQEIAAAAAcIBCACwAgAhGgIAAOsCACANAAC5AgAgEAAAuQIAIBEAALkCACASAADsAgAgFAAA7QIAIJ0BAADnAgAwngEAABMAEJ8BAADnAgAwoAEBAJcCACGkAQAA6gKdAiK5AUAAnAIAIboBQACcAgAh6QEgALYCACHqAUAAmQIAIesBAQCXAgAhkwIBAJcCACGUAgEAmAIAIZUCAQCYAgAhlgIBAJgCACGYAgAA6AKYAiKZAiAAtgIAIZsCAADpApsCIp0CIAC2AgAhngIAABMAIJ8CAAATACAVAgAA6wIAIA0AALkCACAPAADzAgAgnQEAAPUCADCeAQAABQAQnwEAAPUCADCgAQEAlwIAIaQBAAD3AvoBIrkBQACcAgAhugFAAJwCACHaAQEAmAIAIekBIAC2AgAh6gFAAJkCACH2AQEAlwIAIfgBAAD2AvgBIvoBCADNAgAh-wEIAM0CACH8AUAAmQIAIf0BAQCYAgAhngIAAAUAIJ8CAAAFACALnQEAANACADCeAQAAcQAQnwEAANACADCgAQEA9wEAIbkBQAD_AQAhigIAANECigIiiwIBAPcBACGMAgEA-wEAIY0CAQD3AQAhjgIAAP0BACCPAgEA-wEAIQcOAACBAgAgJwAA0wIAICgAANMCACC7AQAAAIoCArwBAAAAigIIvQEAAACKAgjCAQAA0gKKAiIHDgAAgQIAICcAANMCACAoAADTAgAguwEAAACKAgK8AQAAAIoCCL0BAAAAigIIwgEAANICigIiBLsBAAAAigICvAEAAACKAgi9AQAAAIoCCMIBAADTAooCIgudAQAA1AIAMJ4BAABZABCfAQAA1AIAMKABAQD3AQAhuQFAAP8BACH4AQAA1QKRAiKIAgEA9wEAIY0CAQD3AQAhjgIAAP0BACCRAgEA9wEAIZICIACkAgAhBw4AAIECACAnAADXAgAgKAAA1wIAILsBAAAAkQICvAEAAACRAgi9AQAAAJECCMIBAADWApECIgcOAACBAgAgJwAA1wIAICgAANcCACC7AQAAAJECArwBAAAAkQIIvQEAAACRAgjCAQAA1gKRAiIEuwEAAACRAgK8AQAAAJECCL0BAAAAkQIIwgEAANcCkQIiEp0BAADYAgAwngEAAEMAEJ8BAADYAgAwoAEBAPcBACGkAQAA2wKdAiK5AUAA_wEAIboBQAD_AQAh6QEgAKQCACHqAUAA_AEAIesBAQD3AQAhkwIBAPcBACGUAgEA-wEAIZUCAQD7AQAhlgIBAPsBACGYAgAA2QKYAiKZAiAApAIAIZsCAADaApsCIp0CIACkAgAhBw4AAIECACAnAADhAgAgKAAA4QIAILsBAAAAmAICvAEAAACYAgi9AQAAAJgCCMIBAADgApgCIgcOAACBAgAgJwAA3wIAICgAAN8CACC7AQAAAJsCArwBAAAAmwIIvQEAAACbAgjCAQAA3gKbAiIHDgAAgQIAICcAAN0CACAoAADdAgAguwEAAACdAgK8AQAAAJ0CCL0BAAAAnQIIwgEAANwCnQIiBw4AAIECACAnAADdAgAgKAAA3QIAILsBAAAAnQICvAEAAACdAgi9AQAAAJ0CCMIBAADcAp0CIgS7AQAAAJ0CArwBAAAAnQIIvQEAAACdAgjCAQAA3QKdAiIHDgAAgQIAICcAAN8CACAoAADfAgAguwEAAACbAgK8AQAAAJsCCL0BAAAAmwIIwgEAAN4CmwIiBLsBAAAAmwICvAEAAACbAgi9AQAAAJsCCMIBAADfApsCIgcOAACBAgAgJwAA4QIAICgAAOECACC7AQAAAJgCArwBAAAAmAIIvQEAAACYAgjCAQAA4AKYAiIEuwEAAACYAgK8AQAAAJgCCL0BAAAAmAIIwgEAAOECmAIiDBMAAOQCACCdAQAA4gIAMJ4BAAAmABCfAQAA4gIAMKABAQCXAgAhuQFAAJwCACGKAgAA4wKKAiKLAgEAlwIAIYwCAQCYAgAhjQIBAJcCACGOAgAAmgIAII8CAQCYAgAhBLsBAAAAigICvAEAAACKAgi9AQAAAIoCCMIBAADTAooCIhoCAADrAgAgDQAAuQIAIBAAALkCACARAAC5AgAgEgAA7AIAIBQAAO0CACCdAQAA5wIAMJ4BAAATABCfAQAA5wIAMKABAQCXAgAhpAEAAOoCnQIiuQFAAJwCACG6AUAAnAIAIekBIAC2AgAh6gFAAJkCACHrAQEAlwIAIZMCAQCXAgAhlAIBAJgCACGVAgEAmAIAIZYCAQCYAgAhmAIAAOgCmAIimQIgALYCACGbAgAA6QKbAiKdAiAAtgIAIZ4CAAATACCfAgAAEwAgDAEAAM4CACCdAQAA5QIAMJ4BAAAiABCfAQAA5QIAMKABAQCXAgAhuQFAAJwCACH4AQAA5gKRAiKIAgEAlwIAIY0CAQCXAgAhjgIAAJoCACCRAgEAlwIAIZICIAC2AgAhBLsBAAAAkQICvAEAAACRAgi9AQAAAJECCMIBAADXApECIhgCAADrAgAgDQAAuQIAIBAAALkCACARAAC5AgAgEgAA7AIAIBQAAO0CACCdAQAA5wIAMJ4BAAATABCfAQAA5wIAMKABAQCXAgAhpAEAAOoCnQIiuQFAAJwCACG6AUAAnAIAIekBIAC2AgAh6gFAAJkCACHrAQEAlwIAIZMCAQCXAgAhlAIBAJgCACGVAgEAmAIAIZYCAQCYAgAhmAIAAOgCmAIimQIgALYCACGbAgAA6QKbAiKdAiAAtgIAIQS7AQAAAJgCArwBAAAAmAIIvQEAAACYAgjCAQAA4QKYAiIEuwEAAACbAgK8AQAAAJsCCL0BAAAAmwIIwgEAAN8CmwIiBLsBAAAAnQICvAEAAACdAgi9AQAAAJ0CCMIBAADdAp0CIhkBAADOAgAgBwAAzwIAIA0AALkCACCdAQAAygIAMJ4BAAADABCfAQAAygIAMKABAQCXAgAhuQFAAJwCACG6AUAAnAIAIekBIAC2AgAh6gFAAJkCACH6AQgAzQIAIfsBCADNAgAh_AFAAJkCACH-AQEAlwIAIf8BAQCYAgAhgAICALcCACGCAgAAywKCAiKDAgEAmAIAIYQCAQCYAgAhhQJAAJkCACGHAgAAzAKHAiKIAgEAlwIAIZ4CAAADACCfAgAAAwAgA_MBAAAiACD0AQAAIgAg9QEAACIAIAPzAQAAJgAg9AEAACYAIPUBAAAmACAqAgAA6wIAIAYAAM4CACAHAADPAgAgCAAA5AIAIAkAAPMCACAKAADkAgAgDAAA9AIAIJ0BAADuAgAwngEAAA0AEJ8BAADuAgAwoAEBAJcCACGkAQAA8gLZASK5AUAAnAIAIboBQACcAgAhzAEBAJcCACHNAQEAlwIAIc4BAQCXAgAhzwECAO8CACHRAQAA8ALRASPSAQEAmAIAIdMBAQCXAgAh1AEIALUCACHVAQgAtQIAIdcBAADxAtcBItkBAQCYAgAh2gEBAJgCACHbAQEAmAIAIdwBQACZAgAh3QEBAJgCACHeAUAAmQIAId8BQACZAgAh4AFAAJkCACHhAUAAmQIAIeIBQACZAgAh4wFAAJkCACHkAQEAmAIAIeUBAQCYAgAh5gFAAJkCACHnARAAmwIAIegBEACbAgAh6QEgALYCACHqAUAAmQIAIQi7AQIAAAABvAECAAAABb0BAgAAAAW-AQIAAAABvwECAAAAAcABAgAAAAHBAQIAAAABwgECAIQCACEEuwEAAADRAQO8AQAAANEBCb0BAAAA0QEJwgEAAK4C0QEjBLsBAAAA1wECvAEAAADXAQi9AQAAANcBCMIBAACqAtcBIgS7AQAAANkBArwBAAAA2QEIvQEAAADZAQjCAQAAqALZASIUBQAAuAIAIA0AALkCACCdAQAAtAIAMJ4BAAAIABCfAQAAtAIAMKABAQCXAgAhuQFAAJwCACG6AUAAnAIAIekBIAC2AgAh6gFAAJkCACHrAQEAlwIAIewBAQCXAgAh7QEIALUCACHuAQgAtQIAIe8BAQCXAgAh8AEgALYCACHxAQIAtwIAIfIBIAC2AgAhngIAAAgAIJ8CAAAIACAfCwAAnQIAIJ0BAACTAgAwngEAABcAEJ8BAACTAgAwoAEBAJcCACGiAQAAlAKiASKkAQAAlQKkASKlARAAlgIAIaYBAQCXAgAhpwEBAJcCACGoAQEAmAIAIakBAQCYAgAhqgEBAJgCACGrAQEAmAIAIawBAQCYAgAhrQEBAJgCACGuAQEAmAIAIa8BAQCYAgAhsAEBAJgCACGxAUAAmQIAIbIBAACaAgAgswEAAJoCACC0AQEAmAIAIbUBEACbAgAhtgEBAJgCACG3AUAAmQIAIbgBAQCXAgAhuQFAAJwCACG6AUAAnAIAIZ4CAAAXACCfAgAAFwAgEwIAAOsCACANAAC5AgAgDwAA8wIAIJ0BAAD1AgAwngEAAAUAEJ8BAAD1AgAwoAEBAJcCACGkAQAA9wL6ASK5AUAAnAIAIboBQACcAgAh2gEBAJgCACHpASAAtgIAIeoBQACZAgAh9gEBAJcCACH4AQAA9gL4ASL6AQgAzQIAIfsBCADNAgAh_AFAAJkCACH9AQEAmAIAIQS7AQAAAPgBArwBAAAA-AEIvQEAAAD4AQjCAQAAwgL4ASIEuwEAAAD6AQK8AQAAAPoBCL0BAAAA-gEIwgEAAMAC-gEiAAAAAAAAAaYCAQAAAAEBpgIAAACiAQIBpgIAAACkAQIFpgIQAAAAAakCEAAAAAGqAhAAAAABqwIQAAAAAawCEAAAAAEBpgIBAAAAAQGmAkAAAAABBaYCEAAAAAGpAhAAAAABqgIQAAAAAasCEAAAAAGsAhAAAAABAaYCQAAAAAEFIQAAmgUAICIAAJ0FACCgAgAAmwUAIKECAACcBQAgpAIAAA8AIAMhAACaBQAgoAIAAJsFACCkAgAADwAgGwIAANUEACAGAAD9AwAgBwAA_gMAIAgAAP0DACAJAADYBAAgCgAA_QMAIAwAANkEACDPAQAA-AIAINEBAAD4AgAg0gEAAPgCACDZAQAA-AIAINoBAAD4AgAg2wEAAPgCACDcAQAA-AIAIN0BAAD4AgAg3gEAAPgCACDfAQAA-AIAIOABAAD4AgAg4QEAAPgCACDiAQAA-AIAIOMBAAD4AgAg5AEAAPgCACDlAQAA-AIAIOYBAAD4AgAg5wEAAPgCACDoAQAA-AIAIOoBAAD4AgAgAAAAAAAFpgICAAAAAakCAgAAAAGqAgIAAAABqwICAAAAAawCAgAAAAEBpgIAAADRAQMFpgIIAAAAAakCCAAAAAGqAggAAAABqwIIAAAAAawCCAAAAAEBpgIAAADXAQIBpgIAAADZAQIBpgIgAAAAAQUhAACGBQAgIgAAmAUAIKACAACHBQAgoQIAAJcFACCkAgAAAQAgByEAAIQFACAiAACVBQAgoAIAAIUFACChAgAAlAUAIKICAAAFACCjAgAABQAgpAIAAAsAIAchAACCBQAgIgAAkgUAIKACAACDBQAgoQIAAJEFACCiAgAAAwAgowIAAAMAIKQCAAB0ACAHIQAAgAUAICIAAI8FACCgAgAAgQUAIKECAACOBQAgogIAABMAIKMCAAATACCkAgAAAQAgByEAAP4EACAiAACMBQAgoAIAAP8EACChAgAAiwUAIKICAAAIACCjAgAACAAgpAIAAKYBACAHIQAA_AQAICIAAIkFACCgAgAA_QQAIKECAACIBQAgogIAABMAIKMCAAATACCkAgAAAQAgByEAAJsDACAiAACeAwAgoAIAAJwDACChAgAAnQMAIKICAAAXACCjAgAAFwAgpAIAAN4BACAYoAEBAAAAAaIBAAAAogECpAEAAACkAQKlARAAAAABpgEBAAAAAacBAQAAAAGoAQEAAAABqQEBAAAAAaoBAQAAAAGrAQEAAAABrAEBAAAAAa0BAQAAAAGuAQEAAAABrwEBAAAAAbABAQAAAAGxAUAAAAABsgGAAAAAAbMBgAAAAAG0AQEAAAABtQEQAAAAAbYBAQAAAAG3AUAAAAABuQFAAAAAAboBQAAAAAECAAAA3gEAICEAAJsDACADAAAAFwAgIQAAmwMAICIAAJ8DACAaAAAAFwAgGgAAnwMAIKABAQD-AgAhogEAAP8CogEipAEAAIADpAEipQEQAIEDACGmAQEA_gIAIacBAQD-AgAhqAEBAIIDACGpAQEAggMAIaoBAQCCAwAhqwEBAIIDACGsAQEAggMAIa0BAQCCAwAhrgEBAIIDACGvAQEAggMAIbABAQCCAwAhsQFAAIMDACGyAYAAAAABswGAAAAAAbQBAQCCAwAhtQEQAIQDACG2AQEAggMAIbcBQACDAwAhuQFAAIUDACG6AUAAhQMAIRigAQEA_gIAIaIBAAD_AqIBIqQBAACAA6QBIqUBEACBAwAhpgEBAP4CACGnAQEA_gIAIagBAQCCAwAhqQEBAIIDACGqAQEAggMAIasBAQCCAwAhrAEBAIIDACGtAQEAggMAIa4BAQCCAwAhrwEBAIIDACGwAQEAggMAIbEBQACDAwAhsgGAAAAAAbMBgAAAAAG0AQEAggMAIbUBEACEAwAhtgEBAIIDACG3AUAAgwMAIbkBQACFAwAhugFAAIUDACEDIQAAhgUAIKACAACHBQAgpAIAAAEAIAMhAACEBQAgoAIAAIUFACCkAgAACwAgAyEAAIIFACCgAgAAgwUAIKQCAAB0ACADIQAAgAUAIKACAACBBQAgpAIAAAEAIAMhAAD-BAAgoAIAAP8EACCkAgAApgEAIAMhAAD8BAAgoAIAAP0EACCkAgAAAQAgAyEAAJsDACCgAgAAnAMAIKQCAADeAQAgAAAAAAAFpgICAAAAAakCAgAAAAGqAgIAAAABqwICAAAAAawCAgAAAAELIQAAuwMAMCIAAMADADCgAgAAvAMAMKECAAC9AwAwogIAAL8DADCjAgAAvwMAMKQCAAC_AwAwpQIAAL4DACCmAgAAvwMAMKcCAADBAwAwqAIAAMIDADALIQAArwMAMCIAALQDADCgAgAAsAMAMKECAACxAwAwogIAALMDADCjAgAAswMAMKQCAACzAwAwpQIAALIDACCmAgAAswMAMKcCAAC1AwAwqAIAALYDADAlAgAAogMAIAYAAKADACAHAAChAwAgCAAAowMAIAoAAKUDACAMAACmAwAgoAEBAAAAAaQBAAAA2QECuQFAAAAAAboBQAAAAAHMAQEAAAABzQEBAAAAAc4BAQAAAAHPAQIAAAAB0QEAAADRAQPSAQEAAAAB0wEBAAAAAdQBCAAAAAHVAQgAAAAB1wEAAADXAQLZAQEAAAAB2gEBAAAAAdsBAQAAAAHcAUAAAAAB3gFAAAAAAd8BQAAAAAHgAUAAAAAB4QFAAAAAAeIBQAAAAAHjAUAAAAAB5AEBAAAAAeUBAQAAAAHmAUAAAAAB5wEQAAAAAegBEAAAAAHpASAAAAAB6gFAAAAAAQIAAAAPACAhAAC6AwAgAwAAAA8AICEAALoDACAiAAC5AwAgARoAAPsEADAqAgAA6wIAIAYAAM4CACAHAADPAgAgCAAA5AIAIAkAAPMCACAKAADkAgAgDAAA9AIAIJ0BAADuAgAwngEAAA0AEJ8BAADuAgAwoAEBAAAAAaQBAADyAtkBIrkBQACcAgAhugFAAJwCACHMAQEAlwIAIc0BAQCXAgAhzgEBAJcCACHPAQIA7wIAIdEBAADwAtEBI9IBAQCYAgAh0wEBAJcCACHUAQgAtQIAIdUBCAC1AgAh1wEAAPEC1wEi2QEBAJgCACHaAQEAmAIAIdsBAQCYAgAh3AFAAJkCACHdAQEAmAIAId4BQACZAgAh3wFAAJkCACHgAUAAmQIAIeEBQACZAgAh4gFAAJkCACHjAUAAmQIAIeQBAQCYAgAh5QEBAJgCACHmAUAAmQIAIecBEACbAgAh6AEQAJsCACHpASAAtgIAIeoBQACZAgAhAgAAAA8AIBoAALkDACACAAAAtwMAIBoAALgDACAjnQEAALYDADCeAQAAtwMAEJ8BAAC2AwAwoAEBAJcCACGkAQAA8gLZASK5AUAAnAIAIboBQACcAgAhzAEBAJcCACHNAQEAlwIAIc4BAQCXAgAhzwECAO8CACHRAQAA8ALRASPSAQEAmAIAIdMBAQCXAgAh1AEIALUCACHVAQgAtQIAIdcBAADxAtcBItkBAQCYAgAh2gEBAJgCACHbAQEAmAIAIdwBQACZAgAh3QEBAJgCACHeAUAAmQIAId8BQACZAgAh4AFAAJkCACHhAUAAmQIAIeIBQACZAgAh4wFAAJkCACHkAQEAmAIAIeUBAQCYAgAh5gFAAJkCACHnARAAmwIAIegBEACbAgAh6QEgALYCACHqAUAAmQIAISOdAQAAtgMAMJ4BAAC3AwAQnwEAALYDADCgAQEAlwIAIaQBAADyAtkBIrkBQACcAgAhugFAAJwCACHMAQEAlwIAIc0BAQCXAgAhzgEBAJcCACHPAQIA7wIAIdEBAADwAtEBI9IBAQCYAgAh0wEBAJcCACHUAQgAtQIAIdUBCAC1AgAh1wEAAPEC1wEi2QEBAJgCACHaAQEAmAIAIdsBAQCYAgAh3AFAAJkCACHdAQEAmAIAId4BQACZAgAh3wFAAJkCACHgAUAAmQIAIeEBQACZAgAh4gFAAJkCACHjAUAAmQIAIeQBAQCYAgAh5QEBAJgCACHmAUAAmQIAIecBEACbAgAh6AEQAJsCACHpASAAtgIAIeoBQACZAgAhH6ABAQD-AgAhpAEAAJID2QEiuQFAAIUDACG6AUAAhQMAIcwBAQD-AgAhzQEBAP4CACHOAQEA_gIAIc8BAgCOAwAh0QEAAI8D0QEj0gEBAIIDACHTAQEA_gIAIdQBCACQAwAh1QEIAJADACHXAQAAkQPXASLZAQEAggMAIdoBAQCCAwAh2wEBAIIDACHcAUAAgwMAId4BQACDAwAh3wFAAIMDACHgAUAAgwMAIeEBQACDAwAh4gFAAIMDACHjAUAAgwMAIeQBAQCCAwAh5QEBAIIDACHmAUAAgwMAIecBEACEAwAh6AEQAIQDACHpASAAkwMAIeoBQACDAwAhJQIAAJYDACAGAACUAwAgBwAAlQMAIAgAAJcDACAKAACZAwAgDAAAmgMAIKABAQD-AgAhpAEAAJID2QEiuQFAAIUDACG6AUAAhQMAIcwBAQD-AgAhzQEBAP4CACHOAQEA_gIAIc8BAgCOAwAh0QEAAI8D0QEj0gEBAIIDACHTAQEA_gIAIdQBCACQAwAh1QEIAJADACHXAQAAkQPXASLZAQEAggMAIdoBAQCCAwAh2wEBAIIDACHcAUAAgwMAId4BQACDAwAh3wFAAIMDACHgAUAAgwMAIeEBQACDAwAh4gFAAIMDACHjAUAAgwMAIeQBAQCCAwAh5QEBAIIDACHmAUAAgwMAIecBEACEAwAh6AEQAIQDACHpASAAkwMAIeoBQACDAwAhJQIAAKIDACAGAACgAwAgBwAAoQMAIAgAAKMDACAKAAClAwAgDAAApgMAIKABAQAAAAGkAQAAANkBArkBQAAAAAG6AUAAAAABzAEBAAAAAc0BAQAAAAHOAQEAAAABzwECAAAAAdEBAAAA0QED0gEBAAAAAdMBAQAAAAHUAQgAAAAB1QEIAAAAAdcBAAAA1wEC2QEBAAAAAdoBAQAAAAHbAQEAAAAB3AFAAAAAAd4BQAAAAAHfAUAAAAAB4AFAAAAAAeEBQAAAAAHiAUAAAAAB4wFAAAAAAeQBAQAAAAHlAQEAAAAB5gFAAAAAAecBEAAAAAHoARAAAAAB6QEgAAAAAeoBQAAAAAEOAgAA1QMAIA0AANYDACCgAQEAAAABpAEAAAD6AQK5AUAAAAABugFAAAAAAdoBAQAAAAHpASAAAAAB6gFAAAAAAfYBAQAAAAH4AQAAAPgBAvoBCAAAAAH7AQgAAAAB_AFAAAAAAQIAAAALACAhAADUAwAgAwAAAAsAICEAANQDACAiAADIAwAgARoAAPoEADATAgAA6wIAIA0AALkCACAPAADzAgAgnQEAAPUCADCeAQAABQAQnwEAAPUCADCgAQEAAAABpAEAAPcC-gEiuQFAAJwCACG6AUAAnAIAIdoBAQAAAAHpASAAtgIAIeoBQACZAgAh9gEBAAAAAfgBAAD2AvgBIvoBCADNAgAh-wEIAM0CACH8AUAAmQIAIf0BAQCYAgAhAgAAAAsAIBoAAMgDACACAAAAwwMAIBoAAMQDACAQnQEAAMIDADCeAQAAwwMAEJ8BAADCAwAwoAEBAJcCACGkAQAA9wL6ASK5AUAAnAIAIboBQACcAgAh2gEBAJgCACHpASAAtgIAIeoBQACZAgAh9gEBAJcCACH4AQAA9gL4ASL6AQgAzQIAIfsBCADNAgAh_AFAAJkCACH9AQEAmAIAIRCdAQAAwgMAMJ4BAADDAwAQnwEAAMIDADCgAQEAlwIAIaQBAAD3AvoBIrkBQACcAgAhugFAAJwCACHaAQEAmAIAIekBIAC2AgAh6gFAAJkCACH2AQEAlwIAIfgBAAD2AvgBIvoBCADNAgAh-wEIAM0CACH8AUAAmQIAIf0BAQCYAgAhDKABAQD-AgAhpAEAAMYD-gEiuQFAAIUDACG6AUAAhQMAIdoBAQCCAwAh6QEgAJMDACHqAUAAgwMAIfYBAQD-AgAh-AEAAMUD-AEi-gEIAMcDACH7AQgAxwMAIfwBQACDAwAhAaYCAAAA-AECAaYCAAAA-gECBaYCCAAAAAGpAggAAAABqgIIAAAAAasCCAAAAAGsAggAAAABDgIAAMkDACANAADKAwAgoAEBAP4CACGkAQAAxgP6ASK5AUAAhQMAIboBQACFAwAh2gEBAIIDACHpASAAkwMAIeoBQACDAwAh9gEBAP4CACH4AQAAxQP4ASL6AQgAxwMAIfsBCADHAwAh_AFAAIMDACEHIQAA9AQAICIAAPgEACCgAgAA9QQAIKECAAD3BAAgogIAAAMAIKMCAAADACCkAgAAdAAgCyEAAMsDADAiAADPAwAwoAIAAMwDADChAgAAzQMAMKICAACzAwAwowIAALMDADCkAgAAswMAMKUCAADOAwAgpgIAALMDADCnAgAA0AMAMKgCAAC2AwAwJQIAAKIDACAGAACgAwAgCAAAowMAIAkAAKQDACAKAAClAwAgDAAApgMAIKABAQAAAAGkAQAAANkBArkBQAAAAAG6AUAAAAABzAEBAAAAAc0BAQAAAAHOAQEAAAABzwECAAAAAdEBAAAA0QED0gEBAAAAAdMBAQAAAAHUAQgAAAAB1QEIAAAAAdcBAAAA1wEC2gEBAAAAAdsBAQAAAAHcAUAAAAAB3QEBAAAAAd4BQAAAAAHfAUAAAAAB4AFAAAAAAeEBQAAAAAHiAUAAAAAB4wFAAAAAAeQBAQAAAAHlAQEAAAAB5gFAAAAAAecBEAAAAAHoARAAAAAB6QEgAAAAAeoBQAAAAAECAAAADwAgIQAA0wMAIAMAAAAPACAhAADTAwAgIgAA0gMAIAEaAAD2BAAwAgAAAA8AIBoAANIDACACAAAAtwMAIBoAANEDACAfoAEBAP4CACGkAQAAkgPZASK5AUAAhQMAIboBQACFAwAhzAEBAP4CACHNAQEA_gIAIc4BAQD-AgAhzwECAI4DACHRAQAAjwPRASPSAQEAggMAIdMBAQD-AgAh1AEIAJADACHVAQgAkAMAIdcBAACRA9cBItoBAQCCAwAh2wEBAIIDACHcAUAAgwMAId0BAQCCAwAh3gFAAIMDACHfAUAAgwMAIeABQACDAwAh4QFAAIMDACHiAUAAgwMAIeMBQACDAwAh5AEBAIIDACHlAQEAggMAIeYBQACDAwAh5wEQAIQDACHoARAAhAMAIekBIACTAwAh6gFAAIMDACElAgAAlgMAIAYAAJQDACAIAACXAwAgCQAAmAMAIAoAAJkDACAMAACaAwAgoAEBAP4CACGkAQAAkgPZASK5AUAAhQMAIboBQACFAwAhzAEBAP4CACHNAQEA_gIAIc4BAQD-AgAhzwECAI4DACHRAQAAjwPRASPSAQEAggMAIdMBAQD-AgAh1AEIAJADACHVAQgAkAMAIdcBAACRA9cBItoBAQCCAwAh2wEBAIIDACHcAUAAgwMAId0BAQCCAwAh3gFAAIMDACHfAUAAgwMAIeABQACDAwAh4QFAAIMDACHiAUAAgwMAIeMBQACDAwAh5AEBAIIDACHlAQEAggMAIeYBQACDAwAh5wEQAIQDACHoARAAhAMAIekBIACTAwAh6gFAAIMDACElAgAAogMAIAYAAKADACAIAACjAwAgCQAApAMAIAoAAKUDACAMAACmAwAgoAEBAAAAAaQBAAAA2QECuQFAAAAAAboBQAAAAAHMAQEAAAABzQEBAAAAAc4BAQAAAAHPAQIAAAAB0QEAAADRAQPSAQEAAAAB0wEBAAAAAdQBCAAAAAHVAQgAAAAB1wEAAADXAQLaAQEAAAAB2wEBAAAAAdwBQAAAAAHdAQEAAAAB3gFAAAAAAd8BQAAAAAHgAUAAAAAB4QFAAAAAAeIBQAAAAAHjAUAAAAAB5AEBAAAAAeUBAQAAAAHmAUAAAAAB5wEQAAAAAegBEAAAAAHpASAAAAAB6gFAAAAAAQ4CAADVAwAgDQAA1gMAIKABAQAAAAGkAQAAAPoBArkBQAAAAAG6AUAAAAAB2gEBAAAAAekBIAAAAAHqAUAAAAAB9gEBAAAAAfgBAAAA-AEC-gEIAAAAAfsBCAAAAAH8AUAAAAABAyEAAPQEACCgAgAA9QQAIKQCAAB0ACAEIQAAywMAMKACAADMAwAwpAIAALMDADClAgAAzgMAIAQhAAC7AwAwoAIAALwDADCkAgAAvwMAMKUCAAC-AwAgBCEAAK8DADCgAgAAsAMAMKQCAACzAwAwpQIAALIDACAAAAAAAAAAByEAAO8EACAiAADyBAAgoAIAAPAEACChAgAA8QQAIKICAAAIACCjAgAACAAgpAIAAKYBACADIQAA7wQAIKACAADwBAAgpAIAAKYBACAAAAAAAAGmAgAAAIICAgGmAgAAAIcCAgUhAADpBAAgIgAA7QQAIKACAADqBAAgoQIAAOwEACCkAgAAAQAgByEAAPUDACAiAAD4AwAgoAIAAPYDACChAgAA9wMAIKICAAAFACCjAgAABQAgpAIAAAsAIAshAADsAwAwIgAA8AMAMKACAADtAwAwoQIAAO4DADCiAgAAswMAMKMCAACzAwAwpAIAALMDADClAgAA7wMAIKYCAACzAwAwpwIAAPEDADCoAgAAtgMAMCUGAACgAwAgBwAAoQMAIAgAAKMDACAJAACkAwAgCgAApQMAIAwAAKYDACCgAQEAAAABpAEAAADZAQK5AUAAAAABugFAAAAAAcwBAQAAAAHNAQEAAAABzgEBAAAAAc8BAgAAAAHRAQAAANEBA9IBAQAAAAHTAQEAAAAB1AEIAAAAAdUBCAAAAAHXAQAAANcBAtkBAQAAAAHbAQEAAAAB3AFAAAAAAd0BAQAAAAHeAUAAAAAB3wFAAAAAAeABQAAAAAHhAUAAAAAB4gFAAAAAAeMBQAAAAAHkAQEAAAAB5QEBAAAAAeYBQAAAAAHnARAAAAAB6AEQAAAAAekBIAAAAAHqAUAAAAABAgAAAA8AICEAAPQDACADAAAADwAgIQAA9AMAICIAAPMDACABGgAA6wQAMAIAAAAPACAaAADzAwAgAgAAALcDACAaAADyAwAgH6ABAQD-AgAhpAEAAJID2QEiuQFAAIUDACG6AUAAhQMAIcwBAQD-AgAhzQEBAP4CACHOAQEA_gIAIc8BAgCOAwAh0QEAAI8D0QEj0gEBAIIDACHTAQEA_gIAIdQBCACQAwAh1QEIAJADACHXAQAAkQPXASLZAQEAggMAIdsBAQCCAwAh3AFAAIMDACHdAQEAggMAId4BQACDAwAh3wFAAIMDACHgAUAAgwMAIeEBQACDAwAh4gFAAIMDACHjAUAAgwMAIeQBAQCCAwAh5QEBAIIDACHmAUAAgwMAIecBEACEAwAh6AEQAIQDACHpASAAkwMAIeoBQACDAwAhJQYAAJQDACAHAACVAwAgCAAAlwMAIAkAAJgDACAKAACZAwAgDAAAmgMAIKABAQD-AgAhpAEAAJID2QEiuQFAAIUDACG6AUAAhQMAIcwBAQD-AgAhzQEBAP4CACHOAQEA_gIAIc8BAgCOAwAh0QEAAI8D0QEj0gEBAIIDACHTAQEA_gIAIdQBCACQAwAh1QEIAJADACHXAQAAkQPXASLZAQEAggMAIdsBAQCCAwAh3AFAAIMDACHdAQEAggMAId4BQACDAwAh3wFAAIMDACHgAUAAgwMAIeEBQACDAwAh4gFAAIMDACHjAUAAgwMAIeQBAQCCAwAh5QEBAIIDACHmAUAAgwMAIecBEACEAwAh6AEQAIQDACHpASAAkwMAIeoBQACDAwAhJQYAAKADACAHAAChAwAgCAAAowMAIAkAAKQDACAKAAClAwAgDAAApgMAIKABAQAAAAGkAQAAANkBArkBQAAAAAG6AUAAAAABzAEBAAAAAc0BAQAAAAHOAQEAAAABzwECAAAAAdEBAAAA0QED0gEBAAAAAdMBAQAAAAHUAQgAAAAB1QEIAAAAAdcBAAAA1wEC2QEBAAAAAdsBAQAAAAHcAUAAAAAB3QEBAAAAAd4BQAAAAAHfAUAAAAAB4AFAAAAAAeEBQAAAAAHiAUAAAAAB4wFAAAAAAeQBAQAAAAHlAQEAAAAB5gFAAAAAAecBEAAAAAHoARAAAAAB6QEgAAAAAeoBQAAAAAEODQAA1gMAIA8AAOEDACCgAQEAAAABpAEAAAD6AQK5AUAAAAABugFAAAAAAekBIAAAAAHqAUAAAAAB9gEBAAAAAfgBAAAA-AEC-gEIAAAAAfsBCAAAAAH8AUAAAAAB_QEBAAAAAQIAAAALACAhAAD1AwAgAwAAAAUAICEAAPUDACAiAAD5AwAgEAAAAAUAIA0AAMoDACAPAADgAwAgGgAA-QMAIKABAQD-AgAhpAEAAMYD-gEiuQFAAIUDACG6AUAAhQMAIekBIACTAwAh6gFAAIMDACH2AQEA_gIAIfgBAADFA_gBIvoBCADHAwAh-wEIAMcDACH8AUAAgwMAIf0BAQCCAwAhDg0AAMoDACAPAADgAwAgoAEBAP4CACGkAQAAxgP6ASK5AUAAhQMAIboBQACFAwAh6QEgAJMDACHqAUAAgwMAIfYBAQD-AgAh-AEAAMUD-AEi-gEIAMcDACH7AQgAxwMAIfwBQACDAwAh_QEBAIIDACEDIQAA6QQAIKACAADqBAAgpAIAAAEAIAMhAAD1AwAgoAIAAPYDACCkAgAACwAgBCEAAOwDADCgAgAA7QMAMKQCAACzAwAwpQIAAO8DACAKAgAA1QQAIA0AANoDACAQAADaAwAgEQAA2gMAIBIAANYEACAUAADXBAAg6gEAAPgCACCUAgAA-AIAIJUCAAD4AgAglgIAAPgCACAJAgAA1QQAIA0AANoDACAPAADYBAAg2gEAAPgCACDqAQAA-AIAIPoBAAD4AgAg-wEAAPgCACD8AQAA-AIAIP0BAAD4AgAgAAAAAaYCAAAAigICByEAAOQEACAiAADnBAAgoAIAAOUEACChAgAA5gQAIKICAAATACCjAgAAEwAgpAIAAAEAIAMhAADkBAAgoAIAAOUEACCkAgAAAQAgAAAAAaYCAAAAkQICBSEAAN8EACAiAADiBAAgoAIAAOAEACChAgAA4QQAIKQCAAABACADIQAA3wQAIKACAADgBAAgpAIAAAEAIAAAAAGmAgAAAJgCAgGmAgAAAJsCAgGmAgAAAJ0CAgchAADKBAAgIgAAzQQAIKACAADLBAAgoQIAAMwEACCiAgAAAwAgowIAAAMAIKQCAAB0ACALIQAAwQQAMCIAAMUEADCgAgAAwgQAMKECAADDBAAwogIAALMDADCjAgAAswMAMKQCAACzAwAwpQIAAMQEACCmAgAAswMAMKcCAADGBAAwqAIAALYDADALIQAAuAQAMCIAALwEADCgAgAAuQQAMKECAAC6BAAwogIAALMDADCjAgAAswMAMKQCAACzAwAwpQIAALsEACCmAgAAswMAMKcCAAC9BAAwqAIAALYDADALIQAArwQAMCIAALMEADCgAgAAsAQAMKECAACxBAAwogIAALMDADCjAgAAswMAMKQCAACzAwAwpQIAALIEACCmAgAAswMAMKcCAAC0BAAwqAIAALYDADALIQAAowQAMCIAAKgEADCgAgAApAQAMKECAAClBAAwogIAAKcEADCjAgAApwQAMKQCAACnBAAwpQIAAKYEACCmAgAApwQAMKcCAACpBAAwqAIAAKoEADALIQAAlwQAMCIAAJwEADCgAgAAmAQAMKECAACZBAAwogIAAJsEADCjAgAAmwQAMKQCAACbBAAwpQIAAJoEACCmAgAAmwQAMKcCAACdBAAwqAIAAJ4EADAHoAEBAAAAAbkBQAAAAAGKAgAAAIoCAosCAQAAAAGMAgEAAAABjQIBAAAAAY4CgAAAAAECAAAAKAAgIQAAogQAIAMAAAAoACAhAACiBAAgIgAAoQQAIAEaAADeBAAwDBMAAOQCACCdAQAA4gIAMJ4BAAAmABCfAQAA4gIAMKABAQAAAAG5AUAAnAIAIYoCAADjAooCIosCAQCXAgAhjAIBAJgCACGNAgEAlwIAIY4CAACaAgAgjwIBAJgCACECAAAAKAAgGgAAoQQAIAIAAACfBAAgGgAAoAQAIAudAQAAngQAMJ4BAACfBAAQnwEAAJ4EADCgAQEAlwIAIbkBQACcAgAhigIAAOMCigIiiwIBAJcCACGMAgEAmAIAIY0CAQCXAgAhjgIAAJoCACCPAgEAmAIAIQudAQAAngQAMJ4BAACfBAAQnwEAAJ4EADCgAQEAlwIAIbkBQACcAgAhigIAAOMCigIiiwIBAJcCACGMAgEAmAIAIY0CAQCXAgAhjgIAAJoCACCPAgEAmAIAIQegAQEA_gIAIbkBQACFAwAhigIAAIIEigIiiwIBAP4CACGMAgEAggMAIY0CAQD-AgAhjgKAAAAAAQegAQEA_gIAIbkBQACFAwAhigIAAIIEigIiiwIBAP4CACGMAgEAggMAIY0CAQD-AgAhjgKAAAAAAQegAQEAAAABuQFAAAAAAYoCAAAAigICiwIBAAAAAYwCAQAAAAGNAgEAAAABjgKAAAAAAQegAQEAAAABuQFAAAAAAfgBAAAAkQICjQIBAAAAAY4CgAAAAAGRAgEAAAABkgIgAAAAAQIAAAAkACAhAACuBAAgAwAAACQAICEAAK4EACAiAACtBAAgARoAAN0EADAMAQAAzgIAIJ0BAADlAgAwngEAACIAEJ8BAADlAgAwoAEBAAAAAbkBQACcAgAh-AEAAOYCkQIiiAIBAJcCACGNAgEAlwIAIY4CAACaAgAgkQIBAJcCACGSAiAAtgIAIQIAAAAkACAaAACtBAAgAgAAAKsEACAaAACsBAAgC50BAACqBAAwngEAAKsEABCfAQAAqgQAMKABAQCXAgAhuQFAAJwCACH4AQAA5gKRAiKIAgEAlwIAIY0CAQCXAgAhjgIAAJoCACCRAgEAlwIAIZICIAC2AgAhC50BAACqBAAwngEAAKsEABCfAQAAqgQAMKABAQCXAgAhuQFAAJwCACH4AQAA5gKRAiKIAgEAlwIAIY0CAQCXAgAhjgIAAJoCACCRAgEAlwIAIZICIAC2AgAhB6ABAQD-AgAhuQFAAIUDACH4AQAAiASRAiKNAgEA_gIAIY4CgAAAAAGRAgEA_gIAIZICIACTAwAhB6ABAQD-AgAhuQFAAIUDACH4AQAAiASRAiKNAgEA_gIAIY4CgAAAAAGRAgEA_gIAIZICIACTAwAhB6ABAQAAAAG5AUAAAAAB-AEAAACRAgKNAgEAAAABjgKAAAAAAZECAQAAAAGSAiAAAAABJQIAAKIDACAGAACgAwAgBwAAoQMAIAgAAKMDACAJAACkAwAgDAAApgMAIKABAQAAAAGkAQAAANkBArkBQAAAAAG6AUAAAAABzAEBAAAAAc0BAQAAAAHOAQEAAAABzwECAAAAAdEBAAAA0QED0gEBAAAAAdMBAQAAAAHUAQgAAAAB1QEIAAAAAdcBAAAA1wEC2QEBAAAAAdoBAQAAAAHbAQEAAAAB3AFAAAAAAd0BAQAAAAHeAUAAAAAB3wFAAAAAAeABQAAAAAHhAUAAAAAB4gFAAAAAAeMBQAAAAAHlAQEAAAAB5gFAAAAAAecBEAAAAAHoARAAAAAB6QEgAAAAAeoBQAAAAAECAAAADwAgIQAAtwQAIAMAAAAPACAhAAC3BAAgIgAAtgQAIAEaAADcBAAwAgAAAA8AIBoAALYEACACAAAAtwMAIBoAALUEACAfoAEBAP4CACGkAQAAkgPZASK5AUAAhQMAIboBQACFAwAhzAEBAP4CACHNAQEA_gIAIc4BAQD-AgAhzwECAI4DACHRAQAAjwPRASPSAQEAggMAIdMBAQD-AgAh1AEIAJADACHVAQgAkAMAIdcBAACRA9cBItkBAQCCAwAh2gEBAIIDACHbAQEAggMAIdwBQACDAwAh3QEBAIIDACHeAUAAgwMAId8BQACDAwAh4AFAAIMDACHhAUAAgwMAIeIBQACDAwAh4wFAAIMDACHlAQEAggMAIeYBQACDAwAh5wEQAIQDACHoARAAhAMAIekBIACTAwAh6gFAAIMDACElAgAAlgMAIAYAAJQDACAHAACVAwAgCAAAlwMAIAkAAJgDACAMAACaAwAgoAEBAP4CACGkAQAAkgPZASK5AUAAhQMAIboBQACFAwAhzAEBAP4CACHNAQEA_gIAIc4BAQD-AgAhzwECAI4DACHRAQAAjwPRASPSAQEAggMAIdMBAQD-AgAh1AEIAJADACHVAQgAkAMAIdcBAACRA9cBItkBAQCCAwAh2gEBAIIDACHbAQEAggMAIdwBQACDAwAh3QEBAIIDACHeAUAAgwMAId8BQACDAwAh4AFAAIMDACHhAUAAgwMAIeIBQACDAwAh4wFAAIMDACHlAQEAggMAIeYBQACDAwAh5wEQAIQDACHoARAAhAMAIekBIACTAwAh6gFAAIMDACElAgAAogMAIAYAAKADACAHAAChAwAgCAAAowMAIAkAAKQDACAMAACmAwAgoAEBAAAAAaQBAAAA2QECuQFAAAAAAboBQAAAAAHMAQEAAAABzQEBAAAAAc4BAQAAAAHPAQIAAAAB0QEAAADRAQPSAQEAAAAB0wEBAAAAAdQBCAAAAAHVAQgAAAAB1wEAAADXAQLZAQEAAAAB2gEBAAAAAdsBAQAAAAHcAUAAAAAB3QEBAAAAAd4BQAAAAAHfAUAAAAAB4AFAAAAAAeEBQAAAAAHiAUAAAAAB4wFAAAAAAeUBAQAAAAHmAUAAAAAB5wEQAAAAAegBEAAAAAHpASAAAAAB6gFAAAAAASUCAACiAwAgBgAAoAMAIAcAAKEDACAJAACkAwAgCgAApQMAIAwAAKYDACCgAQEAAAABpAEAAADZAQK5AUAAAAABugFAAAAAAcwBAQAAAAHNAQEAAAABzgEBAAAAAc8BAgAAAAHRAQAAANEBA9IBAQAAAAHTAQEAAAAB1AEIAAAAAdUBCAAAAAHXAQAAANcBAtkBAQAAAAHaAQEAAAAB3AFAAAAAAd0BAQAAAAHeAUAAAAAB3wFAAAAAAeABQAAAAAHhAUAAAAAB4gFAAAAAAeMBQAAAAAHkAQEAAAAB5QEBAAAAAeYBQAAAAAHnARAAAAAB6AEQAAAAAekBIAAAAAHqAUAAAAABAgAAAA8AICEAAMAEACADAAAADwAgIQAAwAQAICIAAL8EACABGgAA2wQAMAIAAAAPACAaAAC_BAAgAgAAALcDACAaAAC-BAAgH6ABAQD-AgAhpAEAAJID2QEiuQFAAIUDACG6AUAAhQMAIcwBAQD-AgAhzQEBAP4CACHOAQEA_gIAIc8BAgCOAwAh0QEAAI8D0QEj0gEBAIIDACHTAQEA_gIAIdQBCACQAwAh1QEIAJADACHXAQAAkQPXASLZAQEAggMAIdoBAQCCAwAh3AFAAIMDACHdAQEAggMAId4BQACDAwAh3wFAAIMDACHgAUAAgwMAIeEBQACDAwAh4gFAAIMDACHjAUAAgwMAIeQBAQCCAwAh5QEBAIIDACHmAUAAgwMAIecBEACEAwAh6AEQAIQDACHpASAAkwMAIeoBQACDAwAhJQIAAJYDACAGAACUAwAgBwAAlQMAIAkAAJgDACAKAACZAwAgDAAAmgMAIKABAQD-AgAhpAEAAJID2QEiuQFAAIUDACG6AUAAhQMAIcwBAQD-AgAhzQEBAP4CACHOAQEA_gIAIc8BAgCOAwAh0QEAAI8D0QEj0gEBAIIDACHTAQEA_gIAIdQBCACQAwAh1QEIAJADACHXAQAAkQPXASLZAQEAggMAIdoBAQCCAwAh3AFAAIMDACHdAQEAggMAId4BQACDAwAh3wFAAIMDACHgAUAAgwMAIeEBQACDAwAh4gFAAIMDACHjAUAAgwMAIeQBAQCCAwAh5QEBAIIDACHmAUAAgwMAIecBEACEAwAh6AEQAIQDACHpASAAkwMAIeoBQACDAwAhJQIAAKIDACAGAACgAwAgBwAAoQMAIAkAAKQDACAKAAClAwAgDAAApgMAIKABAQAAAAGkAQAAANkBArkBQAAAAAG6AUAAAAABzAEBAAAAAc0BAQAAAAHOAQEAAAABzwECAAAAAdEBAAAA0QED0gEBAAAAAdMBAQAAAAHUAQgAAAAB1QEIAAAAAdcBAAAA1wEC2QEBAAAAAdoBAQAAAAHcAUAAAAAB3QEBAAAAAd4BQAAAAAHfAUAAAAAB4AFAAAAAAeEBQAAAAAHiAUAAAAAB4wFAAAAAAeQBAQAAAAHlAQEAAAAB5gFAAAAAAecBEAAAAAHoARAAAAAB6QEgAAAAAeoBQAAAAAElAgAAogMAIAcAAKEDACAIAACjAwAgCQAApAMAIAoAAKUDACAMAACmAwAgoAEBAAAAAaQBAAAA2QECuQFAAAAAAboBQAAAAAHNAQEAAAABzgEBAAAAAc8BAgAAAAHRAQAAANEBA9IBAQAAAAHTAQEAAAAB1AEIAAAAAdUBCAAAAAHXAQAAANcBAtkBAQAAAAHaAQEAAAAB2wEBAAAAAdwBQAAAAAHdAQEAAAAB3gFAAAAAAd8BQAAAAAHgAUAAAAAB4QFAAAAAAeIBQAAAAAHjAUAAAAAB5AEBAAAAAeUBAQAAAAHmAUAAAAAB5wEQAAAAAegBEAAAAAHpASAAAAAB6gFAAAAAAQIAAAAPACAhAADJBAAgAwAAAA8AICEAAMkEACAiAADIBAAgARoAANoEADACAAAADwAgGgAAyAQAIAIAAAC3AwAgGgAAxwQAIB-gAQEA_gIAIaQBAACSA9kBIrkBQACFAwAhugFAAIUDACHNAQEA_gIAIc4BAQD-AgAhzwECAI4DACHRAQAAjwPRASPSAQEAggMAIdMBAQD-AgAh1AEIAJADACHVAQgAkAMAIdcBAACRA9cBItkBAQCCAwAh2gEBAIIDACHbAQEAggMAIdwBQACDAwAh3QEBAIIDACHeAUAAgwMAId8BQACDAwAh4AFAAIMDACHhAUAAgwMAIeIBQACDAwAh4wFAAIMDACHkAQEAggMAIeUBAQCCAwAh5gFAAIMDACHnARAAhAMAIegBEACEAwAh6QEgAJMDACHqAUAAgwMAISUCAACWAwAgBwAAlQMAIAgAAJcDACAJAACYAwAgCgAAmQMAIAwAAJoDACCgAQEA_gIAIaQBAACSA9kBIrkBQACFAwAhugFAAIUDACHNAQEA_gIAIc4BAQD-AgAhzwECAI4DACHRAQAAjwPRASPSAQEAggMAIdMBAQD-AgAh1AEIAJADACHVAQgAkAMAIdcBAACRA9cBItkBAQCCAwAh2gEBAIIDACHbAQEAggMAIdwBQACDAwAh3QEBAIIDACHeAUAAgwMAId8BQACDAwAh4AFAAIMDACHhAUAAgwMAIeIBQACDAwAh4wFAAIMDACHkAQEAggMAIeUBAQCCAwAh5gFAAIMDACHnARAAhAMAIegBEACEAwAh6QEgAJMDACHqAUAAgwMAISUCAACiAwAgBwAAoQMAIAgAAKMDACAJAACkAwAgCgAApQMAIAwAAKYDACCgAQEAAAABpAEAAADZAQK5AUAAAAABugFAAAAAAc0BAQAAAAHOAQEAAAABzwECAAAAAdEBAAAA0QED0gEBAAAAAdMBAQAAAAHUAQgAAAAB1QEIAAAAAdcBAAAA1wEC2QEBAAAAAdoBAQAAAAHbAQEAAAAB3AFAAAAAAd0BAQAAAAHeAUAAAAAB3wFAAAAAAeABQAAAAAHhAUAAAAAB4gFAAAAAAeMBQAAAAAHkAQEAAAAB5QEBAAAAAeYBQAAAAAHnARAAAAAB6AEQAAAAAekBIAAAAAHqAUAAAAABEgcAAPsDACANAAD8AwAgoAEBAAAAAbkBQAAAAAG6AUAAAAAB6QEgAAAAAeoBQAAAAAH6AQgAAAAB-wEIAAAAAfwBQAAAAAH-AQEAAAAB_wEBAAAAAYACAgAAAAGCAgAAAIICAoMCAQAAAAGEAgEAAAABhQJAAAAAAYcCAAAAhwICAgAAAHQAICEAAMoEACADAAAAAwAgIQAAygQAICIAAM4EACAUAAAAAwAgBwAA6gMAIA0AAOsDACAaAADOBAAgoAEBAP4CACG5AUAAhQMAIboBQACFAwAh6QEgAJMDACHqAUAAgwMAIfoBCADHAwAh-wEIAMcDACH8AUAAgwMAIf4BAQD-AgAh_wEBAIIDACGAAgIArAMAIYICAADnA4ICIoMCAQCCAwAhhAIBAIIDACGFAkAAgwMAIYcCAADoA4cCIhIHAADqAwAgDQAA6wMAIKABAQD-AgAhuQFAAIUDACG6AUAAhQMAIekBIACTAwAh6gFAAIMDACH6AQgAxwMAIfsBCADHAwAh_AFAAIMDACH-AQEA_gIAIf8BAQCCAwAhgAICAKwDACGCAgAA5wOCAiKDAgEAggMAIYQCAQCCAwAhhQJAAIMDACGHAgAA6AOHAiIDIQAAygQAIKACAADLBAAgpAIAAHQAIAQhAADBBAAwoAIAAMIEADCkAgAAswMAMKUCAADEBAAgBCEAALgEADCgAgAAuQQAMKQCAACzAwAwpQIAALsEACAEIQAArwQAMKACAACwBAAwpAIAALMDADClAgAAsgQAIAQhAACjBAAwoAIAAKQEADCkAgAApwQAMKUCAACmBAAgBCEAAJcEADCgAgAAmAQAMKQCAACbBAAwpQIAAJoEACALAQAA_QMAIAcAAP4DACANAADaAwAg6gEAAPgCACD6AQAA-AIAIPsBAAD4AgAg_AEAAPgCACD_AQAA-AIAIIMCAAD4AgAghAIAAPgCACCFAgAA-AIAIAAAAwUAANkDACANAADaAwAg6gEAAPgCACARCwAAiAMAIKgBAAD4AgAgqQEAAPgCACCqAQAA-AIAIKsBAAD4AgAgrAEAAPgCACCtAQAA-AIAIK4BAAD4AgAgrwEAAPgCACCwAQAA-AIAILEBAAD4AgAgsgEAAPgCACCzAQAA-AIAILQBAAD4AgAgtQEAAPgCACC2AQAA-AIAILcBAAD4AgAgH6ABAQAAAAGkAQAAANkBArkBQAAAAAG6AUAAAAABzQEBAAAAAc4BAQAAAAHPAQIAAAAB0QEAAADRAQPSAQEAAAAB0wEBAAAAAdQBCAAAAAHVAQgAAAAB1wEAAADXAQLZAQEAAAAB2gEBAAAAAdsBAQAAAAHcAUAAAAAB3QEBAAAAAd4BQAAAAAHfAUAAAAAB4AFAAAAAAeEBQAAAAAHiAUAAAAAB4wFAAAAAAeQBAQAAAAHlAQEAAAAB5gFAAAAAAecBEAAAAAHoARAAAAAB6QEgAAAAAeoBQAAAAAEfoAEBAAAAAaQBAAAA2QECuQFAAAAAAboBQAAAAAHMAQEAAAABzQEBAAAAAc4BAQAAAAHPAQIAAAAB0QEAAADRAQPSAQEAAAAB0wEBAAAAAdQBCAAAAAHVAQgAAAAB1wEAAADXAQLZAQEAAAAB2gEBAAAAAdwBQAAAAAHdAQEAAAAB3gFAAAAAAd8BQAAAAAHgAUAAAAAB4QFAAAAAAeIBQAAAAAHjAUAAAAAB5AEBAAAAAeUBAQAAAAHmAUAAAAAB5wEQAAAAAegBEAAAAAHpASAAAAAB6gFAAAAAAR-gAQEAAAABpAEAAADZAQK5AUAAAAABugFAAAAAAcwBAQAAAAHNAQEAAAABzgEBAAAAAc8BAgAAAAHRAQAAANEBA9IBAQAAAAHTAQEAAAAB1AEIAAAAAdUBCAAAAAHXAQAAANcBAtkBAQAAAAHaAQEAAAAB2wEBAAAAAdwBQAAAAAHdAQEAAAAB3gFAAAAAAd8BQAAAAAHgAUAAAAAB4QFAAAAAAeIBQAAAAAHjAUAAAAAB5QEBAAAAAeYBQAAAAAHnARAAAAAB6AEQAAAAAekBIAAAAAHqAUAAAAABB6ABAQAAAAG5AUAAAAAB-AEAAACRAgKNAgEAAAABjgKAAAAAAZECAQAAAAGSAiAAAAABB6ABAQAAAAG5AUAAAAABigIAAACKAgKLAgEAAAABjAIBAAAAAY0CAQAAAAGOAoAAAAABFAIAAM8EACANAADQBAAgEAAA0QQAIBEAANIEACAUAADUBAAgoAEBAAAAAaQBAAAAnQICuQFAAAAAAboBQAAAAAHpASAAAAAB6gFAAAAAAesBAQAAAAGTAgEAAAABlAIBAAAAAZUCAQAAAAGWAgEAAAABmAIAAACYAgKZAiAAAAABmwIAAACbAgKdAiAAAAABAgAAAAEAICEAAN8EACADAAAAEwAgIQAA3wQAICIAAOMEACAWAAAAEwAgAgAAkQQAIA0AAJIEACAQAACTBAAgEQAAlAQAIBQAAJYEACAaAADjBAAgoAEBAP4CACGkAQAAkASdAiK5AUAAhQMAIboBQACFAwAh6QEgAJMDACHqAUAAgwMAIesBAQD-AgAhkwIBAP4CACGUAgEAggMAIZUCAQCCAwAhlgIBAIIDACGYAgAAjgSYAiKZAiAAkwMAIZsCAACPBJsCIp0CIACTAwAhFAIAAJEEACANAACSBAAgEAAAkwQAIBEAAJQEACAUAACWBAAgoAEBAP4CACGkAQAAkASdAiK5AUAAhQMAIboBQACFAwAh6QEgAJMDACHqAUAAgwMAIesBAQD-AgAhkwIBAP4CACGUAgEAggMAIZUCAQCCAwAhlgIBAIIDACGYAgAAjgSYAiKZAiAAkwMAIZsCAACPBJsCIp0CIACTAwAhFAIAAM8EACANAADQBAAgEAAA0QQAIBEAANIEACASAADTBAAgoAEBAAAAAaQBAAAAnQICuQFAAAAAAboBQAAAAAHpASAAAAAB6gFAAAAAAesBAQAAAAGTAgEAAAABlAIBAAAAAZUCAQAAAAGWAgEAAAABmAIAAACYAgKZAiAAAAABmwIAAACbAgKdAiAAAAABAgAAAAEAICEAAOQEACADAAAAEwAgIQAA5AQAICIAAOgEACAWAAAAEwAgAgAAkQQAIA0AAJIEACAQAACTBAAgEQAAlAQAIBIAAJUEACAaAADoBAAgoAEBAP4CACGkAQAAkASdAiK5AUAAhQMAIboBQACFAwAh6QEgAJMDACHqAUAAgwMAIesBAQD-AgAhkwIBAP4CACGUAgEAggMAIZUCAQCCAwAhlgIBAIIDACGYAgAAjgSYAiKZAiAAkwMAIZsCAACPBJsCIp0CIACTAwAhFAIAAJEEACANAACSBAAgEAAAkwQAIBEAAJQEACASAACVBAAgoAEBAP4CACGkAQAAkASdAiK5AUAAhQMAIboBQACFAwAh6QEgAJMDACHqAUAAgwMAIesBAQD-AgAhkwIBAP4CACGUAgEAggMAIZUCAQCCAwAhlgIBAIIDACGYAgAAjgSYAiKZAiAAkwMAIZsCAACPBJsCIp0CIACTAwAhFA0AANAEACAQAADRBAAgEQAA0gQAIBIAANMEACAUAADUBAAgoAEBAAAAAaQBAAAAnQICuQFAAAAAAboBQAAAAAHpASAAAAAB6gFAAAAAAesBAQAAAAGTAgEAAAABlAIBAAAAAZUCAQAAAAGWAgEAAAABmAIAAACYAgKZAiAAAAABmwIAAACbAgKdAiAAAAABAgAAAAEAICEAAOkEACAfoAEBAAAAAaQBAAAA2QECuQFAAAAAAboBQAAAAAHMAQEAAAABzQEBAAAAAc4BAQAAAAHPAQIAAAAB0QEAAADRAQPSAQEAAAAB0wEBAAAAAdQBCAAAAAHVAQgAAAAB1wEAAADXAQLZAQEAAAAB2wEBAAAAAdwBQAAAAAHdAQEAAAAB3gFAAAAAAd8BQAAAAAHgAUAAAAAB4QFAAAAAAeIBQAAAAAHjAUAAAAAB5AEBAAAAAeUBAQAAAAHmAUAAAAAB5wEQAAAAAegBEAAAAAHpASAAAAAB6gFAAAAAAQMAAAATACAhAADpBAAgIgAA7gQAIBYAAAATACANAACSBAAgEAAAkwQAIBEAAJQEACASAACVBAAgFAAAlgQAIBoAAO4EACCgAQEA_gIAIaQBAACQBJ0CIrkBQACFAwAhugFAAIUDACHpASAAkwMAIeoBQACDAwAh6wEBAP4CACGTAgEA_gIAIZQCAQCCAwAhlQIBAIIDACGWAgEAggMAIZgCAACOBJgCIpkCIACTAwAhmwIAAI8EmwIinQIgAJMDACEUDQAAkgQAIBAAAJMEACARAACUBAAgEgAAlQQAIBQAAJYEACCgAQEA_gIAIaQBAACQBJ0CIrkBQACFAwAhugFAAIUDACHpASAAkwMAIeoBQACDAwAh6wEBAP4CACGTAgEA_gIAIZQCAQCCAwAhlQIBAIIDACGWAgEAggMAIZgCAACOBJgCIpkCIACTAwAhmwIAAI8EmwIinQIgAJMDACEODQAA2AMAIKABAQAAAAG5AUAAAAABugFAAAAAAekBIAAAAAHqAUAAAAAB6wEBAAAAAewBAQAAAAHtAQgAAAAB7gEIAAAAAe8BAQAAAAHwASAAAAAB8QECAAAAAfIBIAAAAAECAAAApgEAICEAAO8EACADAAAACAAgIQAA7wQAICIAAPMEACAQAAAACAAgDQAArgMAIBoAAPMEACCgAQEA_gIAIbkBQACFAwAhugFAAIUDACHpASAAkwMAIeoBQACDAwAh6wEBAP4CACHsAQEA_gIAIe0BCACQAwAh7gEIAJADACHvAQEA_gIAIfABIACTAwAh8QECAKwDACHyASAAkwMAIQ4NAACuAwAgoAEBAP4CACG5AUAAhQMAIboBQACFAwAh6QEgAJMDACHqAUAAgwMAIesBAQD-AgAh7AEBAP4CACHtAQgAkAMAIe4BCACQAwAh7wEBAP4CACHwASAAkwMAIfEBAgCsAwAh8gEgAJMDACETAQAA-gMAIA0AAPwDACCgAQEAAAABuQFAAAAAAboBQAAAAAHpASAAAAAB6gFAAAAAAfoBCAAAAAH7AQgAAAAB_AFAAAAAAf4BAQAAAAH_AQEAAAABgAICAAAAAYICAAAAggICgwIBAAAAAYQCAQAAAAGFAkAAAAABhwIAAACHAgKIAgEAAAABAgAAAHQAICEAAPQEACAfoAEBAAAAAaQBAAAA2QECuQFAAAAAAboBQAAAAAHMAQEAAAABzQEBAAAAAc4BAQAAAAHPAQIAAAAB0QEAAADRAQPSAQEAAAAB0wEBAAAAAdQBCAAAAAHVAQgAAAAB1wEAAADXAQLaAQEAAAAB2wEBAAAAAdwBQAAAAAHdAQEAAAAB3gFAAAAAAd8BQAAAAAHgAUAAAAAB4QFAAAAAAeIBQAAAAAHjAUAAAAAB5AEBAAAAAeUBAQAAAAHmAUAAAAAB5wEQAAAAAegBEAAAAAHpASAAAAAB6gFAAAAAAQMAAAADACAhAAD0BAAgIgAA-QQAIBUAAAADACABAADpAwAgDQAA6wMAIBoAAPkEACCgAQEA_gIAIbkBQACFAwAhugFAAIUDACHpASAAkwMAIeoBQACDAwAh-gEIAMcDACH7AQgAxwMAIfwBQACDAwAh_gEBAP4CACH_AQEAggMAIYACAgCsAwAhggIAAOcDggIigwIBAIIDACGEAgEAggMAIYUCQACDAwAhhwIAAOgDhwIiiAIBAP4CACETAQAA6QMAIA0AAOsDACCgAQEA_gIAIbkBQACFAwAhugFAAIUDACHpASAAkwMAIeoBQACDAwAh-gEIAMcDACH7AQgAxwMAIfwBQACDAwAh_gEBAP4CACH_AQEAggMAIYACAgCsAwAhggIAAOcDggIigwIBAIIDACGEAgEAggMAIYUCQACDAwAhhwIAAOgDhwIiiAIBAP4CACEMoAEBAAAAAaQBAAAA-gECuQFAAAAAAboBQAAAAAHaAQEAAAAB6QEgAAAAAeoBQAAAAAH2AQEAAAAB-AEAAAD4AQL6AQgAAAAB-wEIAAAAAfwBQAAAAAEfoAEBAAAAAaQBAAAA2QECuQFAAAAAAboBQAAAAAHMAQEAAAABzQEBAAAAAc4BAQAAAAHPAQIAAAAB0QEAAADRAQPSAQEAAAAB0wEBAAAAAdQBCAAAAAHVAQgAAAAB1wEAAADXAQLZAQEAAAAB2gEBAAAAAdsBAQAAAAHcAUAAAAAB3gFAAAAAAd8BQAAAAAHgAUAAAAAB4QFAAAAAAeIBQAAAAAHjAUAAAAAB5AEBAAAAAeUBAQAAAAHmAUAAAAAB5wEQAAAAAegBEAAAAAHpASAAAAAB6gFAAAAAARQCAADPBAAgDQAA0AQAIBAAANEEACASAADTBAAgFAAA1AQAIKABAQAAAAGkAQAAAJ0CArkBQAAAAAG6AUAAAAAB6QEgAAAAAeoBQAAAAAHrAQEAAAABkwIBAAAAAZQCAQAAAAGVAgEAAAABlgIBAAAAAZgCAAAAmAICmQIgAAAAAZsCAAAAmwICnQIgAAAAAQIAAAABACAhAAD8BAAgDgUAANcDACCgAQEAAAABuQFAAAAAAboBQAAAAAHpASAAAAAB6gFAAAAAAesBAQAAAAHsAQEAAAAB7QEIAAAAAe4BCAAAAAHvAQEAAAAB8AEgAAAAAfEBAgAAAAHyASAAAAABAgAAAKYBACAhAAD-BAAgFAIAAM8EACANAADQBAAgEQAA0gQAIBIAANMEACAUAADUBAAgoAEBAAAAAaQBAAAAnQICuQFAAAAAAboBQAAAAAHpASAAAAAB6gFAAAAAAesBAQAAAAGTAgEAAAABlAIBAAAAAZUCAQAAAAGWAgEAAAABmAIAAACYAgKZAiAAAAABmwIAAACbAgKdAiAAAAABAgAAAAEAICEAAIAFACATAQAA-gMAIAcAAPsDACCgAQEAAAABuQFAAAAAAboBQAAAAAHpASAAAAAB6gFAAAAAAfoBCAAAAAH7AQgAAAAB_AFAAAAAAf4BAQAAAAH_AQEAAAABgAICAAAAAYICAAAAggICgwIBAAAAAYQCAQAAAAGFAkAAAAABhwIAAACHAgKIAgEAAAABAgAAAHQAICEAAIIFACAPAgAA1QMAIA8AAOEDACCgAQEAAAABpAEAAAD6AQK5AUAAAAABugFAAAAAAdoBAQAAAAHpASAAAAAB6gFAAAAAAfYBAQAAAAH4AQAAAPgBAvoBCAAAAAH7AQgAAAAB_AFAAAAAAf0BAQAAAAECAAAACwAgIQAAhAUAIBQCAADPBAAgEAAA0QQAIBEAANIEACASAADTBAAgFAAA1AQAIKABAQAAAAGkAQAAAJ0CArkBQAAAAAG6AUAAAAAB6QEgAAAAAeoBQAAAAAHrAQEAAAABkwIBAAAAAZQCAQAAAAGVAgEAAAABlgIBAAAAAZgCAAAAmAICmQIgAAAAAZsCAAAAmwICnQIgAAAAAQIAAAABACAhAACGBQAgAwAAABMAICEAAPwEACAiAACKBQAgFgAAABMAIAIAAJEEACANAACSBAAgEAAAkwQAIBIAAJUEACAUAACWBAAgGgAAigUAIKABAQD-AgAhpAEAAJAEnQIiuQFAAIUDACG6AUAAhQMAIekBIACTAwAh6gFAAIMDACHrAQEA_gIAIZMCAQD-AgAhlAIBAIIDACGVAgEAggMAIZYCAQCCAwAhmAIAAI4EmAIimQIgAJMDACGbAgAAjwSbAiKdAiAAkwMAIRQCAACRBAAgDQAAkgQAIBAAAJMEACASAACVBAAgFAAAlgQAIKABAQD-AgAhpAEAAJAEnQIiuQFAAIUDACG6AUAAhQMAIekBIACTAwAh6gFAAIMDACHrAQEA_gIAIZMCAQD-AgAhlAIBAIIDACGVAgEAggMAIZYCAQCCAwAhmAIAAI4EmAIimQIgAJMDACGbAgAAjwSbAiKdAiAAkwMAIQMAAAAIACAhAAD-BAAgIgAAjQUAIBAAAAAIACAFAACtAwAgGgAAjQUAIKABAQD-AgAhuQFAAIUDACG6AUAAhQMAIekBIACTAwAh6gFAAIMDACHrAQEA_gIAIewBAQD-AgAh7QEIAJADACHuAQgAkAMAIe8BAQD-AgAh8AEgAJMDACHxAQIArAMAIfIBIACTAwAhDgUAAK0DACCgAQEA_gIAIbkBQACFAwAhugFAAIUDACHpASAAkwMAIeoBQACDAwAh6wEBAP4CACHsAQEA_gIAIe0BCACQAwAh7gEIAJADACHvAQEA_gIAIfABIACTAwAh8QECAKwDACHyASAAkwMAIQMAAAATACAhAACABQAgIgAAkAUAIBYAAAATACACAACRBAAgDQAAkgQAIBEAAJQEACASAACVBAAgFAAAlgQAIBoAAJAFACCgAQEA_gIAIaQBAACQBJ0CIrkBQACFAwAhugFAAIUDACHpASAAkwMAIeoBQACDAwAh6wEBAP4CACGTAgEA_gIAIZQCAQCCAwAhlQIBAIIDACGWAgEAggMAIZgCAACOBJgCIpkCIACTAwAhmwIAAI8EmwIinQIgAJMDACEUAgAAkQQAIA0AAJIEACARAACUBAAgEgAAlQQAIBQAAJYEACCgAQEA_gIAIaQBAACQBJ0CIrkBQACFAwAhugFAAIUDACHpASAAkwMAIeoBQACDAwAh6wEBAP4CACGTAgEA_gIAIZQCAQCCAwAhlQIBAIIDACGWAgEAggMAIZgCAACOBJgCIpkCIACTAwAhmwIAAI8EmwIinQIgAJMDACEDAAAAAwAgIQAAggUAICIAAJMFACAVAAAAAwAgAQAA6QMAIAcAAOoDACAaAACTBQAgoAEBAP4CACG5AUAAhQMAIboBQACFAwAh6QEgAJMDACHqAUAAgwMAIfoBCADHAwAh-wEIAMcDACH8AUAAgwMAIf4BAQD-AgAh_wEBAIIDACGAAgIArAMAIYICAADnA4ICIoMCAQCCAwAhhAIBAIIDACGFAkAAgwMAIYcCAADoA4cCIogCAQD-AgAhEwEAAOkDACAHAADqAwAgoAEBAP4CACG5AUAAhQMAIboBQACFAwAh6QEgAJMDACHqAUAAgwMAIfoBCADHAwAh-wEIAMcDACH8AUAAgwMAIf4BAQD-AgAh_wEBAIIDACGAAgIArAMAIYICAADnA4ICIoMCAQCCAwAhhAIBAIIDACGFAkAAgwMAIYcCAADoA4cCIogCAQD-AgAhAwAAAAUAICEAAIQFACAiAACWBQAgEQAAAAUAIAIAAMkDACAPAADgAwAgGgAAlgUAIKABAQD-AgAhpAEAAMYD-gEiuQFAAIUDACG6AUAAhQMAIdoBAQCCAwAh6QEgAJMDACHqAUAAgwMAIfYBAQD-AgAh-AEAAMUD-AEi-gEIAMcDACH7AQgAxwMAIfwBQACDAwAh_QEBAIIDACEPAgAAyQMAIA8AAOADACCgAQEA_gIAIaQBAADGA_oBIrkBQACFAwAhugFAAIUDACHaAQEAggMAIekBIACTAwAh6gFAAIMDACH2AQEA_gIAIfgBAADFA_gBIvoBCADHAwAh-wEIAMcDACH8AUAAgwMAIf0BAQCCAwAhAwAAABMAICEAAIYFACAiAACZBQAgFgAAABMAIAIAAJEEACAQAACTBAAgEQAAlAQAIBIAAJUEACAUAACWBAAgGgAAmQUAIKABAQD-AgAhpAEAAJAEnQIiuQFAAIUDACG6AUAAhQMAIekBIACTAwAh6gFAAIMDACHrAQEA_gIAIZMCAQD-AgAhlAIBAIIDACGVAgEAggMAIZYCAQCCAwAhmAIAAI4EmAIimQIgAJMDACGbAgAAjwSbAiKdAiAAkwMAIRQCAACRBAAgEAAAkwQAIBEAAJQEACASAACVBAAgFAAAlgQAIKABAQD-AgAhpAEAAJAEnQIiuQFAAIUDACG6AUAAhQMAIekBIACTAwAh6gFAAIMDACHrAQEA_gIAIZMCAQD-AgAhlAIBAIIDACGVAgEAggMAIZYCAQCCAwAhmAIAAI4EmAIimQIgAJMDACGbAgAAjwSbAiKdAiAAkwMAISYCAACiAwAgBgAAoAMAIAcAAKEDACAIAACjAwAgCQAApAMAIAoAAKUDACCgAQEAAAABpAEAAADZAQK5AUAAAAABugFAAAAAAcwBAQAAAAHNAQEAAAABzgEBAAAAAc8BAgAAAAHRAQAAANEBA9IBAQAAAAHTAQEAAAAB1AEIAAAAAdUBCAAAAAHXAQAAANcBAtkBAQAAAAHaAQEAAAAB2wEBAAAAAdwBQAAAAAHdAQEAAAAB3gFAAAAAAd8BQAAAAAHgAUAAAAAB4QFAAAAAAeIBQAAAAAHjAUAAAAAB5AEBAAAAAeUBAQAAAAHmAUAAAAAB5wEQAAAAAegBEAAAAAHpASAAAAAB6gFAAAAAAQIAAAAPACAhAACaBQAgAwAAAA0AICEAAJoFACAiAACeBQAgKAAAAA0AIAIAAJYDACAGAACUAwAgBwAAlQMAIAgAAJcDACAJAACYAwAgCgAAmQMAIBoAAJ4FACCgAQEA_gIAIaQBAACSA9kBIrkBQACFAwAhugFAAIUDACHMAQEA_gIAIc0BAQD-AgAhzgEBAP4CACHPAQIAjgMAIdEBAACPA9EBI9IBAQCCAwAh0wEBAP4CACHUAQgAkAMAIdUBCACQAwAh1wEAAJED1wEi2QEBAIIDACHaAQEAggMAIdsBAQCCAwAh3AFAAIMDACHdAQEAggMAId4BQACDAwAh3wFAAIMDACHgAUAAgwMAIeEBQACDAwAh4gFAAIMDACHjAUAAgwMAIeQBAQCCAwAh5QEBAIIDACHmAUAAgwMAIecBEACEAwAh6AEQAIQDACHpASAAkwMAIeoBQACDAwAhJgIAAJYDACAGAACUAwAgBwAAlQMAIAgAAJcDACAJAACYAwAgCgAAmQMAIKABAQD-AgAhpAEAAJID2QEiuQFAAIUDACG6AUAAhQMAIcwBAQD-AgAhzQEBAP4CACHOAQEA_gIAIc8BAgCOAwAh0QEAAI8D0QEj0gEBAIIDACHTAQEA_gIAIdQBCACQAwAh1QEIAJADACHXAQAAkQPXASLZAQEAggMAIdoBAQCCAwAh2wEBAIIDACHcAUAAgwMAId0BAQCCAwAh3gFAAIMDACHfAUAAgwMAIeABQACDAwAh4QFAAIMDACHiAUAAgwMAIeMBQACDAwAh5AEBAIIDACHlAQEAggMAIeYBQACDAwAh5wEQAIQDACHoARAAhAMAIekBIACTAwAh6gFAAIMDACEHAgQCDR8FDgAMECAFESEFEiUKFCkLBAEAAQcGAw0dBQ4ACQQCBwINGwUOAAgPCQQDBQwDDRAFDgAHBwISAgYAAQcRAwgUAQkVBAoWAQwYBgELAAUCBRkADRoAAQ0cAAENHgABAQABARMqAQUNKwAQLAARLQASLgAULwAAAAADDgARJwASKAATAAAAAw4AEScAEigAEwEBAAEBAQABAw4AGCcAGSgAGgAAAAMOABgnABkoABoBE2YBARNsAQMOAB8nACAoACEAAAADDgAfJwAgKAAhAQEAAQEBAAEFDgAmJwApKAAqWQAnWgAoAAAAAAAFDgAmJwApKAAqWQAnWgAoAgKWAQIPlwEEAgKdAQIPngEEBQ4ALycAMigAM1kAMFoAMQAAAAAABQ4ALycAMigAM1kAMFoAMQAABQ4AOCcAOygAPFkAOVoAOgAAAAAABQ4AOCcAOygAPFkAOVoAOgYCyQECBgABB8gBAwjKAQEJywEECswBAQYC0wECBgABB9IBAwjUAQEJ1QEECtYBAQUOAEEnAEQoAEVZAEJaAEMAAAAAAAUOAEEnAEQoAEVZAEJaAEMBCwAFAQsABQUOAEonAE0oAE5ZAEtaAEwAAAAAAAUOAEonAE0oAE5ZAEtaAEwVAgEWMAEXMgEYMwEZNAEbNgEcOA0dOQ4eOwEfPQ0gPg8jPwEkQAElQQ0pRBAqRRQrRgosRwotSAouSQovSgowTAoxTg0yTxUzUQo0Uw01VBY2VQo3Vgo4Vw05Whc6Wxs7XAs8XQs9Xgs-Xws_YAtAYgtBZA1CZRxDaAtEag1Fax1GbQtHbgtIbw1Jch5KcyJLdQJMdgJNeAJOeQJPegJQfAJRfg1SfyNTgQECVIMBDVWEASRWhQECV4YBAliHAQ1bigElXIsBK12MAQNejQEDX44BA2CPAQNhkAEDYpIBA2OUAQ1klQEsZZkBA2abAQ1nnAEtaJ8BA2mgAQNqoQENa6QBLmylATRtpwEEbqgBBG-qAQRwqwEEcawBBHKuAQRzsAENdLEBNXWzAQR2tQENd7YBNni3AQR5uAEEerkBDXu8ATd8vQE9fb4BBX6_AQV_wAEFgAHBAQWBAcIBBYIBxAEFgwHGAQ2EAccBPoUBzgEFhgHQAQ2HAdEBP4gB1wEFiQHYAQWKAdkBDYsB3AFAjAHdAUaNAd8BBo4B4AEGjwHiAQaQAeMBBpEB5AEGkgHmAQaTAegBDZQB6QFHlQHrAQaWAe0BDZcB7gFImAHvAQaZAfABBpoB8QENmwH0AUmcAfUBTw"
};
async function decodeBase64AsWasm(wasmBase64) {
  const { Buffer: Buffer2 } = await import("buffer");
  const wasmArray = Buffer2.from(wasmBase64, "base64");
  return new WebAssembly.Module(wasmArray);
}
config.compilerWasm = {
  getRuntime: async () => await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.mjs"),
  getQueryCompilerWasmModule: async () => {
    const { wasm } = await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.wasm-base64.mjs");
    return await decodeBase64AsWasm(wasm);
  },
  importName: "./query_compiler_fast_bg.js"
};
function getPrismaClientClass() {
  return runtime.getPrismaClient(config);
}

// prisma/generated/prisma/internal/prismaNamespace.ts
var prismaNamespace_exports = {};
__export(prismaNamespace_exports, {
  AmbulanceScalarFieldEnum: () => AmbulanceScalarFieldEnum,
  AnyNull: () => AnyNull2,
  AuditLogScalarFieldEnum: () => AuditLogScalarFieldEnum,
  DbNull: () => DbNull2,
  Decimal: () => Decimal2,
  DriverProfileScalarFieldEnum: () => DriverProfileScalarFieldEnum,
  EmergencyRequestScalarFieldEnum: () => EmergencyRequestScalarFieldEnum,
  HospitalScalarFieldEnum: () => HospitalScalarFieldEnum,
  JsonNull: () => JsonNull2,
  JsonNullValueFilter: () => JsonNullValueFilter,
  ModelName: () => ModelName,
  NotificationScalarFieldEnum: () => NotificationScalarFieldEnum,
  NullTypes: () => NullTypes2,
  NullableJsonNullValueInput: () => NullableJsonNullValueInput,
  NullsOrder: () => NullsOrder,
  PaymentScalarFieldEnum: () => PaymentScalarFieldEnum,
  PrismaClientInitializationError: () => PrismaClientInitializationError2,
  PrismaClientKnownRequestError: () => PrismaClientKnownRequestError2,
  PrismaClientRustPanicError: () => PrismaClientRustPanicError2,
  PrismaClientUnknownRequestError: () => PrismaClientUnknownRequestError2,
  PrismaClientValidationError: () => PrismaClientValidationError2,
  QueryMode: () => QueryMode,
  SortOrder: () => SortOrder,
  Sql: () => Sql2,
  TransactionIsolationLevel: () => TransactionIsolationLevel,
  UserScalarFieldEnum: () => UserScalarFieldEnum,
  defineExtension: () => defineExtension,
  empty: () => empty2,
  getExtensionContext: () => getExtensionContext,
  join: () => join2,
  prismaVersion: () => prismaVersion,
  raw: () => raw2,
  sql: () => sql
});
var runtime2 = __toESM(require("@prisma/client/runtime/client"), 1);
var PrismaClientKnownRequestError2 = runtime2.PrismaClientKnownRequestError;
var PrismaClientUnknownRequestError2 = runtime2.PrismaClientUnknownRequestError;
var PrismaClientRustPanicError2 = runtime2.PrismaClientRustPanicError;
var PrismaClientInitializationError2 = runtime2.PrismaClientInitializationError;
var PrismaClientValidationError2 = runtime2.PrismaClientValidationError;
var sql = runtime2.sqltag;
var empty2 = runtime2.empty;
var join2 = runtime2.join;
var raw2 = runtime2.raw;
var Sql2 = runtime2.Sql;
var Decimal2 = runtime2.Decimal;
var getExtensionContext = runtime2.Extensions.getExtensionContext;
var prismaVersion = {
  client: "7.10.0",
  engine: "0edf323efd1d98336f3f0a68684b56f689b900d3"
};
var NullTypes2 = {
  DbNull: runtime2.NullTypes.DbNull,
  JsonNull: runtime2.NullTypes.JsonNull,
  AnyNull: runtime2.NullTypes.AnyNull
};
var DbNull2 = runtime2.DbNull;
var JsonNull2 = runtime2.JsonNull;
var AnyNull2 = runtime2.AnyNull;
var ModelName = {
  User: "User",
  Notification: "Notification",
  AuditLog: "AuditLog",
  DriverProfile: "DriverProfile",
  Ambulance: "Ambulance",
  Hospital: "Hospital",
  EmergencyRequest: "EmergencyRequest",
  Payment: "Payment"
};
var TransactionIsolationLevel = runtime2.makeStrictEnum({
  ReadUncommitted: "ReadUncommitted",
  ReadCommitted: "ReadCommitted",
  RepeatableRead: "RepeatableRead",
  Serializable: "Serializable"
});
var UserScalarFieldEnum = {
  id: "id",
  name: "name",
  email: "email",
  phone: "phone",
  password: "password",
  googleId: "googleId",
  authProvider: "authProvider",
  emailVerified: "emailVerified",
  role: "role",
  status: "status",
  needPasswordChange: "needPasswordChange",
  isDeleted: "isDeleted",
  deletedAt: "deletedAt",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var NotificationScalarFieldEnum = {
  id: "id",
  type: "type",
  title: "title",
  message: "message",
  isRead: "isRead",
  meta: "meta",
  userId: "userId",
  createdAt: "createdAt"
};
var AuditLogScalarFieldEnum = {
  id: "id",
  action: "action",
  entityType: "entityType",
  entityId: "entityId",
  message: "message",
  meta: "meta",
  actorId: "actorId",
  createdAt: "createdAt"
};
var DriverProfileScalarFieldEnum = {
  id: "id",
  licenseNumber: "licenseNumber",
  licensePhoto: "licensePhoto",
  yearsOfExperience: "yearsOfExperience",
  verificationStatus: "verificationStatus",
  rejectionReason: "rejectionReason",
  reviewedById: "reviewedById",
  reviewedAt: "reviewedAt",
  availability: "availability",
  currentLat: "currentLat",
  currentLng: "currentLng",
  locationUpdatedAt: "locationUpdatedAt",
  isDeleted: "isDeleted",
  deletedAt: "deletedAt",
  createdAt: "createdAt",
  updatedAt: "updatedAt",
  userId: "userId"
};
var AmbulanceScalarFieldEnum = {
  id: "id",
  plateNumber: "plateNumber",
  type: "type",
  status: "status",
  currentLat: "currentLat",
  currentLng: "currentLng",
  locationUpdatedAt: "locationUpdatedAt",
  isDeleted: "isDeleted",
  deletedAt: "deletedAt",
  createdAt: "createdAt",
  updatedAt: "updatedAt",
  driverId: "driverId",
  homeHospitalId: "homeHospitalId"
};
var HospitalScalarFieldEnum = {
  id: "id",
  name: "name",
  address: "address",
  lat: "lat",
  lng: "lng",
  contactNumber: "contactNumber",
  hasEmergencyUnit: "hasEmergencyUnit",
  bedCapacity: "bedCapacity",
  isActive: "isActive",
  isDeleted: "isDeleted",
  deletedAt: "deletedAt",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var EmergencyRequestScalarFieldEnum = {
  id: "id",
  callerId: "callerId",
  patientName: "patientName",
  patientPhone: "patientPhone",
  patientAge: "patientAge",
  patientGender: "patientGender",
  notes: "notes",
  pickupAddress: "pickupAddress",
  pickupLat: "pickupLat",
  pickupLng: "pickupLng",
  priority: "priority",
  status: "status",
  ambulanceId: "ambulanceId",
  driverId: "driverId",
  assignedById: "assignedById",
  assignedAt: "assignedAt",
  hospitalId: "hospitalId",
  driverEnRouteAt: "driverEnRouteAt",
  arrivedAtPickupAt: "arrivedAtPickupAt",
  patientOnboardAt: "patientOnboardAt",
  enRouteToHospitalAt: "enRouteToHospitalAt",
  arrivedAtHospitalAt: "arrivedAtHospitalAt",
  completedAt: "completedAt",
  cancelledById: "cancelledById",
  cancelReason: "cancelReason",
  cancelledAt: "cancelledAt",
  distanceKm: "distanceKm",
  fareAmount: "fareAmount",
  isDeleted: "isDeleted",
  deletedAt: "deletedAt",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var PaymentScalarFieldEnum = {
  id: "id",
  gateway: "gateway",
  status: "status",
  amount: "amount",
  currency: "currency",
  merchantInvoiceNumber: "merchantInvoiceNumber",
  bkashPaymentId: "bkashPaymentId",
  bkashTrxId: "bkashTrxId",
  sslTranId: "sslTranId",
  sslValId: "sslValId",
  sslCardType: "sslCardType",
  sslBankTranId: "sslBankTranId",
  payerName: "payerName",
  payerEmail: "payerEmail",
  payerPhone: "payerPhone",
  paidAt: "paidAt",
  gatewayInitResponse: "gatewayInitResponse",
  gatewayVerifyResponse: "gatewayVerifyResponse",
  failureReason: "failureReason",
  refundAmount: "refundAmount",
  refundReason: "refundReason",
  refundedAt: "refundedAt",
  emergencyRequestId: "emergencyRequestId",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var SortOrder = {
  asc: "asc",
  desc: "desc"
};
var NullableJsonNullValueInput = {
  DbNull: DbNull2,
  JsonNull: JsonNull2
};
var QueryMode = {
  default: "default",
  insensitive: "insensitive"
};
var NullsOrder = {
  first: "first",
  last: "last"
};
var JsonNullValueFilter = {
  DbNull: DbNull2,
  JsonNull: JsonNull2,
  AnyNull: AnyNull2
};
var defineExtension = runtime2.Extensions.defineExtension;

// prisma/generated/prisma/enums.ts
var Role = {
  USER: "USER",
  DRIVER: "DRIVER",
  ADMIN: "ADMIN"
};
var UserStatus = {
  ACTIVE: "ACTIVE",
  BLOCKED: "BLOCKED",
  DELETED: "DELETED"
};
var AuthProvider = {
  CREDENTIAL: "CREDENTIAL",
  GOOGLE: "GOOGLE"
};

// prisma/generated/prisma/client.ts
var import_meta = {};
globalThis["__dirname"] = path2.dirname((0, import_node_url.fileURLToPath)(import_meta.url));
var PrismaClient = getPrismaClientClass();

// src/app/middleware/globalErrorHandler.ts
var globalErrorHandler = (err, _req, res, _next) => {
  if (config_default.node_env === "development") {
    console.error("Error from Global Error Handler:", err);
  }
  let statusCode = import_http_status.default.INTERNAL_SERVER_ERROR;
  let message = err.message || "Something went wrong";
  let errors = [];
  if (err instanceof prismaNamespace_exports.PrismaClientValidationError) {
    statusCode = import_http_status.default.BAD_REQUEST;
    message = "Invalid or missing fields in the request";
  } else if (err.type === "entity.parse.failed") {
    statusCode = import_http_status.default.BAD_REQUEST;
    message = "Invalid JSON in request body";
  } else if (err instanceof prismaNamespace_exports.PrismaClientKnownRequestError) {
    if (err.code === "P2002") {
      statusCode = import_http_status.default.CONFLICT;
      message = `Duplicate value for field(s): ${err.meta?.target?.join(", ")}`;
    } else if (err.code === "P2003") {
      statusCode = import_http_status.default.BAD_REQUEST;
      message = "Foreign key constraint failed";
    } else if (err.code === "P2025") {
      statusCode = import_http_status.default.NOT_FOUND;
      message = "The requested record was not found";
    }
  } else if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
  } else if (err.name === "ZodError") {
    statusCode = import_http_status.default.BAD_REQUEST;
    message = "Validation error";
    errors = err.issues;
  } else if (err instanceof Error) {
    message = err.message;
  }
  res.status(statusCode).json({
    success: false,
    message,
    errors,
    stack: config_default.node_env === "development" ? err.stack : void 0
  });
};

// src/app/middleware/notFound.ts
var import_http_status2 = __toESM(require("http-status"), 1);
var notFound = (req, res) => {
  res.status(import_http_status2.default.NOT_FOUND).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
    errors: []
  });
};

// src/app/middleware/rateLimiter.ts
var import_express_rate_limit = __toESM(require("express-rate-limit"), 1);
var globalRateLimiter = (0, import_express_rate_limit.default)({
  windowMs: 15 * 60 * 1e3,
  // 15 minutes
  limit: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
    errors: []
  }
});
var strictRateLimiter = (0, import_express_rate_limit.default)({
  windowMs: 15 * 60 * 1e3,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many attempts. Please slow down and try again later.",
    errors: []
  }
});
var emergencyRequestLimiter = (0, import_express_rate_limit.default)({
  windowMs: 5 * 60 * 1e3,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many emergency requests submitted. Please wait a few minutes.",
    errors: []
  }
});

// src/app/module/admin/admin.route.ts
var import_express = require("express");

// src/app/middleware/checkAuth.ts
var import_http_status3 = __toESM(require("http-status"), 1);

// src/app/lib/prisma.ts
var import_config2 = require("dotenv/config");
var import_adapter_pg = require("@prisma/adapter-pg");
var connectionString = `${process.env.DATABASE_URL}`;
var adapter = new import_adapter_pg.PrismaPg({ connectionString });
var prisma = new PrismaClient({ adapter });

// src/app/utils/catchAsync.ts
var catchAsync = (fn) => {
  return async (req, res, next) => {
    try {
      await fn(req, res, next);
    } catch (error) {
      next(error);
    }
  };
};

// src/app/utils/jwt.ts
var import_jsonwebtoken = __toESM(require("jsonwebtoken"), 1);
var createToken = (payload, secret, expiresIn) => {
  return import_jsonwebtoken.default.sign(payload, secret, { expiresIn });
};
var verifyToken = (token, secret) => {
  try {
    const verifiedToken = import_jsonwebtoken.default.verify(token, secret);
    return {
      success: true,
      data: verifiedToken,
      error: void 0
    };
  } catch (error) {
    return {
      success: false,
      data: void 0,
      error: error.message
    };
  }
};
var jwtUtils = {
  createToken,
  verifyToken
};

// src/app/middleware/checkAuth.ts
var auth = (...requiredRoles) => {
  return catchAsync(async (req, _res, next) => {
    const authHeader = req.headers.authorization;
    const token = req.cookies?.accessToken ? req.cookies.accessToken : authHeader?.startsWith("Bearer ") ? authHeader.split(" ")[1] : authHeader;
    if (!token) {
      throw new AppError(
        import_http_status3.default.UNAUTHORIZED,
        "You are not logged in. Please log in to access this resource."
      );
    }
    const verifiedToken = jwtUtils.verifyToken(token, config_default.jwt_access_secret);
    if (!verifiedToken.success || !verifiedToken.data) {
      throw new AppError(import_http_status3.default.UNAUTHORIZED, verifiedToken.error || "Invalid token");
    }
    const { email, name, userId, role } = verifiedToken.data;
    if (requiredRoles.length && !requiredRoles.includes(role)) {
      throw new AppError(
        import_http_status3.default.FORBIDDEN,
        "Forbidden. You don't have permission to access this resource."
      );
    }
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user || user.isDeleted || user.status === "DELETED") {
      throw new AppError(import_http_status3.default.UNAUTHORIZED, "User not found. Please log in again.");
    }
    if (user.status === "BLOCKED") {
      throw new AppError(
        import_http_status3.default.FORBIDDEN,
        "Your account has been blocked. Please contact support."
      );
    }
    req.user = { email, name, userId, role };
    next();
  });
};

// src/app/middleware/validateRequest.ts
var import_http_status4 = __toESM(require("http-status"), 1);
var validateRequest = (zodSchema) => {
  return catchAsync((req, _res, next) => {
    const payload = req.body ?? {};
    const result = zodSchema.safeParse(payload);
    if (!result.success) {
      const firstIssue = result.error.issues[0];
      throw new AppError(
        import_http_status4.default.BAD_REQUEST,
        firstIssue?.message || "Validation failed"
      );
    }
    req.body = result.data;
    next();
  });
};

// src/app/module/admin/admin.controller.ts
var import_http_status7 = __toESM(require("http-status"), 1);

// src/app/utils/sendResponse.ts
var sendResponse = (res, payload) => {
  res.status(payload.statusCode).json({
    success: payload.success,
    message: payload.message,
    data: payload.data,
    ...payload.meta ? { meta: payload.meta } : {}
  });
};

// src/app/module/admin/admin.service.ts
var import_http_status6 = __toESM(require("http-status"), 1);

// src/app/lib/auditLog.ts
var writeAuditLog = async (payload) => {
  try {
    await prisma.auditLog.create({
      data: {
        actorId: payload.actorId ?? null,
        action: payload.action,
        entityType: payload.entityType,
        entityId: payload.entityId ?? null,
        message: payload.message,
        meta: payload.meta ? payload.meta : void 0
      }
    });
  } catch (error) {
    console.error("Failed to write audit log:", error);
  }
};

// src/app/utils/pagination.ts
var buildPagination = (query) => {
  const page = query.page ? Number(query.page) : 1;
  const limit = query.limit ? Number(query.limit) : 10;
  const skip = (page - 1) * limit;
  const sortBy = query.sortBy || "createdAt";
  const sortOrder = query.sortOrder === "asc" ? "asc" : "desc";
  return { page, limit, skip, sortBy, sortOrder };
};
var buildMeta = (page, limit, total) => ({
  page,
  limit,
  total,
  totalPages: Math.ceil(total / limit) || 1
});

// src/app/module/emergencyRequest/emergencyRequest.service.ts
var import_http_status5 = __toESM(require("http-status"), 1);

// src/app/lib/notify.ts
var createNotification = async (payload) => {
  try {
    await prisma.notification.create({
      data: {
        userId: payload.userId,
        type: payload.type,
        title: payload.title,
        message: payload.message,
        meta: payload.meta ? payload.meta : void 0
      }
    });
  } catch (error) {
    console.error("Failed to create notification:", error);
  }
};
var createAdminNotifications = async (payload) => {
  try {
    const admins = await prisma.user.findMany({
      where: { role: "ADMIN", status: "ACTIVE", isDeleted: false },
      select: { id: true }
    });
    await Promise.all(admins.map(({ id }) => createNotification({ ...payload, userId: id })));
  } catch (error) {
    console.error("Failed to create admin notifications:", error);
  }
};

// src/app/module/emergencyRequest/emergencyRequest.service.ts
var INCLUDE = {
  caller: { select: { id: true, name: true, email: true, phone: true } },
  driver: { include: { user: { select: { id: true, name: true, phone: true } } } },
  ambulance: true,
  hospital: true,
  payment: true
};
var ALLOWED_TRANSITIONS = {
  ASSIGNED: ["DRIVER_EN_ROUTE"],
  DRIVER_EN_ROUTE: ["ARRIVED_AT_PICKUP"],
  ARRIVED_AT_PICKUP: ["PATIENT_ONBOARD"],
  PATIENT_ONBOARD: ["EN_ROUTE_TO_HOSPITAL"],
  EN_ROUTE_TO_HOSPITAL: ["ARRIVED_AT_HOSPITAL"],
  ARRIVED_AT_HOSPITAL: ["COMPLETED"]
};
var TIMESTAMP_FIELD_BY_STATUS = {
  DRIVER_EN_ROUTE: "driverEnRouteAt",
  ARRIVED_AT_PICKUP: "arrivedAtPickupAt",
  PATIENT_ONBOARD: "patientOnboardAt",
  EN_ROUTE_TO_HOSPITAL: "enRouteToHospitalAt",
  ARRIVED_AT_HOSPITAL: "arrivedAtHospitalAt",
  COMPLETED: "completedAt"
};
var createRequest = async (callerId, payload) => {
  const request = await prisma.emergencyRequest.create({
    data: { callerId, ...payload },
    include: INCLUDE
  });
  await createAdminNotifications({
    type: "REQUEST_CREATED",
    title: "New emergency request",
    message: `Emergency request #${request.id} needs dispatch.`,
    meta: { emergencyRequestId: request.id }
  });
  await writeAuditLog({
    actorId: callerId,
    action: "CREATE",
    entityType: "EmergencyRequest",
    entityId: request.id,
    message: `Emergency request created (priority: ${request.priority})`
  });
  return request;
};
var getAllRequests = async (query) => {
  const { page, limit, skip, sortBy, sortOrder } = buildPagination(query);
  const where = { isDeleted: false };
  if (query.status) where.status = query.status;
  if (query.priority) where.priority = query.priority;
  if (query.searchTerm) {
    where.OR = [
      { patientName: { contains: query.searchTerm, mode: "insensitive" } },
      { patientPhone: { contains: query.searchTerm, mode: "insensitive" } },
      { pickupAddress: { contains: query.searchTerm, mode: "insensitive" } }
    ];
  }
  const [requests, total] = await Promise.all([
    prisma.emergencyRequest.findMany({
      where,
      take: limit,
      skip,
      orderBy: { [sortBy]: sortOrder },
      include: INCLUDE
    }),
    prisma.emergencyRequest.count({ where })
  ]);
  return { data: requests, meta: buildMeta(page, limit, total) };
};
var getMyRequests = async (callerId, query) => {
  const { page, limit, skip, sortBy, sortOrder } = buildPagination(query);
  const where = { callerId, isDeleted: false };
  if (query.status) where.status = query.status;
  const [requests, total] = await Promise.all([
    prisma.emergencyRequest.findMany({
      where,
      take: limit,
      skip,
      orderBy: { [sortBy]: sortOrder },
      include: INCLUDE
    }),
    prisma.emergencyRequest.count({ where })
  ]);
  return { data: requests, meta: buildMeta(page, limit, total) };
};
var getDriverAssignedRequests = async (userId) => {
  const driver = await prisma.driverProfile.findUnique({ where: { userId } });
  if (!driver) throw new AppError(import_http_status5.default.NOT_FOUND, "Driver profile not found");
  return prisma.emergencyRequest.findMany({
    where: {
      driverId: driver.id,
      status: { notIn: ["COMPLETED", "CANCELLED"] },
      isDeleted: false
    },
    orderBy: { createdAt: "desc" },
    include: INCLUDE
  });
};
var getSingleRequest = async (id) => {
  const request = await prisma.emergencyRequest.findUnique({ where: { id }, include: INCLUDE });
  if (!request || request.isDeleted) {
    throw new AppError(import_http_status5.default.NOT_FOUND, "Emergency request not found");
  }
  return request;
};
var assignAmbulance = async (requestId, adminId, payload) => {
  const result = await prisma.$transaction(async (tx) => {
    const ambulance = await tx.ambulance.findUnique({
      where: { id: payload.ambulanceId },
      include: { driver: { include: { user: true } } }
    });
    if (!ambulance || ambulance.isDeleted) {
      throw new AppError(import_http_status5.default.NOT_FOUND, "Ambulance not found");
    }
    if (!ambulance.driver) {
      throw new AppError(import_http_status5.default.BAD_REQUEST, "Ambulance has no driver assigned to it");
    }
    if (ambulance.status !== "AVAILABLE") {
      throw new AppError(import_http_status5.default.CONFLICT, "Ambulance is not available for dispatch");
    }
    if (ambulance.driver.isDeleted || ambulance.driver.availability !== "AVAILABLE" || ambulance.driver.verificationStatus !== "APPROVED" || ambulance.driver.user.isDeleted || ambulance.driver.user.status !== "ACTIVE") {
      throw new AppError(
        import_http_status5.default.BAD_REQUEST,
        "Ambulance must have an active, approved, available driver"
      );
    }
    const requestUpdate = await tx.emergencyRequest.updateMany({
      where: { id: requestId, status: "REQUESTED", isDeleted: false },
      data: {
        status: "ASSIGNED",
        ambulanceId: ambulance.id,
        driverId: ambulance.driver.id,
        assignedById: adminId,
        assignedAt: /* @__PURE__ */ new Date()
      }
    });
    if (requestUpdate.count === 0) {
      throw new AppError(
        import_http_status5.default.CONFLICT,
        "This request is no longer awaiting dispatch (already assigned or cancelled)"
      );
    }
    const ambulanceUpdate = await tx.ambulance.updateMany({
      where: { id: ambulance.id, status: "AVAILABLE" },
      data: { status: "ON_TRIP" }
    });
    if (ambulanceUpdate.count === 0) {
      throw new AppError(
        import_http_status5.default.CONFLICT,
        "This ambulance was just claimed by another dispatch. Please pick another one."
      );
    }
    const driverUpdate = await tx.driverProfile.updateMany({
      where: { id: ambulance.driver.id, availability: "AVAILABLE" },
      data: { availability: "ON_TRIP" }
    });
    if (driverUpdate.count === 0) {
      throw new AppError(
        import_http_status5.default.CONFLICT,
        "This driver was just assigned elsewhere. Please pick another ambulance."
      );
    }
    return tx.emergencyRequest.findUniqueOrThrow({ where: { id: requestId }, include: INCLUDE });
  });
  await createNotification({
    userId: result.callerId,
    type: "REQUEST_ASSIGNED",
    title: "Ambulance dispatched",
    message: `Ambulance ${result.ambulance?.plateNumber} is on the way to ${result.pickupAddress}.`
  });
  if (result.driver) {
    await createNotification({
      userId: result.driver.userId,
      type: "REQUEST_ASSIGNED",
      title: "New trip assigned",
      message: `You have been assigned to emergency request #${result.id}.`
    });
  }
  await writeAuditLog({
    actorId: adminId,
    action: "ASSIGN",
    entityType: "EmergencyRequest",
    entityId: requestId,
    message: `Ambulance ${result.ambulance?.plateNumber} dispatched to request`,
    meta: { ambulanceId: payload.ambulanceId }
  });
  return result;
};
var updateStatus = async (requestId, actor, payload) => {
  const request = await prisma.emergencyRequest.findUnique({
    where: { id: requestId },
    include: { driver: true }
  });
  if (!request || request.isDeleted) {
    throw new AppError(import_http_status5.default.NOT_FOUND, "Emergency request not found");
  }
  if (actor.role === "DRIVER") {
    const driver = await prisma.driverProfile.findUnique({ where: { userId: actor.userId } });
    if (!driver || request.driverId !== driver.id) {
      throw new AppError(import_http_status5.default.FORBIDDEN, "You are not assigned to this request");
    }
  }
  const allowedNext = ALLOWED_TRANSITIONS[request.status] || [];
  if (!allowedNext.includes(payload.status)) {
    throw new AppError(
      import_http_status5.default.BAD_REQUEST,
      `Cannot move request from ${request.status} to ${payload.status}`
    );
  }
  if (payload.status === "EN_ROUTE_TO_HOSPITAL" && !payload.hospitalId) {
    throw new AppError(
      import_http_status5.default.BAD_REQUEST,
      "hospitalId is required when moving to EN_ROUTE_TO_HOSPITAL (hospital selection step)"
    );
  }
  const timestampField = TIMESTAMP_FIELD_BY_STATUS[payload.status];
  const data = {
    status: payload.status,
    ...timestampField ? { [timestampField]: /* @__PURE__ */ new Date() } : {},
    ...payload.hospitalId ? { hospitalId: payload.hospitalId } : {},
    ...payload.distanceKm !== void 0 ? { distanceKm: payload.distanceKm } : {},
    ...payload.fareAmount !== void 0 ? { fareAmount: payload.fareAmount } : {}
  };
  const updated = await prisma.$transaction(async (tx) => {
    const result = await tx.emergencyRequest.update({ where: { id: requestId }, data, include: INCLUDE });
    if (payload.status === "COMPLETED") {
      if (result.ambulanceId) {
        await tx.ambulance.update({ where: { id: result.ambulanceId }, data: { status: "AVAILABLE" } });
      }
      if (result.driverId) {
        await tx.driverProfile.update({ where: { id: result.driverId }, data: { availability: "AVAILABLE" } });
      }
      const fare = payload.fareAmount ?? result.fareAmount ?? 500;
      await tx.payment.upsert({
        where: { emergencyRequestId: result.id },
        update: {},
        create: {
          emergencyRequestId: result.id,
          merchantInvoiceNumber: result.id,
          amount: fare,
          gateway: "BKASH",
          status: "PENDING"
        }
      });
    }
    return result;
  });
  await createNotification({
    userId: updated.callerId,
    type: "REQUEST_STATUS_UPDATED",
    title: "Trip update",
    message: `Your emergency request status is now: ${updated.status.replaceAll("_", " ")}`
  });
  await writeAuditLog({
    actorId: actor.userId,
    action: "STATUS_CHANGE",
    entityType: "EmergencyRequest",
    entityId: requestId,
    message: `Status changed from ${request.status} to ${payload.status}`
  });
  return updated;
};
var cancelRequest = async (requestId, actor, payload) => {
  const request = await prisma.emergencyRequest.findUnique({ where: { id: requestId } });
  if (!request || request.isDeleted) {
    throw new AppError(import_http_status5.default.NOT_FOUND, "Emergency request not found");
  }
  if (["COMPLETED", "CANCELLED"].includes(request.status)) {
    throw new AppError(import_http_status5.default.BAD_REQUEST, `Cannot cancel a request that is already ${request.status}`);
  }
  if (actor.role === "USER" && request.callerId !== actor.userId) {
    throw new AppError(import_http_status5.default.FORBIDDEN, "You can only cancel your own requests");
  }
  const updated = await prisma.$transaction(async (tx) => {
    const result = await tx.emergencyRequest.update({
      where: { id: requestId },
      data: {
        status: "CANCELLED",
        cancelledById: actor.userId,
        cancelReason: payload.cancelReason,
        cancelledAt: /* @__PURE__ */ new Date()
      },
      include: INCLUDE
    });
    if (result.ambulanceId) {
      await tx.ambulance.update({ where: { id: result.ambulanceId }, data: { status: "AVAILABLE" } });
    }
    if (result.driverId) {
      await tx.driverProfile.update({ where: { id: result.driverId }, data: { availability: "AVAILABLE" } });
    }
    return result;
  });
  await createNotification({
    userId: updated.callerId,
    type: "REQUEST_CANCELLED",
    title: "Request cancelled",
    message: `Emergency request #${updated.id} was cancelled. Reason: ${payload.cancelReason}`
  });
  await writeAuditLog({
    actorId: actor.userId,
    action: "STATUS_CHANGE",
    entityType: "EmergencyRequest",
    entityId: requestId,
    message: `Request cancelled: ${payload.cancelReason}`
  });
  return updated;
};
var EmergencyRequestService = {
  createRequest,
  getAllRequests,
  getMyRequests,
  getDriverAssignedRequests,
  getSingleRequest,
  assignAmbulance,
  updateStatus,
  cancelRequest
};

// src/app/module/admin/admin.service.ts
var getDashboardStats = async () => {
  const [
    totalUsers,
    totalDrivers,
    totalAmbulances,
    availableAmbulances,
    totalHospitals,
    requestsByStatus,
    requestsByPriority,
    totalCompletedTrips,
    revenueAgg,
    pendingDriverVerifications
  ] = await Promise.all([
    prisma.user.count({ where: { role: "USER", isDeleted: false } }),
    prisma.user.count({ where: { role: "DRIVER", isDeleted: false } }),
    prisma.ambulance.count({ where: { isDeleted: false } }),
    prisma.ambulance.count({ where: { isDeleted: false, status: "AVAILABLE" } }),
    prisma.hospital.count({ where: { isDeleted: false } }),
    prisma.emergencyRequest.groupBy({
      by: ["status"],
      _count: { _all: true },
      where: { isDeleted: false }
    }),
    prisma.emergencyRequest.groupBy({
      by: ["priority"],
      _count: { _all: true },
      where: { isDeleted: false, status: { notIn: ["COMPLETED", "CANCELLED"] } }
    }),
    prisma.emergencyRequest.count({ where: { status: "COMPLETED" } }),
    prisma.payment.aggregate({ where: { status: "PAID" }, _sum: { amount: true } }),
    prisma.driverProfile.count({ where: { verificationStatus: "PENDING", isDeleted: false } })
  ]);
  return {
    totalUsers,
    totalDrivers,
    totalAmbulances,
    availableAmbulances,
    totalHospitals,
    totalCompletedTrips,
    totalRevenue: revenueAgg._sum.amount || 0,
    pendingDriverVerifications,
    requestsByStatus: requestsByStatus.map((r) => ({ status: r.status, count: r._count._all })),
    activeRequestsByPriority: requestsByPriority.map((r) => ({
      priority: r.priority,
      count: r._count._all
    }))
  };
};
var getDispatchDashboard = async (query) => {
  const { page, limit, skip } = buildPagination(query);
  const requestedWhere = {
    status: "REQUESTED",
    isDeleted: false
  };
  const availableAmbulanceWhere = {
    status: "AVAILABLE",
    isDeleted: false,
    driver: {
      is: {
        isDeleted: false,
        availability: "AVAILABLE",
        verificationStatus: "APPROVED",
        user: { is: { status: "ACTIVE", isDeleted: false } }
      }
    }
  };
  const [requests, totalRequests, availableAmbulances] = await Promise.all([
    prisma.emergencyRequest.findMany({
      where: requestedWhere,
      take: limit,
      skip,
      orderBy: { createdAt: "asc" },
      include: {
        caller: { select: { id: true, name: true, phone: true } }
      }
    }),
    prisma.emergencyRequest.count({ where: requestedWhere }),
    prisma.ambulance.findMany({
      where: availableAmbulanceWhere,
      orderBy: { createdAt: "asc" },
      include: {
        driver: {
          include: {
            user: { select: { id: true, name: true, phone: true } }
          }
        },
        homeHospital: { select: { id: true, name: true, address: true } }
      }
    })
  ]);
  return {
    requests,
    availableAmbulances,
    meta: buildMeta(page, limit, totalRequests)
  };
};
var assignAmbulance2 = (requestId, adminId, payload) => EmergencyRequestService.assignAmbulance(requestId, adminId, payload);
var getAuditLogs = async (query) => {
  const { page, limit, skip, sortBy, sortOrder } = buildPagination(query);
  const where = {};
  if (query.entityType) where.entityType = query.entityType;
  if (query.action) where.action = query.action;
  if (query.actorId) where.actorId = query.actorId;
  const [logs, total] = await Promise.all([
    prisma.auditLog.findMany({
      where,
      take: limit,
      skip,
      orderBy: { [sortBy]: sortOrder },
      include: { actor: { select: { id: true, name: true, email: true, role: true } } }
    }),
    prisma.auditLog.count({ where })
  ]);
  return { data: logs, meta: buildMeta(page, limit, total) };
};
var getAllUsers = async (query) => {
  const { page, limit, skip, sortBy, sortOrder } = buildPagination(query);
  const where = { isDeleted: false };
  if (query.role) where.role = query.role;
  if (query.status) where.status = query.status;
  if (query.searchTerm) {
    where.OR = [
      { name: { contains: query.searchTerm, mode: "insensitive" } },
      { email: { contains: query.searchTerm, mode: "insensitive" } }
    ];
  }
  const [users, total] = await Promise.all([
    prisma.user.findMany({
      where,
      take: limit,
      skip,
      orderBy: { [sortBy]: sortOrder },
      omit: { password: true }
    }),
    prisma.user.count({ where })
  ]);
  return { data: users, meta: buildMeta(page, limit, total) };
};
var updateUserStatus = async (userId, status, adminId) => {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user || user.isDeleted) {
    throw new AppError(import_http_status6.default.NOT_FOUND, "User not found");
  }
  if (user.role === "ADMIN") {
    throw new AppError(import_http_status6.default.FORBIDDEN, "Admin accounts cannot be blocked through this endpoint");
  }
  const updated = await prisma.user.update({
    where: { id: userId },
    data: { status },
    omit: { password: true }
  });
  await writeAuditLog({
    actorId: adminId,
    action: "UPDATE",
    entityType: "User",
    entityId: userId,
    message: `User status changed to ${status}`
  });
  return updated;
};
var AdminService = {
  getDashboardStats,
  getDispatchDashboard,
  assignAmbulance: assignAmbulance2,
  getAuditLogs,
  getAllUsers,
  updateUserStatus
};

// src/app/module/admin/admin.controller.ts
var getDashboardStats2 = catchAsync(async (_req, res) => {
  const result = await AdminService.getDashboardStats();
  sendResponse(res, {
    statusCode: import_http_status7.default.OK,
    success: true,
    message: "Dashboard statistics fetched successfully",
    data: result
  });
});
var getDispatchDashboard2 = catchAsync(async (req, res) => {
  const result = await AdminService.getDispatchDashboard(req.query);
  sendResponse(res, {
    statusCode: import_http_status7.default.OK,
    success: true,
    message: "Dispatch dashboard data fetched successfully",
    data: {
      requests: result.requests,
      availableAmbulances: result.availableAmbulances
    },
    meta: result.meta
  });
});
var assignAmbulance3 = catchAsync(async (req, res) => {
  const admin = req.user;
  const requestId = Array.isArray(req.params.requestId) ? req.params.requestId[0] : req.params.requestId;
  if (!requestId) {
    throw new Error("Emergency request ID is required");
  }
  const result = await AdminService.assignAmbulance(requestId, admin.userId, req.body);
  sendResponse(res, {
    statusCode: import_http_status7.default.OK,
    success: true,
    message: "Ambulance assigned successfully",
    data: result
  });
});
var getAuditLogs2 = catchAsync(async (req, res) => {
  const result = await AdminService.getAuditLogs(req.query);
  sendResponse(res, {
    statusCode: import_http_status7.default.OK,
    success: true,
    message: "Audit logs fetched successfully",
    data: result.data,
    meta: result.meta
  });
});
var getAllUsers2 = catchAsync(async (req, res) => {
  const result = await AdminService.getAllUsers(req.query);
  sendResponse(res, {
    statusCode: import_http_status7.default.OK,
    success: true,
    message: "Users fetched successfully",
    data: result.data,
    meta: result.meta
  });
});
var updateUserStatus2 = catchAsync(async (req, res) => {
  const admin = req.user;
  const userId = Array.isArray(req.params.userId) ? req.params.userId[0] : req.params.userId;
  if (!userId) {
    throw new Error("User ID is required");
  }
  const result = await AdminService.updateUserStatus(userId, req.body.status, admin.userId);
  sendResponse(res, {
    statusCode: import_http_status7.default.OK,
    success: true,
    message: "User status updated successfully",
    data: result
  });
});
var AdminController = {
  getDashboardStats: getDashboardStats2,
  getDispatchDashboard: getDispatchDashboard2,
  assignAmbulance: assignAmbulance3,
  getAuditLogs: getAuditLogs2,
  getAllUsers: getAllUsers2,
  updateUserStatus: updateUserStatus2
};

// src/app/module/admin/admin.validation.ts
var import_zod = require("zod");
var UpdateUserStatusZodSchema = import_zod.z.object({
  status: import_zod.z.enum(["ACTIVE", "BLOCKED"])
});
var AssignAmbulanceZodSchema = import_zod.z.object({
  ambulanceId: import_zod.z.string().uuid("A valid ambulanceId is required")
});
var AdminValidation = {
  UpdateUserStatusZodSchema,
  AssignAmbulanceZodSchema
};

// src/app/module/admin/admin.route.ts
var router = (0, import_express.Router)();
router.get("/dashboard-stats", auth(Role.ADMIN), AdminController.getDashboardStats);
router.get("/dispatch", auth(Role.ADMIN), AdminController.getDispatchDashboard);
router.post(
  "/dispatch/:requestId/assign",
  auth(Role.ADMIN),
  validateRequest(AdminValidation.AssignAmbulanceZodSchema),
  AdminController.assignAmbulance
);
router.get("/audit-logs", auth(Role.ADMIN), AdminController.getAuditLogs);
router.get("/users", auth(Role.ADMIN), AdminController.getAllUsers);
router.patch(
  "/users/:userId/status",
  auth(Role.ADMIN),
  validateRequest(AdminValidation.UpdateUserStatusZodSchema),
  AdminController.updateUserStatus
);
var AdminRoutes = router;

// src/app/module/ambulance/ambulance.route.ts
var import_express2 = require("express");

// src/app/module/ambulance/ambulance.controller.ts
var import_http_status9 = __toESM(require("http-status"), 1);

// src/app/module/ambulance/ambulance.service.ts
var import_http_status8 = __toESM(require("http-status"), 1);
var createAmbulance = async (payload, adminId) => {
  const existing = await prisma.ambulance.findUnique({ where: { plateNumber: payload.plateNumber } });
  if (existing) {
    throw new AppError(import_http_status8.default.CONFLICT, "An ambulance with this plate number already exists");
  }
  if (payload.driverId) {
    const driver = await prisma.driverProfile.findUnique({ where: { id: payload.driverId } });
    if (!driver || driver.isDeleted) {
      throw new AppError(import_http_status8.default.NOT_FOUND, "Driver not found");
    }
  }
  const ambulance = await prisma.ambulance.create({
    data: {
      plateNumber: payload.plateNumber,
      type: payload.type,
      homeHospitalId: payload.homeHospitalId,
      driverId: payload.driverId
    },
    include: { driver: { include: { user: { omit: { password: true } } } }, homeHospital: true }
  });
  await writeAuditLog({
    actorId: adminId,
    action: "CREATE",
    entityType: "Ambulance",
    entityId: ambulance.id,
    message: `Ambulance ${ambulance.plateNumber} added to fleet`
  });
  return ambulance;
};
var getAllAmbulances = async (query) => {
  const { page, limit, skip, sortBy, sortOrder } = buildPagination(query);
  const where = { isDeleted: false };
  if (query.status) where.status = query.status;
  if (query.type) where.type = query.type;
  if (query.searchTerm) {
    where.plateNumber = { contains: query.searchTerm, mode: "insensitive" };
  }
  const [ambulances, total] = await Promise.all([
    prisma.ambulance.findMany({
      where,
      take: limit,
      skip,
      orderBy: { [sortBy]: sortOrder },
      include: { driver: { include: { user: { omit: { password: true } } } }, homeHospital: true }
    }),
    prisma.ambulance.count({ where })
  ]);
  return { data: ambulances, meta: buildMeta(page, limit, total) };
};
var getSingleAmbulance = async (id) => {
  const ambulance = await prisma.ambulance.findUnique({
    where: { id },
    include: { driver: { include: { user: { omit: { password: true } } } }, homeHospital: true }
  });
  if (!ambulance || ambulance.isDeleted) {
    throw new AppError(import_http_status8.default.NOT_FOUND, "Ambulance not found");
  }
  return ambulance;
};
var updateAmbulance = async (id, payload) => {
  const ambulance = await prisma.ambulance.findUnique({ where: { id } });
  if (!ambulance || ambulance.isDeleted) {
    throw new AppError(import_http_status8.default.NOT_FOUND, "Ambulance not found");
  }
  return prisma.ambulance.update({
    where: { id },
    data: payload,
    include: { driver: { include: { user: { omit: { password: true } } } }, homeHospital: true }
  });
};
var softDeleteAmbulance = async (id, adminId) => {
  const ambulance = await prisma.ambulance.findUnique({ where: { id } });
  if (!ambulance || ambulance.isDeleted) {
    throw new AppError(import_http_status8.default.NOT_FOUND, "Ambulance not found");
  }
  const updated = await prisma.ambulance.update({
    where: { id },
    data: { isDeleted: true, deletedAt: /* @__PURE__ */ new Date(), status: "OUT_OF_SERVICE" }
  });
  await writeAuditLog({
    actorId: adminId,
    action: "DELETE",
    entityType: "Ambulance",
    entityId: id,
    message: `Ambulance ${ambulance.plateNumber} removed from fleet`
  });
  return updated;
};
var AmbulanceService = {
  createAmbulance,
  getAllAmbulances,
  getSingleAmbulance,
  updateAmbulance,
  softDeleteAmbulance
};

// src/app/module/ambulance/ambulance.controller.ts
var createAmbulance2 = catchAsync(async (req, res) => {
  const admin = req.user;
  const result = await AmbulanceService.createAmbulance(req.body, admin.userId);
  sendResponse(res, {
    statusCode: import_http_status9.default.CREATED,
    success: true,
    message: "Ambulance added to fleet successfully",
    data: result
  });
});
var getAllAmbulances2 = catchAsync(async (req, res) => {
  const result = await AmbulanceService.getAllAmbulances(req.query);
  sendResponse(res, {
    statusCode: import_http_status9.default.OK,
    success: true,
    message: "Ambulances fetched successfully",
    data: result.data,
    meta: result.meta
  });
});
var getSingleAmbulance2 = catchAsync(async (req, res) => {
  const ambulanceId = req.params.ambulanceId;
  const result = await AmbulanceService.getSingleAmbulance(ambulanceId);
  sendResponse(res, {
    statusCode: import_http_status9.default.OK,
    success: true,
    message: "Ambulance fetched successfully",
    data: result
  });
});
var updateAmbulance2 = catchAsync(async (req, res) => {
  const ambulanceId = req.params.ambulanceId;
  const result = await AmbulanceService.updateAmbulance(ambulanceId, req.body);
  sendResponse(res, {
    statusCode: import_http_status9.default.OK,
    success: true,
    message: "Ambulance updated successfully",
    data: result
  });
});
var softDeleteAmbulance2 = catchAsync(async (req, res) => {
  const admin = req.user;
  const ambulanceId = req.params.ambulanceId;
  const result = await AmbulanceService.softDeleteAmbulance(ambulanceId, admin.userId);
  sendResponse(res, {
    statusCode: import_http_status9.default.OK,
    success: true,
    message: "Ambulance removed successfully",
    data: result
  });
});
var AmbulanceController = {
  createAmbulance: createAmbulance2,
  getAllAmbulances: getAllAmbulances2,
  getSingleAmbulance: getSingleAmbulance2,
  updateAmbulance: updateAmbulance2,
  softDeleteAmbulance: softDeleteAmbulance2
};

// src/app/module/ambulance/ambulance.validation.ts
var import_zod2 = require("zod");
var AmbulanceTypeEnum = import_zod2.z.enum(["BASIC", "ADVANCED_LIFE_SUPPORT", "ICU", "NEONATAL"]);
var AmbulanceStatusEnum = import_zod2.z.enum(["AVAILABLE", "ON_TRIP", "MAINTENANCE", "OUT_OF_SERVICE"]);
var CreateAmbulanceZodSchema = import_zod2.z.object({
  plateNumber: import_zod2.z.string().min(2),
  type: AmbulanceTypeEnum.optional(),
  homeHospitalId: import_zod2.z.string().uuid().optional(),
  driverId: import_zod2.z.string().uuid().optional()
});
var UpdateAmbulanceZodSchema = import_zod2.z.object({
  type: AmbulanceTypeEnum.optional(),
  status: AmbulanceStatusEnum.optional(),
  homeHospitalId: import_zod2.z.string().uuid().nullable().optional(),
  driverId: import_zod2.z.string().uuid().nullable().optional()
});
var AmbulanceValidation = {
  CreateAmbulanceZodSchema,
  UpdateAmbulanceZodSchema
};

// src/app/module/ambulance/ambulance.route.ts
var router2 = (0, import_express2.Router)();
router2.post(
  "/",
  auth(Role.ADMIN),
  validateRequest(AmbulanceValidation.CreateAmbulanceZodSchema),
  AmbulanceController.createAmbulance
);
router2.get("/", auth(Role.ADMIN, Role.DRIVER), AmbulanceController.getAllAmbulances);
router2.get("/:ambulanceId", auth(Role.ADMIN, Role.DRIVER), AmbulanceController.getSingleAmbulance);
router2.patch(
  "/:ambulanceId",
  auth(Role.ADMIN),
  validateRequest(AmbulanceValidation.UpdateAmbulanceZodSchema),
  AmbulanceController.updateAmbulance
);
router2.delete("/:ambulanceId", auth(Role.ADMIN), AmbulanceController.softDeleteAmbulance);
var AmbulanceRoutes = router2;

// src/app/module/auth/auth.route.ts
var import_express3 = require("express");

// src/app/module/auth/auth.controller.ts
var import_http_status11 = __toESM(require("http-status"), 1);

// src/app/module/auth/auth.service.ts
var import_bcryptjs = __toESM(require("bcryptjs"), 1);
var import_crypto = __toESM(require("crypto"), 1);
var import_ejs = __toESM(require("ejs"), 1);
var import_http_status10 = __toESM(require("http-status"), 1);
var import_path2 = __toESM(require("path"), 1);

// src/app/lib/googleAuth.ts
var import_google_auth_library = require("google-auth-library");
var googleClient = new import_google_auth_library.OAuth2Client({
  client_id: config_default.google_client_id
});

// src/app/lib/nodemailer.ts
var import_nodemailer = __toESM(require("nodemailer"), 1);
var transporter = import_nodemailer.default.createTransport({
  host: config_default.smtp_host,
  port: Number(config_default.smtp_port) || 587,
  secure: false,
  auth: {
    user: config_default.smtp_user,
    pass: config_default.smtp_password
  }
});

// src/app/lib/redis.ts
var import_redis = require("redis");
var redisClient = (0, import_redis.createClient)({
  username: config_default.redis_user,
  password: config_default.redis_password,
  socket: {
    host: config_default.redis_host,
    port: Number(config_default.redis_port)
  }
});
var hasLoggedError = false;
redisClient.on("error", (err) => {
  if (!hasLoggedError) {
    console.error(
      ` Redis connection failed (${err.message}). Is Redis running at ${config_default.redis_host}:${config_default.redis_port}? OTP/email-verification, password reset, and bKash token caching will not work until it is.`
    );
    hasLoggedError = true;
  }
});
redisClient.on("connect", () => {
  hasLoggedError = false;
});

// src/app/module/auth/auth.service.ts
var OTP_EXPIRY_SECONDS = 5 * 60;
var generateAuthTokens = (user) => {
  const jwtPayload = {
    userId: user.id,
    name: user.name,
    email: user.email,
    role: user.role
  };
  const accessToken = jwtUtils.createToken(
    jwtPayload,
    config_default.jwt_access_secret,
    config_default.jwt_access_expires_in
  );
  const refreshToken3 = jwtUtils.createToken(
    jwtPayload,
    config_default.jwt_refresh_secret,
    config_default.jwt_refresh_expires_in
  );
  return { accessToken, refreshToken: refreshToken3 };
};
var renderTemplate = async (templateName, data) => {
  const templatePath = import_path2.default.join(process.cwd(), "src/app/templates", `${templateName}.ejs`);
  return import_ejs.default.renderFile(templatePath, data);
};
var registerUser = async (payload) => {
  const email = payload.email.trim().toLowerCase();
  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    throw new AppError(import_http_status10.default.CONFLICT, "A user with this email already exists");
  }
  const hashedPassword = await import_bcryptjs.default.hash(payload.password, Number(config_default.bcrypt_salt_rounds));
  const otp = import_crypto.default.randomInt(1e5, 1e6).toString();
  await redisClient.set(`register-otp:${email}`, otp, { EX: OTP_EXPIRY_SECONDS });
  await redisClient.set(
    `register-data:${email}`,
    JSON.stringify({
      name: payload.name,
      email,
      phone: payload.phone,
      password: hashedPassword
    }),
    { EX: OTP_EXPIRY_SECONDS }
  );
  const html = await renderTemplate("registration-otp", {
    name: payload.name,
    otp,
    expirationMinutes: OTP_EXPIRY_SECONDS / 60
  });
  await transporter.sendMail({
    from: config_default.email_sender,
    to: email,
    subject: "Verify your email - Emergency Ambulance Dispatch",
    html
  });
};
var verifyEmail = async (payload) => {
  const email = payload.email.trim().toLowerCase();
  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser?.emailVerified) {
    throw new AppError(import_http_status10.default.CONFLICT, "Email is already verified");
  }
  const otpKey = `register-otp:${email}`;
  const redisOtp = await redisClient.get(otpKey);
  if (!redisOtp) {
    throw new AppError(import_http_status10.default.BAD_REQUEST, "OTP expired. Please register again.");
  }
  if (redisOtp !== payload.otp) {
    throw new AppError(import_http_status10.default.BAD_REQUEST, "Invalid OTP");
  }
  const dataKey = `register-data:${email}`;
  const redisData = await redisClient.get(dataKey);
  if (!redisData) {
    throw new AppError(import_http_status10.default.BAD_REQUEST, "Registration session expired. Please register again.");
  }
  const parsed = JSON.parse(redisData);
  const user = await prisma.user.create({
    data: {
      name: parsed.name,
      email: parsed.email,
      phone: parsed.phone,
      password: parsed.password,
      role: Role.USER,
      status: UserStatus.ACTIVE,
      emailVerified: true,
      authProvider: AuthProvider.CREDENTIAL
    }
  });
  await redisClient.del([otpKey, dataKey]);
  const html = await renderTemplate("welcome", { name: user.name });
  await transporter.sendMail({
    from: config_default.email_sender,
    to: user.email,
    subject: "Welcome to Emergency Ambulance Dispatch",
    html
  });
  const tokens = generateAuthTokens(user);
  const { password: _pw, ...safeUser } = user;
  return { user: safeUser, ...tokens };
};
var loginUser = async (payload) => {
  const email = payload.email.trim().toLowerCase();
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw new AppError(import_http_status10.default.NOT_FOUND, "User not found");
  }
  if (user.isDeleted || user.status === UserStatus.DELETED) {
    throw new AppError(import_http_status10.default.FORBIDDEN, "This account has been deleted");
  }
  if (user.status === UserStatus.BLOCKED) {
    throw new AppError(import_http_status10.default.FORBIDDEN, "This account has been blocked");
  }
  if (!user.emailVerified) {
    throw new AppError(import_http_status10.default.FORBIDDEN, "Please verify your email before logging in");
  }
  if (!user.password) {
    throw new AppError(
      import_http_status10.default.BAD_REQUEST,
      "This account uses Google Sign-In. Please continue with Google."
    );
  }
  const isPasswordMatched = await import_bcryptjs.default.compare(payload.password, user.password);
  if (!isPasswordMatched) {
    throw new AppError(import_http_status10.default.UNAUTHORIZED, "Invalid credentials");
  }
  return generateAuthTokens(user);
};
var getMe = async (requestUser) => {
  const user = await prisma.user.findUnique({
    where: { id: requestUser.userId },
    include: { driver: { include: { ambulance: true } } },
    omit: { password: true }
  });
  if (!user) {
    throw new AppError(import_http_status10.default.NOT_FOUND, "User not found");
  }
  return user;
};
var refreshToken = async (token) => {
  const verified = jwtUtils.verifyToken(token, config_default.jwt_refresh_secret);
  if (!verified.success || !verified.data) {
    throw new AppError(import_http_status10.default.UNAUTHORIZED, "Invalid or expired refresh token");
  }
  const data = verified.data;
  const user = await prisma.user.findUnique({ where: { id: data.userId } });
  if (!user || user.isDeleted || user.status !== UserStatus.ACTIVE) {
    throw new AppError(import_http_status10.default.UNAUTHORIZED, "User is inactive or not found");
  }
  return generateAuthTokens(user);
};
var googleLogin = async (payload) => {
  let googlePayload;
  try {
    const ticket = await googleClient.verifyIdToken({
      idToken: payload.idToken,
      audience: config_default.google_client_id
    });
    googlePayload = ticket.getPayload();
  } catch (error) {
    throw new AppError(import_http_status10.default.UNAUTHORIZED, "Invalid or expired Google id token");
  }
  if (!googlePayload?.email) {
    throw new AppError(import_http_status10.default.BAD_REQUEST, "Google account has no email associated");
  }
  const email = googlePayload.email.trim().toLowerCase();
  let user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    user = await prisma.user.create({
      data: {
        name: googlePayload.name || email.split("@")[0] || email,
        email,
        role: Role.USER,
        status: UserStatus.ACTIVE,
        googleId: googlePayload.sub,
        authProvider: AuthProvider.GOOGLE,
        emailVerified: true
      }
    });
    const html = await renderTemplate("welcome", { name: user.name });
    await transporter.sendMail({
      from: config_default.email_sender,
      to: user.email,
      subject: "Welcome to Emergency Ambulance Dispatch",
      html
    });
  } else {
    if (user.isDeleted || user.status === UserStatus.DELETED) {
      throw new AppError(import_http_status10.default.FORBIDDEN, "This account has been deleted");
    }
    if (user.status === UserStatus.BLOCKED) {
      throw new AppError(import_http_status10.default.FORBIDDEN, "This account has been blocked");
    }
    if (!user.googleId) {
      user = await prisma.user.update({
        where: { id: user.id },
        data: { googleId: googlePayload.sub, emailVerified: true }
      });
    }
  }
  return generateAuthTokens(user);
};
var forgotPassword = async (payload) => {
  const email = payload.email.trim().toLowerCase();
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw new AppError(import_http_status10.default.NOT_FOUND, "User not found");
  }
  if (user.status === UserStatus.BLOCKED) {
    throw new AppError(import_http_status10.default.FORBIDDEN, "This account has been blocked");
  }
  if (user.isDeleted || user.status === UserStatus.DELETED) {
    throw new AppError(import_http_status10.default.FORBIDDEN, "This account has been deleted");
  }
  if (!user.password && user.authProvider === AuthProvider.GOOGLE) {
    throw new AppError(
      import_http_status10.default.BAD_REQUEST,
      "This account uses Google Sign-In and has no password to reset"
    );
  }
  const otp = import_crypto.default.randomInt(1e5, 1e6).toString();
  await redisClient.set(`forgot-password-otp:${email}`, otp, { EX: OTP_EXPIRY_SECONDS });
  const html = await renderTemplate("forgot-password", {
    name: user.name,
    otp,
    expirationMinutes: OTP_EXPIRY_SECONDS / 60
  });
  await transporter.sendMail({
    from: config_default.email_sender,
    to: user.email,
    subject: "Reset your password",
    html
  });
};
var resetPassword = async (payload) => {
  const email = payload.email.trim().toLowerCase();
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw new AppError(import_http_status10.default.NOT_FOUND, "User not found");
  }
  const otpKey = `forgot-password-otp:${email}`;
  const redisOtp = await redisClient.get(otpKey);
  if (!redisOtp) {
    throw new AppError(import_http_status10.default.BAD_REQUEST, "OTP expired. Please request a new one.");
  }
  if (redisOtp !== payload.otp) {
    throw new AppError(import_http_status10.default.BAD_REQUEST, "Invalid OTP");
  }
  const hashedPassword = await import_bcryptjs.default.hash(payload.newPassword, Number(config_default.bcrypt_salt_rounds));
  await prisma.user.update({
    where: { email },
    data: { password: hashedPassword, needPasswordChange: false }
  });
  await redisClient.del([otpKey]);
  const html = await renderTemplate("reset-password-success", { name: user.name });
  await transporter.sendMail({
    from: config_default.email_sender,
    to: user.email,
    subject: "Your password was changed",
    html
  });
};
var changePassword = async (requestUser, payload) => {
  const user = await prisma.user.findUnique({ where: { id: requestUser.userId } });
  if (!user || !user.password) {
    throw new AppError(import_http_status10.default.BAD_REQUEST, "Password change is not available for this account");
  }
  const isMatched = await import_bcryptjs.default.compare(payload.oldPassword, user.password);
  if (!isMatched) {
    throw new AppError(import_http_status10.default.UNAUTHORIZED, "Old password is incorrect");
  }
  const hashedPassword = await import_bcryptjs.default.hash(payload.newPassword, Number(config_default.bcrypt_salt_rounds));
  await prisma.user.update({
    where: { id: user.id },
    data: { password: hashedPassword, needPasswordChange: false }
  });
};
var AuthService = {
  registerUser,
  verifyEmail,
  loginUser,
  getMe,
  refreshToken,
  googleLogin,
  forgotPassword,
  resetPassword,
  changePassword
};

// src/app/module/auth/auth.controller.ts
var COOKIE_OPTS_ACCESS = {
  httpOnly: true,
  secure: config_default.node_env === "development" ? false : true,
  sameSite: config_default.node_env === "development" ? "lax" : "none",
  maxAge: 1e3 * 60 * 60 * 24
};
var COOKIE_OPTS_REFRESH = {
  httpOnly: true,
  secure: config_default.node_env === "development" ? false : true,
  sameSite: config_default.node_env === "development" ? "lax" : "none",
  maxAge: 1e3 * 60 * 60 * 24 * 30
};
var setAuthCookies = (res, accessToken, refreshToken3) => {
  res.cookie("accessToken", accessToken, COOKIE_OPTS_ACCESS);
  res.cookie("refreshToken", refreshToken3, COOKIE_OPTS_REFRESH);
};
var register = catchAsync(async (req, res) => {
  await AuthService.registerUser(req.body);
  sendResponse(res, {
    statusCode: import_http_status11.default.CREATED,
    success: true,
    message: `Verification OTP sent to ${req.body.email}`,
    data: null
  });
});
var verifyEmail2 = catchAsync(async (req, res) => {
  const result = await AuthService.verifyEmail(req.body);
  setAuthCookies(res, result.accessToken, result.refreshToken);
  sendResponse(res, {
    statusCode: import_http_status11.default.CREATED,
    success: true,
    message: "Email verified successfully",
    data: result
  });
});
var login = catchAsync(async (req, res) => {
  const result = await AuthService.loginUser(req.body);
  setAuthCookies(res, result.accessToken, result.refreshToken);
  sendResponse(res, {
    statusCode: import_http_status11.default.OK,
    success: true,
    message: "Logged in successfully",
    data: result
  });
});
var googleLogin2 = catchAsync(async (req, res) => {
  const result = await AuthService.googleLogin(req.body);
  setAuthCookies(res, result.accessToken, result.refreshToken);
  sendResponse(res, {
    statusCode: import_http_status11.default.OK,
    success: true,
    message: "Logged in with Google successfully",
    data: result
  });
});
var getMe2 = catchAsync(async (req, res) => {
  const user = req.user;
  if (!user) throw new AppError(import_http_status11.default.UNAUTHORIZED, "Missing user in request");
  const result = await AuthService.getMe(user);
  sendResponse(res, {
    statusCode: import_http_status11.default.OK,
    success: true,
    message: "Profile fetched successfully",
    data: result
  });
});
var refreshToken2 = catchAsync(async (req, res) => {
  const token = req.cookies?.refreshToken || req.body.refreshToken;
  if (!token) throw new AppError(import_http_status11.default.UNAUTHORIZED, "Refresh token is missing");
  const result = await AuthService.refreshToken(token);
  setAuthCookies(res, result.accessToken, result.refreshToken);
  sendResponse(res, {
    statusCode: import_http_status11.default.OK,
    success: true,
    message: "New tokens generated successfully",
    data: result
  });
});
var logout = catchAsync(async (_req, res) => {
  res.clearCookie("accessToken");
  res.clearCookie("refreshToken");
  sendResponse(res, {
    statusCode: import_http_status11.default.OK,
    success: true,
    message: "Logged out successfully",
    data: null
  });
});
var forgotPassword2 = catchAsync(async (req, res) => {
  await AuthService.forgotPassword(req.body);
  sendResponse(res, {
    statusCode: import_http_status11.default.OK,
    success: true,
    message: `Password reset OTP sent to ${req.body.email}`,
    data: null
  });
});
var resetPassword2 = catchAsync(async (req, res) => {
  await AuthService.resetPassword(req.body);
  sendResponse(res, {
    statusCode: import_http_status11.default.OK,
    success: true,
    message: "Password reset successfully",
    data: null
  });
});
var changePassword2 = catchAsync(async (req, res) => {
  const user = req.user;
  await AuthService.changePassword(user, req.body);
  sendResponse(res, {
    statusCode: import_http_status11.default.OK,
    success: true,
    message: "Password changed successfully",
    data: null
  });
});
var AuthController = {
  register,
  verifyEmail: verifyEmail2,
  login,
  googleLogin: googleLogin2,
  getMe: getMe2,
  refreshToken: refreshToken2,
  logout,
  forgotPassword: forgotPassword2,
  resetPassword: resetPassword2,
  changePassword: changePassword2
};

// src/app/module/auth/auth.validation.ts
var import_zod3 = require("zod");
var RegisterZodSchema = import_zod3.z.object({
  name: import_zod3.z.string({ message: "Name is required" }).min(2).max(100),
  email: import_zod3.z.string({ message: "Email is required" }).email(),
  phone: import_zod3.z.string().min(6).max(20).optional(),
  password: import_zod3.z.string({ message: "Password is required" }).min(6, "Password must be at least 6 characters")
});
var VerifyEmailZodSchema = import_zod3.z.object({
  email: import_zod3.z.string().email(),
  otp: import_zod3.z.string().length(6, "OTP must be 6 digits")
});
var LoginZodSchema = import_zod3.z.object({
  email: import_zod3.z.string({ message: "Email is required" }).email(),
  password: import_zod3.z.string({ message: "Password is required" })
});
var GoogleLoginZodSchema = import_zod3.z.object({
  idToken: import_zod3.z.string({ message: "Google idToken is required" }).trim().min(1, "Google idToken is required")
});
var ForgotPasswordZodSchema = import_zod3.z.object({
  email: import_zod3.z.string().email()
});
var ResetPasswordZodSchema = import_zod3.z.object({
  email: import_zod3.z.string().email(),
  otp: import_zod3.z.string().length(6, "OTP must be 6 digits"),
  newPassword: import_zod3.z.string().min(6, "Password must be at least 6 characters")
});
var ChangePasswordZodSchema = import_zod3.z.object({
  oldPassword: import_zod3.z.string({ message: "Old password is required" }),
  newPassword: import_zod3.z.string({ message: "New password is required" }).min(6, "Password must be at least 6 characters")
});
var AuthValidation = {
  RegisterZodSchema,
  VerifyEmailZodSchema,
  LoginZodSchema,
  GoogleLoginZodSchema,
  ForgotPasswordZodSchema,
  ResetPasswordZodSchema,
  ChangePasswordZodSchema
};

// src/app/module/auth/auth.route.ts
var router3 = (0, import_express3.Router)();
router3.post(
  "/register",
  strictRateLimiter,
  validateRequest(AuthValidation.RegisterZodSchema),
  AuthController.register
);
router3.post(
  "/verify-email",
  validateRequest(AuthValidation.VerifyEmailZodSchema),
  AuthController.verifyEmail
);
router3.post(
  "/login",
  strictRateLimiter,
  validateRequest(AuthValidation.LoginZodSchema),
  AuthController.login
);
router3.post(
  "/google",
  strictRateLimiter,
  validateRequest(AuthValidation.GoogleLoginZodSchema),
  AuthController.googleLogin
);
router3.get("/me", auth(Role.USER, Role.DRIVER, Role.ADMIN), AuthController.getMe);
router3.post("/refresh-token", AuthController.refreshToken);
router3.post("/logout", AuthController.logout);
router3.post(
  "/forgot-password",
  strictRateLimiter,
  validateRequest(AuthValidation.ForgotPasswordZodSchema),
  AuthController.forgotPassword
);
router3.post(
  "/reset-password",
  strictRateLimiter,
  validateRequest(AuthValidation.ResetPasswordZodSchema),
  AuthController.resetPassword
);
router3.patch(
  "/change-password",
  auth(Role.USER, Role.DRIVER, Role.ADMIN),
  validateRequest(AuthValidation.ChangePasswordZodSchema),
  AuthController.changePassword
);
var AuthRoutes = router3;

// src/app/module/driver/driver.route.ts
var import_express4 = require("express");

// src/app/module/driver/driver.controller.ts
var import_http_status13 = __toESM(require("http-status"), 1);

// src/app/module/driver/driver.service.ts
var import_bcryptjs2 = __toESM(require("bcryptjs"), 1);
var import_http_status12 = __toESM(require("http-status"), 1);

// src/app/lib/cloudinary.ts
var import_cloudinary = require("cloudinary");
import_cloudinary.v2.config({
  cloud_name: config_default.cloudinary_cloude_name,
  api_key: config_default.cloudinary_cloude_key,
  api_secret: config_default.cloudinary_cloude_secret,
  secure: true
});
var uploadBufferToCloudinary = (buffer, options) => {
  return new Promise((resolve, reject) => {
    const uploadStream = import_cloudinary.v2.uploader.upload_stream(
      {
        folder: options.folder,
        public_id: options.publicId,
        resource_type: "image",
        overwrite: true
      },
      (error, result) => {
        if (error || !result) {
          return reject(error || new Error("Cloudinary upload failed"));
        }
        resolve(result);
      }
    );
    uploadStream.end(buffer);
  });
};
var deleteFromCloudinary = async (publicId) => {
  try {
    await import_cloudinary.v2.uploader.destroy(publicId, { resource_type: "image" });
  } catch (error) {
    console.error("Failed to delete old Cloudinary asset:", error);
  }
};
var extractPublicIdFromUrl = (secureUrl) => {
  try {
    const afterUpload = secureUrl.split("/upload/")[1];
    if (!afterUpload) return null;
    const withoutVersion = afterUpload.replace(/^v\d+\//, "");
    const withoutExtension = withoutVersion.replace(/\.[^/.]+$/, "");
    return withoutExtension;
  } catch {
    return null;
  }
};

// src/app/module/driver/driver.service.ts
var createDriver = async (payload) => {
  const email = payload.email.trim().toLowerCase();
  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    throw new AppError(import_http_status12.default.CONFLICT, "A user with this email already exists");
  }
  const existingLicense = await prisma.driverProfile.findUnique({
    where: { licenseNumber: payload.licenseNumber }
  });
  if (existingLicense) {
    throw new AppError(import_http_status12.default.CONFLICT, "This license number is already registered");
  }
  const hashedPassword = await import_bcryptjs2.default.hash(payload.password, Number(config_default.bcrypt_salt_rounds));
  const driver = await prisma.$transaction(async (tx) => {
    const user = await tx.user.create({
      data: {
        name: payload.name,
        email,
        phone: payload.phone,
        password: hashedPassword,
        role: Role.DRIVER,
        status: UserStatus.ACTIVE,
        emailVerified: true,
        authProvider: AuthProvider.CREDENTIAL
      }
    });
    return tx.driverProfile.create({
      data: {
        userId: user.id,
        licenseNumber: payload.licenseNumber,
        yearsOfExperience: payload.yearsOfExperience ?? 0
      },
      include: { user: { omit: { password: true } } }
    });
  });
  await createNotification({
    userId: driver.userId,
    type: "DRIVER_VERIFICATION",
    title: "Driver account created",
    message: "Your account is awaiting admin verification. You'll be able to go online after approval."
  });
  await writeAuditLog({
    action: "CREATE",
    entityType: "DriverProfile",
    entityId: driver.id,
    message: `Driver account created for ${email}`
  });
  return driver;
};
var getAllDrivers = async (query) => {
  const { page, limit, skip, sortBy, sortOrder } = buildPagination(query);
  const where = { isDeleted: false };
  if (query.verificationStatus) {
    where.verificationStatus = query.verificationStatus;
  }
  if (query.availability) {
    where.availability = query.availability;
  }
  if (query.searchTerm) {
    where.OR = [
      { licenseNumber: { contains: query.searchTerm, mode: "insensitive" } },
      { user: { name: { contains: query.searchTerm, mode: "insensitive" } } },
      { user: { email: { contains: query.searchTerm, mode: "insensitive" } } }
    ];
  }
  const [drivers, total] = await Promise.all([
    prisma.driverProfile.findMany({
      where,
      take: limit,
      skip,
      orderBy: { [sortBy]: sortOrder },
      include: { user: { omit: { password: true } }, ambulance: true }
    }),
    prisma.driverProfile.count({ where })
  ]);
  return { data: drivers, meta: buildMeta(page, limit, total) };
};
var getSingleDriver = async (driverId) => {
  const driver = await prisma.driverProfile.findUnique({
    where: { id: driverId },
    include: { user: { omit: { password: true } }, ambulance: true }
  });
  if (!driver || driver.isDeleted) {
    throw new AppError(import_http_status12.default.NOT_FOUND, "Driver not found");
  }
  return driver;
};
var getMyDriverProfile = async (userId) => {
  const driver = await prisma.driverProfile.findUnique({
    where: { userId },
    include: { user: { omit: { password: true } }, ambulance: true }
  });
  if (!driver) {
    throw new AppError(import_http_status12.default.NOT_FOUND, "Driver profile not found");
  }
  return driver;
};
var updateDriver = async (driverId, payload) => {
  const driver = await prisma.driverProfile.findUnique({ where: { id: driverId } });
  if (!driver || driver.isDeleted) {
    throw new AppError(import_http_status12.default.NOT_FOUND, "Driver not found");
  }
  return prisma.driverProfile.update({
    where: { id: driverId },
    data: payload,
    include: { user: { omit: { password: true } } }
  });
};
var verifyDriver = async (driverId, adminId, payload) => {
  const driver = await prisma.driverProfile.findUnique({
    where: { id: driverId },
    include: { user: true }
  });
  if (!driver || driver.isDeleted) {
    throw new AppError(import_http_status12.default.NOT_FOUND, "Driver not found");
  }
  const updated = await prisma.driverProfile.update({
    where: { id: driverId },
    data: {
      verificationStatus: payload.verificationStatus,
      rejectionReason: payload.verificationStatus === "REJECTED" ? payload.rejectionReason : null,
      reviewedById: adminId,
      reviewedAt: /* @__PURE__ */ new Date()
    }
  });
  await createNotification({
    userId: driver.userId,
    type: "DRIVER_VERIFICATION",
    title: `Driver application ${payload.verificationStatus.toLowerCase()}`,
    message: payload.verificationStatus === "APPROVED" ? "Your driver application has been approved. You can now go online." : `Your driver application was rejected. Reason: ${payload.rejectionReason || "N/A"}`
  });
  await writeAuditLog({
    actorId: adminId,
    action: "STATUS_CHANGE",
    entityType: "DriverProfile",
    entityId: driverId,
    message: `Driver verification set to ${payload.verificationStatus}`
  });
  return updated;
};
var updateMyAvailability = async (userId, payload) => {
  const driver = await prisma.driverProfile.findUnique({ where: { userId } });
  if (!driver || driver.isDeleted) {
    throw new AppError(import_http_status12.default.NOT_FOUND, "Driver profile not found");
  }
  if (driver.verificationStatus !== "APPROVED") {
    throw new AppError(import_http_status12.default.FORBIDDEN, "Driver is not yet verified by admin");
  }
  const hasActiveTrip = await prisma.emergencyRequest.findFirst({
    where: {
      driverId: driver.id,
      isDeleted: false,
      status: {
        notIn: ["COMPLETED", "CANCELLED"]
      }
    },
    select: { id: true }
  });
  if (driver.availability === "ON_TRIP" && hasActiveTrip && payload.availability !== "ON_TRIP") {
    throw new AppError(
      import_http_status12.default.BAD_REQUEST,
      "Cannot change availability while on an active trip"
    );
  }
  return prisma.driverProfile.update({
    where: { userId },
    data: { availability: payload.availability }
  });
};
var updateMyLocation = async (userId, payload) => {
  const driver = await prisma.driverProfile.findUnique({ where: { userId }, include: { ambulance: true } });
  if (!driver || driver.isDeleted) {
    throw new AppError(import_http_status12.default.NOT_FOUND, "Driver profile not found");
  }
  await prisma.driverProfile.update({
    where: { userId },
    data: { currentLat: payload.lat, currentLng: payload.lng, locationUpdatedAt: /* @__PURE__ */ new Date() }
  });
  if (driver.ambulance) {
    await prisma.ambulance.update({
      where: { id: driver.ambulance.id },
      data: { currentLat: payload.lat, currentLng: payload.lng, locationUpdatedAt: /* @__PURE__ */ new Date() }
    });
  }
  return { lat: payload.lat, lng: payload.lng };
};
var softDeleteDriver = async (driverId, adminId) => {
  const driver = await prisma.driverProfile.findUnique({ where: { id: driverId } });
  if (!driver || driver.isDeleted) {
    throw new AppError(import_http_status12.default.NOT_FOUND, "Driver not found");
  }
  const updated = await prisma.driverProfile.update({
    where: { id: driverId },
    data: { isDeleted: true, deletedAt: /* @__PURE__ */ new Date(), availability: "OFFLINE" }
  });
  await prisma.user.update({
    where: { id: driver.userId },
    data: { isDeleted: true, deletedAt: /* @__PURE__ */ new Date(), status: UserStatus.DELETED }
  });
  await writeAuditLog({
    actorId: adminId,
    action: "DELETE",
    entityType: "DriverProfile",
    entityId: driverId,
    message: "Driver soft-deleted"
  });
  return updated;
};
var updateMyLicensePhoto = async (userId, file) => {
  if (!file) {
    throw new AppError(import_http_status12.default.BAD_REQUEST, "No image file was uploaded");
  }
  const driver = await prisma.driverProfile.findUnique({ where: { userId } });
  if (!driver || driver.isDeleted) {
    throw new AppError(import_http_status12.default.NOT_FOUND, "Driver profile not found");
  }
  const uploadResult = await uploadBufferToCloudinary(file.buffer, {
    folder: "ambulance-dispatch/license-photos",
    publicId: driver.id
  });
  const previousLicensePhoto = driver.licensePhoto;
  if (previousLicensePhoto) {
    const oldPublicId = extractPublicIdFromUrl(previousLicensePhoto);
    if (oldPublicId && oldPublicId !== uploadResult.public_id) {
      await deleteFromCloudinary(oldPublicId);
    }
  }
  const updated = await prisma.driverProfile.update({
    where: { userId },
    data: {
      licensePhoto: uploadResult.secure_url,
      verificationStatus: "PENDING",
      rejectionReason: null
    },
    include: { user: { omit: { password: true } } }
  });
  await writeAuditLog({
    actorId: userId,
    action: "UPDATE",
    entityType: "DriverProfile",
    entityId: driver.id,
    message: "Driver uploaded a new license photo; verification reset to PENDING"
  });
  return updated;
};
var DriverService = {
  createDriver,
  getAllDrivers,
  getSingleDriver,
  getMyDriverProfile,
  updateDriver,
  verifyDriver,
  updateMyAvailability,
  updateMyLocation,
  softDeleteDriver,
  updateMyLicensePhoto
};

// src/app/module/driver/driver.controller.ts
var createDriver2 = catchAsync(async (req, res) => {
  const result = await DriverService.createDriver(req.body);
  sendResponse(res, {
    statusCode: import_http_status13.default.CREATED,
    success: true,
    message: "Driver account created successfully",
    data: result
  });
});
var getAllDrivers2 = catchAsync(async (req, res) => {
  const result = await DriverService.getAllDrivers(req.query);
  sendResponse(res, {
    statusCode: import_http_status13.default.OK,
    success: true,
    message: "Drivers fetched successfully",
    data: result.data,
    meta: result.meta
  });
});
var getSingleDriver2 = catchAsync(async (req, res) => {
  const driverId = req.params.driverId;
  if (typeof driverId !== "string" || driverId.trim() === "") {
    return sendResponse(res, {
      statusCode: import_http_status13.default.BAD_REQUEST,
      success: false,
      message: "Driver ID is required",
      data: void 0
    });
  }
  const result = await DriverService.getSingleDriver(driverId);
  sendResponse(res, {
    statusCode: import_http_status13.default.OK,
    success: true,
    message: "Driver fetched successfully",
    data: result
  });
});
var getMyDriverProfile2 = catchAsync(async (req, res) => {
  const user = req.user;
  const result = await DriverService.getMyDriverProfile(user.userId);
  sendResponse(res, {
    statusCode: import_http_status13.default.OK,
    success: true,
    message: "Driver profile fetched successfully",
    data: result
  });
});
var updateDriver2 = catchAsync(async (req, res) => {
  const driverId = req.params.driverId;
  if (typeof driverId !== "string" || driverId.trim() === "") {
    return sendResponse(res, {
      statusCode: import_http_status13.default.BAD_REQUEST,
      success: false,
      message: "Driver ID is required",
      data: void 0
    });
  }
  const result = await DriverService.updateDriver(driverId, req.body);
  sendResponse(res, {
    statusCode: import_http_status13.default.OK,
    success: true,
    message: "Driver updated successfully",
    data: result
  });
});
var verifyDriver2 = catchAsync(async (req, res) => {
  const admin = req.user;
  const driverId = req.params.driverId;
  if (typeof driverId !== "string" || driverId.trim() === "") {
    return sendResponse(res, {
      statusCode: import_http_status13.default.BAD_REQUEST,
      success: false,
      message: "Driver ID is required",
      data: void 0
    });
  }
  const result = await DriverService.verifyDriver(driverId, admin.userId, req.body);
  sendResponse(res, {
    statusCode: import_http_status13.default.OK,
    success: true,
    message: "Driver verification updated successfully",
    data: result
  });
});
var updateMyAvailability2 = catchAsync(async (req, res) => {
  const user = req.user;
  const result = await DriverService.updateMyAvailability(user.userId, req.body);
  sendResponse(res, {
    statusCode: import_http_status13.default.OK,
    success: true,
    message: "Availability updated successfully",
    data: result
  });
});
var updateMyLocation2 = catchAsync(async (req, res) => {
  const user = req.user;
  const result = await DriverService.updateMyLocation(user.userId, req.body);
  sendResponse(res, {
    statusCode: import_http_status13.default.OK,
    success: true,
    message: "Location updated successfully",
    data: result
  });
});
var softDeleteDriver2 = catchAsync(async (req, res) => {
  const admin = req.user;
  const driverId = req.params.driverId;
  if (typeof driverId !== "string" || driverId.trim() === "") {
    return sendResponse(res, {
      statusCode: import_http_status13.default.BAD_REQUEST,
      success: false,
      message: "Driver ID is required",
      data: void 0
    });
  }
  const result = await DriverService.softDeleteDriver(driverId, admin.userId);
  sendResponse(res, {
    statusCode: import_http_status13.default.OK,
    success: true,
    message: "Driver deleted successfully",
    data: result
  });
});
var updateMyLicensePhoto2 = catchAsync(async (req, res) => {
  const user = req.user;
  const result = await DriverService.updateMyLicensePhoto(user.userId, req.file);
  sendResponse(res, {
    statusCode: import_http_status13.default.OK,
    success: true,
    message: "License photo updated successfully. Verification status reset to pending review.",
    data: result
  });
});
var DriverController = {
  createDriver: createDriver2,
  getAllDrivers: getAllDrivers2,
  getSingleDriver: getSingleDriver2,
  getMyDriverProfile: getMyDriverProfile2,
  updateDriver: updateDriver2,
  verifyDriver: verifyDriver2,
  updateMyAvailability: updateMyAvailability2,
  updateMyLocation: updateMyLocation2,
  softDeleteDriver: softDeleteDriver2,
  updateMyLicensePhoto: updateMyLicensePhoto2
};

// src/app/module/driver/driver.validation.ts
var import_zod4 = require("zod");
var CreateDriverZodSchema = import_zod4.z.object({
  name: import_zod4.z.string().min(2),
  email: import_zod4.z.string().email(),
  password: import_zod4.z.string().min(6),
  phone: import_zod4.z.string().optional(),
  licenseNumber: import_zod4.z.string().min(3),
  yearsOfExperience: import_zod4.z.number().int().min(0).optional()
});
var UpdateDriverZodSchema = import_zod4.z.object({
  licenseNumber: import_zod4.z.string().min(3).optional(),
  yearsOfExperience: import_zod4.z.number().int().min(0).optional()
});
var VerifyDriverZodSchema = import_zod4.z.object({
  verificationStatus: import_zod4.z.enum(["APPROVED", "REJECTED"]),
  rejectionReason: import_zod4.z.string().optional()
});
var UpdateAvailabilityZodSchema = import_zod4.z.object({
  availability: import_zod4.z.enum(["OFFLINE", "AVAILABLE", "ON_TRIP"])
});
var UpdateLocationZodSchema = import_zod4.z.object({
  lat: import_zod4.z.number().min(-90).max(90),
  lng: import_zod4.z.number().min(-180).max(180)
});
var DriverValidation = {
  CreateDriverZodSchema,
  UpdateDriverZodSchema,
  VerifyDriverZodSchema,
  UpdateAvailabilityZodSchema,
  UpdateLocationZodSchema
};

// src/app/middleware/upload.ts
var import_multer = __toESM(require("multer"), 1);
var ALLOWED_MIME_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
var MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;
var storage = import_multer.default.memoryStorage();
var fileFilter = (_req, file, cb) => {
  if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
    return cb(new AppError(400, "Only JPEG, PNG, and WEBP images are allowed"));
  }
  cb(null, true);
};
var upload = (0, import_multer.default)({
  storage,
  fileFilter,
  limits: { fileSize: MAX_FILE_SIZE_BYTES }
});

// src/app/module/driver/driver.route.ts
var router4 = (0, import_express4.Router)();
router4.post(
  "/",
  auth(Role.ADMIN),
  validateRequest(DriverValidation.CreateDriverZodSchema),
  DriverController.createDriver
);
router4.get("/", auth(Role.ADMIN), DriverController.getAllDrivers);
router4.get("/me", auth(Role.DRIVER), DriverController.getMyDriverProfile);
router4.patch(
  "/me/availability",
  auth(Role.DRIVER),
  validateRequest(DriverValidation.UpdateAvailabilityZodSchema),
  DriverController.updateMyAvailability
);
router4.patch(
  "/me/location",
  auth(Role.DRIVER),
  validateRequest(DriverValidation.UpdateLocationZodSchema),
  DriverController.updateMyLocation
);
router4.get("/:driverId", auth(Role.ADMIN), DriverController.getSingleDriver);
router4.patch(
  "/:driverId",
  auth(Role.ADMIN),
  validateRequest(DriverValidation.UpdateDriverZodSchema),
  DriverController.updateDriver
);
router4.patch(
  "/:driverId/verify",
  auth(Role.ADMIN),
  validateRequest(DriverValidation.VerifyDriverZodSchema),
  DriverController.verifyDriver
);
router4.patch(
  "/me/license-photo",
  auth(Role.DRIVER),
  upload.single("licensePhoto"),
  DriverController.updateMyLicensePhoto
);
router4.delete("/:driverId", auth(Role.ADMIN), DriverController.softDeleteDriver);
var DriverRoutes = router4;

// src/app/module/emergencyRequest/emergencyRequest.route.ts
var import_express5 = require("express");

// src/app/module/emergencyRequest/emergencyRequest.controller.ts
var import_http_status14 = __toESM(require("http-status"), 1);
var createRequest2 = catchAsync(async (req, res) => {
  const user = req.user;
  const result = await EmergencyRequestService.createRequest(user.userId, req.body);
  sendResponse(res, {
    statusCode: import_http_status14.default.CREATED,
    success: true,
    message: "Emergency request submitted. Help is on the way.",
    data: result
  });
});
var getAllRequests2 = catchAsync(async (req, res) => {
  const result = await EmergencyRequestService.getAllRequests(req.query);
  sendResponse(res, {
    statusCode: import_http_status14.default.OK,
    success: true,
    message: "Emergency requests fetched successfully",
    data: result.data,
    meta: result.meta
  });
});
var getMyRequests2 = catchAsync(async (req, res) => {
  const user = req.user;
  const result = await EmergencyRequestService.getMyRequests(user.userId, req.query);
  sendResponse(res, {
    statusCode: import_http_status14.default.OK,
    success: true,
    message: "Your requests fetched successfully",
    data: result.data,
    meta: result.meta
  });
});
var getDriverAssignedRequests2 = catchAsync(async (req, res) => {
  const user = req.user;
  const result = await EmergencyRequestService.getDriverAssignedRequests(user.userId);
  sendResponse(res, {
    statusCode: import_http_status14.default.OK,
    success: true,
    message: "Assigned requests fetched successfully",
    data: result
  });
});
var getSingleRequest2 = catchAsync(async (req, res) => {
  const requestId = Array.isArray(req.params.requestId) ? req.params.requestId[0] : req.params.requestId;
  if (!requestId) {
    return sendResponse(res, {
      statusCode: import_http_status14.default.BAD_REQUEST,
      success: false,
      message: "Invalid request ID",
      data: null
    });
  }
  const result = await EmergencyRequestService.getSingleRequest(requestId);
  sendResponse(res, {
    statusCode: import_http_status14.default.OK,
    success: true,
    message: "Emergency request fetched successfully",
    data: result
  });
});
var assignAmbulance4 = catchAsync(async (req, res) => {
  const admin = req.user;
  const requestId = Array.isArray(req.params.requestId) ? req.params.requestId[0] : req.params.requestId;
  if (!requestId) {
    return sendResponse(res, {
      statusCode: import_http_status14.default.BAD_REQUEST,
      success: false,
      message: "Invalid request ID",
      data: null
    });
  }
  const result = await EmergencyRequestService.assignAmbulance(requestId, admin.userId, req.body);
  sendResponse(res, {
    statusCode: import_http_status14.default.OK,
    success: true,
    message: "Ambulance dispatched successfully",
    data: result
  });
});
var updateStatus2 = catchAsync(async (req, res) => {
  const user = req.user;
  const requestId = Array.isArray(req.params.requestId) ? req.params.requestId[0] : req.params.requestId;
  if (!requestId) {
    return sendResponse(res, {
      statusCode: import_http_status14.default.BAD_REQUEST,
      success: false,
      message: "Invalid request ID",
      data: null
    });
  }
  const result = await EmergencyRequestService.updateStatus(requestId, user, req.body);
  sendResponse(res, {
    statusCode: import_http_status14.default.OK,
    success: true,
    message: "Request status updated successfully",
    data: result
  });
});
var cancelRequest2 = catchAsync(async (req, res) => {
  const user = req.user;
  const requestId = Array.isArray(req.params.requestId) ? req.params.requestId[0] : req.params.requestId;
  if (!requestId) {
    return sendResponse(res, {
      statusCode: import_http_status14.default.BAD_REQUEST,
      success: false,
      message: "Invalid request ID",
      data: null
    });
  }
  const result = await EmergencyRequestService.cancelRequest(requestId, user, req.body);
  sendResponse(res, {
    statusCode: import_http_status14.default.OK,
    success: true,
    message: "Request cancelled successfully",
    data: result
  });
});
var EmergencyRequestController = {
  createRequest: createRequest2,
  getAllRequests: getAllRequests2,
  getMyRequests: getMyRequests2,
  getDriverAssignedRequests: getDriverAssignedRequests2,
  getSingleRequest: getSingleRequest2,
  assignAmbulance: assignAmbulance4,
  updateStatus: updateStatus2,
  cancelRequest: cancelRequest2
};

// src/app/module/emergencyRequest/emergencyRequest.validation.ts
var import_zod5 = require("zod");
var PriorityEnum = import_zod5.z.enum(["CRITICAL", "HIGH", "MEDIUM", "LOW"]);
var CreateEmergencyRequestZodSchema = import_zod5.z.object({
  patientName: import_zod5.z.string().min(2),
  patientPhone: import_zod5.z.string().min(6),
  patientAge: import_zod5.z.number().int().min(0).max(130).optional(),
  patientGender: import_zod5.z.enum(["MALE", "FEMALE", "OTHER"]).optional(),
  notes: import_zod5.z.string().optional(),
  pickupAddress: import_zod5.z.string().min(3),
  pickupLat: import_zod5.z.number().min(-90).max(90),
  pickupLng: import_zod5.z.number().min(-180).max(180),
  priority: PriorityEnum.optional()
});
var AssignAmbulanceZodSchema2 = import_zod5.z.object({
  ambulanceId: import_zod5.z.string().uuid("A valid ambulanceId is required")
});
var UpdateStatusZodSchema = import_zod5.z.object({
  status: import_zod5.z.enum([
    "DRIVER_EN_ROUTE",
    "ARRIVED_AT_PICKUP",
    "PATIENT_ONBOARD",
    "EN_ROUTE_TO_HOSPITAL",
    "ARRIVED_AT_HOSPITAL",
    "COMPLETED"
  ]),
  hospitalId: import_zod5.z.string().uuid().optional(),
  distanceKm: import_zod5.z.number().min(0).optional(),
  fareAmount: import_zod5.z.number().min(0).optional()
});
var CancelRequestZodSchema = import_zod5.z.object({
  cancelReason: import_zod5.z.string().min(3, "Please provide a cancellation reason")
});
var EmergencyRequestValidation = {
  CreateEmergencyRequestZodSchema,
  AssignAmbulanceZodSchema: AssignAmbulanceZodSchema2,
  UpdateStatusZodSchema,
  CancelRequestZodSchema
};

// src/app/module/emergencyRequest/emergencyRequest.route.ts
var router5 = (0, import_express5.Router)();
router5.post(
  "/",
  auth(Role.USER),
  emergencyRequestLimiter,
  validateRequest(EmergencyRequestValidation.CreateEmergencyRequestZodSchema),
  EmergencyRequestController.createRequest
);
router5.get("/", auth(Role.ADMIN), EmergencyRequestController.getAllRequests);
router5.get("/my-requests", auth(Role.USER), EmergencyRequestController.getMyRequests);
router5.get(
  "/driver/assigned",
  auth(Role.DRIVER),
  EmergencyRequestController.getDriverAssignedRequests
);
router5.get(
  "/:requestId",
  auth(Role.ADMIN, Role.DRIVER, Role.USER),
  EmergencyRequestController.getSingleRequest
);
router5.post(
  "/:requestId/assign",
  auth(Role.ADMIN),
  validateRequest(EmergencyRequestValidation.AssignAmbulanceZodSchema),
  EmergencyRequestController.assignAmbulance
);
router5.patch(
  "/:requestId/status",
  auth(Role.DRIVER, Role.ADMIN),
  validateRequest(EmergencyRequestValidation.UpdateStatusZodSchema),
  EmergencyRequestController.updateStatus
);
router5.patch(
  "/:requestId/cancel",
  auth(Role.USER, Role.ADMIN),
  validateRequest(EmergencyRequestValidation.CancelRequestZodSchema),
  EmergencyRequestController.cancelRequest
);
var EmergencyRequestRoutes = router5;

// src/app/module/hospital/hospital.route.ts
var import_express6 = require("express");

// src/app/module/hospital/hospital.controller.ts
var import_http_status16 = __toESM(require("http-status"), 1);

// src/app/module/hospital/hospital.service.ts
var import_http_status15 = __toESM(require("http-status"), 1);
var createHospital = async (payload, adminId) => {
  const hospital = await prisma.hospital.create({ data: payload });
  await writeAuditLog({
    actorId: adminId,
    action: "CREATE",
    entityType: "Hospital",
    entityId: hospital.id,
    message: `Hospital "${hospital.name}" added`
  });
  return hospital;
};
var getAllHospitals = async (query) => {
  const { page, limit, skip, sortBy, sortOrder } = buildPagination(query);
  const where = { isDeleted: false };
  if (query.isActive !== void 0) where.isActive = query.isActive === "true";
  if (query.searchTerm) {
    where.OR = [
      { name: { contains: query.searchTerm, mode: "insensitive" } },
      { address: { contains: query.searchTerm, mode: "insensitive" } }
    ];
  }
  const [hospitals, total] = await Promise.all([
    prisma.hospital.findMany({ where, take: limit, skip, orderBy: { [sortBy]: sortOrder } }),
    prisma.hospital.count({ where })
  ]);
  return { data: hospitals, meta: buildMeta(page, limit, total) };
};
var getSingleHospital = async (id) => {
  const hospital = await prisma.hospital.findUnique({ where: { id } });
  if (!hospital || hospital.isDeleted) {
    throw new AppError(import_http_status15.default.NOT_FOUND, "Hospital not found");
  }
  return hospital;
};
var updateHospital = async (id, payload) => {
  const hospital = await prisma.hospital.findUnique({ where: { id } });
  if (!hospital || hospital.isDeleted) {
    throw new AppError(import_http_status15.default.NOT_FOUND, "Hospital not found");
  }
  return prisma.hospital.update({ where: { id }, data: payload });
};
var softDeleteHospital = async (id, adminId) => {
  const hospital = await prisma.hospital.findUnique({ where: { id } });
  if (!hospital || hospital.isDeleted) {
    throw new AppError(import_http_status15.default.NOT_FOUND, "Hospital not found");
  }
  const updated = await prisma.hospital.update({
    where: { id },
    data: { isDeleted: true, deletedAt: /* @__PURE__ */ new Date(), isActive: false }
  });
  await writeAuditLog({
    actorId: adminId,
    action: "DELETE",
    entityType: "Hospital",
    entityId: id,
    message: `Hospital "${hospital.name}" removed`
  });
  return updated;
};
var HospitalService = {
  createHospital,
  getAllHospitals,
  getSingleHospital,
  updateHospital,
  softDeleteHospital
};

// src/app/module/hospital/hospital.controller.ts
var createHospital2 = catchAsync(async (req, res) => {
  const admin = req.user;
  const result = await HospitalService.createHospital(req.body, admin.userId);
  sendResponse(res, {
    statusCode: import_http_status16.default.CREATED,
    success: true,
    message: "Hospital added successfully",
    data: result
  });
});
var getAllHospitals2 = catchAsync(async (req, res) => {
  const result = await HospitalService.getAllHospitals(req.query);
  sendResponse(res, {
    statusCode: import_http_status16.default.OK,
    success: true,
    message: "Hospitals fetched successfully",
    data: result.data,
    meta: result.meta
  });
});
var getSingleHospital2 = catchAsync(async (req, res) => {
  const hospitalId = Array.isArray(req.params.hospitalId) ? req.params.hospitalId[0] : req.params.hospitalId;
  const result = await HospitalService.getSingleHospital(hospitalId);
  sendResponse(res, {
    statusCode: import_http_status16.default.OK,
    success: true,
    message: "Hospital fetched successfully",
    data: result
  });
});
var updateHospital2 = catchAsync(async (req, res) => {
  const hospitalId = Array.isArray(req.params.hospitalId) ? req.params.hospitalId[0] : req.params.hospitalId;
  const result = await HospitalService.updateHospital(hospitalId, req.body);
  sendResponse(res, {
    statusCode: import_http_status16.default.OK,
    success: true,
    message: "Hospital updated successfully",
    data: result
  });
});
var softDeleteHospital2 = catchAsync(async (req, res) => {
  const admin = req.user;
  const hospitalId = Array.isArray(req.params.hospitalId) ? req.params.hospitalId[0] : req.params.hospitalId;
  const result = await HospitalService.softDeleteHospital(hospitalId, admin.userId);
  sendResponse(res, {
    statusCode: import_http_status16.default.OK,
    success: true,
    message: "Hospital removed successfully",
    data: result
  });
});
var HospitalController = {
  createHospital: createHospital2,
  getAllHospitals: getAllHospitals2,
  getSingleHospital: getSingleHospital2,
  updateHospital: updateHospital2,
  softDeleteHospital: softDeleteHospital2
};

// src/app/module/hospital/hospital.validation.ts
var import_zod6 = require("zod");
var CreateHospitalZodSchema = import_zod6.z.object({
  name: import_zod6.z.string().min(2),
  address: import_zod6.z.string().min(3),
  lat: import_zod6.z.number().min(-90).max(90),
  lng: import_zod6.z.number().min(-180).max(180),
  contactNumber: import_zod6.z.string().min(5),
  hasEmergencyUnit: import_zod6.z.boolean().optional(),
  bedCapacity: import_zod6.z.number().int().min(0).optional()
});
var UpdateHospitalZodSchema = import_zod6.z.object({
  name: import_zod6.z.string().min(2).optional(),
  address: import_zod6.z.string().min(3).optional(),
  lat: import_zod6.z.number().min(-90).max(90).optional(),
  lng: import_zod6.z.number().min(-180).max(180).optional(),
  contactNumber: import_zod6.z.string().min(5).optional(),
  hasEmergencyUnit: import_zod6.z.boolean().optional(),
  bedCapacity: import_zod6.z.number().int().min(0).optional(),
  isActive: import_zod6.z.boolean().optional()
});
var HospitalValidation = {
  CreateHospitalZodSchema,
  UpdateHospitalZodSchema
};

// src/app/module/hospital/hospital.route.ts
var router6 = (0, import_express6.Router)();
router6.post(
  "/",
  auth(Role.ADMIN),
  validateRequest(HospitalValidation.CreateHospitalZodSchema),
  HospitalController.createHospital
);
router6.get("/", auth(Role.ADMIN, Role.DRIVER, Role.USER), HospitalController.getAllHospitals);
router6.get("/:hospitalId", auth(Role.ADMIN, Role.DRIVER, Role.USER), HospitalController.getSingleHospital);
router6.patch(
  "/:hospitalId",
  auth(Role.ADMIN),
  validateRequest(HospitalValidation.UpdateHospitalZodSchema),
  HospitalController.updateHospital
);
router6.delete("/:hospitalId", auth(Role.ADMIN), HospitalController.softDeleteHospital);
var HospitalRoutes = router6;

// src/app/module/notification/notification.route.ts
var import_express7 = require("express");

// src/app/module/notification/notification.controller.ts
var import_http_status18 = __toESM(require("http-status"), 1);

// src/app/module/notification/notification.service.ts
var import_http_status17 = __toESM(require("http-status"), 1);
var getMyNotifications = async (userId, query) => {
  const { page, limit, skip } = buildPagination(query);
  const where = { userId, ...query.isRead !== void 0 ? { isRead: query.isRead === "true" } : {} };
  const [notifications, total, unreadCount] = await Promise.all([
    prisma.notification.findMany({ where, take: limit, skip, orderBy: { createdAt: "desc" } }),
    prisma.notification.count({ where }),
    prisma.notification.count({ where: { userId, isRead: false } })
  ]);
  return { data: notifications, meta: buildMeta(page, limit, total), unreadCount };
};
var markAsRead = async (userId, notificationId) => {
  const notification = await prisma.notification.findUnique({ where: { id: notificationId } });
  if (!notification || notification.userId !== userId) {
    throw new AppError(import_http_status17.default.NOT_FOUND, "Notification not found");
  }
  return prisma.notification.update({ where: { id: notificationId }, data: { isRead: true } });
};
var markAllAsRead = async (userId) => {
  await prisma.notification.updateMany({ where: { userId, isRead: false }, data: { isRead: true } });
  return null;
};
var NotificationService = {
  getMyNotifications,
  markAsRead,
  markAllAsRead
};

// src/app/module/notification/notification.controller.ts
var getMyNotifications2 = catchAsync(async (req, res) => {
  const user = req.user;
  const result = await NotificationService.getMyNotifications(user.userId, req.query);
  sendResponse(res, {
    statusCode: import_http_status18.default.OK,
    success: true,
    message: "Notifications fetched successfully",
    data: { notifications: result.data, unreadCount: result.unreadCount },
    meta: result.meta
  });
});
var markAsRead2 = catchAsync(async (req, res) => {
  const user = req.user;
  const notificationId = Array.isArray(req.params.notificationId) ? req.params.notificationId[0] : req.params.notificationId;
  if (!notificationId) {
    return sendResponse(res, {
      statusCode: import_http_status18.default.BAD_REQUEST,
      success: false,
      message: "Invalid notification id",
      data: null
    });
  }
  const result = await NotificationService.markAsRead(user.userId, notificationId);
  sendResponse(res, {
    statusCode: import_http_status18.default.OK,
    success: true,
    message: "Notification marked as read",
    data: result
  });
});
var markAllAsRead2 = catchAsync(async (req, res) => {
  const user = req.user;
  await NotificationService.markAllAsRead(user.userId);
  sendResponse(res, {
    statusCode: import_http_status18.default.OK,
    success: true,
    message: "All notifications marked as read",
    data: null
  });
});
var NotificationController = {
  getMyNotifications: getMyNotifications2,
  markAsRead: markAsRead2,
  markAllAsRead: markAllAsRead2
};

// src/app/module/notification/notification.route.ts
var router7 = (0, import_express7.Router)();
router7.get("/", auth(), NotificationController.getMyNotifications);
router7.patch("/read-all", auth(), NotificationController.markAllAsRead);
router7.patch("/:notificationId/read", auth(), NotificationController.markAsRead);
var NotificationRoutes = router7;

// src/app/module/payment/payment.route.ts
var import_express8 = require("express");

// src/app/module/payment/payment.controller.ts
var import_http_status22 = __toESM(require("http-status"), 1);

// src/app/module/payment/payment.service.ts
var import_http_status21 = __toESM(require("http-status"), 1);
var import_ejs2 = __toESM(require("ejs"), 1);
var import_path3 = __toESM(require("path"), 1);

// src/app/lib/bkash.ts
var import_http_status19 = __toESM(require("http-status"), 1);
var ID_TOKEN_KEY = "bkash:idToken";
var REFRESH_TOKEN_KEY = "bkash:refreshToken";
var getBkashIdToken = async () => {
  try {
    const cachedIdToken = await redisClient.get(ID_TOKEN_KEY);
    const idTokenTTL = await redisClient.ttl(ID_TOKEN_KEY);
    const cachedRefreshToken = await redisClient.get(REFRESH_TOKEN_KEY);
    const refreshTokenTTL = await redisClient.ttl(REFRESH_TOKEN_KEY);
    if (cachedIdToken && idTokenTTL > 600) {
      return cachedIdToken;
    }
    if (cachedRefreshToken && refreshTokenTTL > 600) {
      const refreshResponse = await fetch(
        `${config_default.bkash_base_url}/tokenized/checkout/token/refresh`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            username: config_default.bkash_username,
            password: config_default.bkash_password
          },
          body: JSON.stringify({
            app_key: config_default.bkash_app_key,
            app_secret: config_default.bkash_app_secret,
            refresh_token: cachedRefreshToken
          })
        }
      );
      if (!refreshResponse.ok) {
        throw new AppError(
          import_http_status19.default.BAD_GATEWAY,
          "bKash access token refresh failed"
        );
      }
      const result2 = await refreshResponse.json();
      await redisClient.set(ID_TOKEN_KEY, result2.id_token, { EX: 60 * 60 });
      return result2.id_token;
    }
    const grantResponse = await fetch(
      `${config_default.bkash_base_url}/tokenized/checkout/token/grant`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          username: config_default.bkash_username,
          password: config_default.bkash_password
        },
        body: JSON.stringify({
          app_key: config_default.bkash_app_key,
          app_secret: config_default.bkash_app_secret
        })
      }
    );
    if (!grantResponse.ok) {
      throw new AppError(
        import_http_status19.default.BAD_GATEWAY,
        "bKash access token grant failed"
      );
    }
    const result = await grantResponse.json();
    await redisClient.set(ID_TOKEN_KEY, result.id_token, { EX: 60 * 60 });
    await redisClient.set(REFRESH_TOKEN_KEY, result.refresh_token, {
      EX: 60 * 60 * 24 * 28
    });
    return result.id_token;
  } catch (error) {
    if (error instanceof AppError) throw error;
    throw new AppError(import_http_status19.default.BAD_GATEWAY, error.message);
  }
};
var createBkashPayment = async (params) => {
  const idToken = await getBkashIdToken();
  const response = await fetch(
    `${config_default.bkash_base_url}/tokenized/checkout/create`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: idToken,
        "X-App-Key": config_default.bkash_app_key
      },
      body: JSON.stringify({
        mode: "0011",
        payerReference: params.merchantInvoiceNumber,
        callbackURL: params.callbackURL,
        amount: params.amount,
        currency: "BDT",
        intent: "sale",
        merchantInvoiceNumber: params.merchantInvoiceNumber
      })
    }
  );
  const result = await response.json();
  if (!response.ok || result.statusCode !== "0000") {
    throw new AppError(
      import_http_status19.default.BAD_GATEWAY,
      result.statusMessage || "bKash create payment failed"
    );
  }
  return result;
};
var executeBkashPayment = async (paymentID) => {
  const idToken = await getBkashIdToken();
  const response = await fetch(
    `${config_default.bkash_base_url}/tokenized/checkout/execute`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: idToken,
        "X-App-Key": config_default.bkash_app_key
      },
      body: JSON.stringify({ paymentID })
    }
  );
  const result = await response.json();
  return result;
};

// src/app/lib/sslcommerz.ts
var import_http_status20 = __toESM(require("http-status"), 1);
var SSL_BASE_URL = config_default.sslcommerz_is_live ? "https://securepay.sslcommerz.com" : "https://sandbox.sslcommerz.com";
var initSslCommerzPayment = async (payload) => {
  const body = new URLSearchParams({
    store_id: config_default.sslcommerz_store_id,
    store_passwd: config_default.sslcommerz_store_password,
    total_amount: String(payload.total_amount),
    currency: "BDT",
    tran_id: payload.tran_id,
    success_url: config_default.sslcommerz_success_url,
    fail_url: config_default.sslcommerz_fail_url,
    cancel_url: config_default.sslcommerz_cancel_url,
    ipn_url: config_default.sslcommerz_ipn_url,
    shipping_method: "NO",
    product_name: payload.product_name || "Ambulance Trip Fare",
    product_category: "Emergency Service",
    product_profile: "service",
    cus_name: payload.cus_name,
    cus_email: payload.cus_email,
    cus_add1: payload.cus_add1,
    cus_city: "Dhaka",
    cus_country: "Bangladesh",
    cus_phone: payload.cus_phone
  });
  const response = await fetch(
    `${SSL_BASE_URL}/gwprocess/v4/api.php`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString()
    }
  );
  const result = await response.json();
  if (result.status !== "SUCCESS") {
    throw new AppError(
      import_http_status20.default.BAD_GATEWAY,
      result.failedreason || "SSLCommerz session initiation failed"
    );
  }
  return result;
};
var validateSslCommerzPayment = async (val_id) => {
  const params = new URLSearchParams({
    val_id,
    store_id: config_default.sslcommerz_store_id,
    store_passwd: config_default.sslcommerz_store_password,
    format: "json"
  });
  const response = await fetch(
    `${SSL_BASE_URL}/validator/api/validationserverAPI.php?${params.toString()}`
  );
  return response.json();
};

// src/app/module/payment/payment.service.ts
var getFullTrip = async (emergencyRequestId) => {
  const trip = await prisma.emergencyRequest.findUnique({
    where: { id: emergencyRequestId },
    include: { caller: true, payment: true }
  });
  if (!trip || trip.isDeleted) {
    throw new AppError(import_http_status21.default.NOT_FOUND, "Emergency request not found");
  }
  return trip;
};
var sendReceiptEmail = async (params) => {
  try {
    const templatePath = import_path3.default.join(process.cwd(), "src/app/templates/payment-receipt.ejs");
    const html = await import_ejs2.default.renderFile(templatePath, params);
    await transporter.sendMail({
      from: config_default.email_sender,
      to: params.email,
      subject: "Payment Received - Emergency Ambulance Dispatch",
      html
    });
  } catch (error) {
    console.error("Failed to send payment receipt email:", error);
  }
};
var initiatePayment = async (user, payload) => {
  const trip = await getFullTrip(payload.emergencyRequestId);
  if (trip.callerId !== user.userId) {
    throw new AppError(import_http_status21.default.FORBIDDEN, "You can only pay for your own trips");
  }
  if (trip.status !== "COMPLETED") {
    throw new AppError(
      import_http_status21.default.BAD_REQUEST,
      `Trip must be completed before payment. Current status: ${trip.status}`
    );
  }
  const payment = trip.payment ?? await prisma.payment.create({
    data: {
      emergencyRequestId: trip.id,
      merchantInvoiceNumber: trip.id,
      amount: trip.fareAmount ?? 500,
      gateway: payload.gateway,
      status: "PENDING"
    }
  });
  if (payment.status === "PAID") {
    throw new AppError(import_http_status21.default.BAD_REQUEST, "This trip has already been paid for");
  }
  await prisma.payment.update({
    where: { id: payment.id },
    data: { gateway: payload.gateway, status: "PENDING", failureReason: null }
  });
  const amount = Number(payment.amount);
  if (payload.gateway === "BKASH") {
    const result2 = await createBkashPayment({
      amount: amount.toFixed(2),
      merchantInvoiceNumber: payment.merchantInvoiceNumber,
      callbackURL: config_default.bkash_callback_url
    });
    await prisma.payment.update({
      where: { id: payment.id },
      data: {
        bkashPaymentId: result2.paymentID,
        gatewayInitResponse: result2
      }
    });
    return { gateway: "BKASH", bkashURL: result2.bkashURL, paymentID: result2.paymentID };
  }
  const result = await initSslCommerzPayment({
    total_amount: amount,
    tran_id: payment.merchantInvoiceNumber,
    cus_name: trip.caller.name,
    cus_email: trip.caller.email,
    cus_phone: trip.caller.phone || "01700000000",
    cus_add1: trip.pickupAddress
  });
  await prisma.payment.update({
    where: { id: payment.id },
    data: {
      sslTranId: payment.merchantInvoiceNumber,
      gatewayInitResponse: result
    }
  });
  return { gateway: "SSLCOMMERZ", GatewayPageURL: result.GatewayPageURL };
};
var executeBkashPaymentFlow = async (payload) => {
  const payment = await prisma.payment.findUnique({
    where: { bkashPaymentId: payload.paymentID },
    include: { emergencyRequest: { include: { caller: true } } }
  });
  if (!payment) {
    throw new AppError(import_http_status21.default.NOT_FOUND, "Payment not found for this paymentID");
  }
  const result = await executeBkashPayment(payload.paymentID);
  if (result.statusCode !== "0000" || result.transactionStatus !== "Completed") {
    await prisma.payment.update({
      where: { id: payment.id },
      data: {
        status: "FAILED",
        failureReason: result.statusMessage || "bKash execution failed",
        gatewayVerifyResponse: result
      }
    });
    throw new AppError(import_http_status21.default.BAD_GATEWAY, result.statusMessage || "bKash payment failed");
  }
  const updated = await prisma.payment.update({
    where: { id: payment.id },
    data: {
      status: "PAID",
      bkashTrxId: result.trxID,
      paidAt: /* @__PURE__ */ new Date(),
      payerName: payment.emergencyRequest.caller.name,
      payerEmail: payment.emergencyRequest.caller.email,
      payerPhone: payment.emergencyRequest.caller.phone,
      gatewayVerifyResponse: result
    }
  });
  await createNotification({
    userId: payment.emergencyRequest.callerId,
    type: "PAYMENT_RECEIVED",
    title: "Payment successful",
    message: `Payment of ${updated.amount} BDT via bKash was successful.`
  });
  await sendReceiptEmail({
    email: payment.emergencyRequest.caller.email,
    name: payment.emergencyRequest.caller.name,
    amount: String(updated.amount),
    gateway: "bKash",
    requestId: payment.emergencyRequestId,
    trxId: result.trxID
  });
  await writeAuditLog({
    actorId: payment.emergencyRequest.callerId,
    action: "PAYMENT",
    entityType: "Payment",
    entityId: payment.id,
    message: `bKash payment completed (trxID: ${result.trxID})`
  });
  return updated;
};
var handleBkashFailOrCancel = async (paymentID, status, reason) => {
  const payment = await prisma.payment.findUnique({
    where: { bkashPaymentId: paymentID }
  });
  if (!payment) return null;
  await prisma.payment.updateMany({
    where: { id: payment.id, status: { not: "PAID" } },
    data: { status, failureReason: reason }
  });
  return prisma.payment.findUnique({ where: { id: payment.id } });
};
var handleSslCommerzIpn = async (body) => {
  const { tran_id, val_id } = body;
  if (!tran_id || !val_id) {
    throw new AppError(import_http_status21.default.BAD_REQUEST, "Missing tran_id or val_id from SSLCommerz");
  }
  const payment = await prisma.payment.findUnique({
    where: { merchantInvoiceNumber: tran_id },
    include: { emergencyRequest: { include: { caller: true } } }
  });
  if (!payment) {
    throw new AppError(import_http_status21.default.NOT_FOUND, "Payment not found for this transaction");
  }
  const validation = await validateSslCommerzPayment(val_id);
  if (validation.status !== "VALID" && validation.status !== "VALIDATED") {
    await prisma.payment.update({
      where: { id: payment.id },
      data: {
        status: "FAILED",
        failureReason: "SSLCommerz validation failed",
        gatewayVerifyResponse: validation
      }
    });
    throw new AppError(import_http_status21.default.BAD_GATEWAY, "SSLCommerz transaction could not be validated");
  }
  const updated = await prisma.payment.update({
    where: { id: payment.id },
    data: {
      status: "PAID",
      sslValId: val_id,
      sslCardType: validation.card_type,
      sslBankTranId: validation.bank_tran_id,
      paidAt: /* @__PURE__ */ new Date(),
      payerName: payment.emergencyRequest.caller.name,
      payerEmail: payment.emergencyRequest.caller.email,
      payerPhone: payment.emergencyRequest.caller.phone,
      gatewayVerifyResponse: validation
    }
  });
  await createNotification({
    userId: payment.emergencyRequest.callerId,
    type: "PAYMENT_RECEIVED",
    title: "Payment successful",
    message: `Payment of ${updated.amount} BDT via SSLCommerz was successful.`
  });
  await sendReceiptEmail({
    email: payment.emergencyRequest.caller.email,
    name: payment.emergencyRequest.caller.name,
    amount: String(updated.amount),
    gateway: "SSLCommerz",
    requestId: payment.emergencyRequestId,
    trxId: validation.bank_tran_id || val_id
  });
  await writeAuditLog({
    actorId: payment.emergencyRequest.callerId,
    action: "PAYMENT",
    entityType: "Payment",
    entityId: payment.id,
    message: "SSLCommerz payment validated and completed"
  });
  return updated;
};
var handleSslCommerzFailOrCancel = async (tran_id, status) => {
  const payment = await prisma.payment.findUnique({ where: { merchantInvoiceNumber: tran_id } });
  if (!payment) return null;
  return prisma.payment.update({
    where: { id: payment.id },
    data: { status, failureReason: `SSLCommerz redirected with status=${status}` }
  });
};
var getMyPayments = async (user, query) => {
  const { page, limit, skip, sortBy, sortOrder } = buildPagination(query);
  const where = {
    emergencyRequest: { callerId: user.userId }
  };
  const [payments, total] = await Promise.all([
    prisma.payment.findMany({
      where,
      take: limit,
      skip,
      orderBy: { [sortBy]: sortOrder },
      include: { emergencyRequest: { select: { id: true, pickupAddress: true, status: true } } }
    }),
    prisma.payment.count({ where })
  ]);
  return { data: payments, meta: buildMeta(page, limit, total) };
};
var getAllPayments = async (query) => {
  const { page, limit, skip, sortBy, sortOrder } = buildPagination(query);
  const where = {};
  if (query.status) where.status = query.status;
  if (query.gateway) where.gateway = query.gateway;
  const [payments, total] = await Promise.all([
    prisma.payment.findMany({
      where,
      take: limit,
      skip,
      orderBy: { [sortBy]: sortOrder },
      include: {
        emergencyRequest: {
          select: { id: true, pickupAddress: true, status: true, caller: { select: { name: true, email: true } } }
        }
      }
    }),
    prisma.payment.count({ where })
  ]);
  return { data: payments, meta: buildMeta(page, limit, total) };
};
var getSinglePayment = async (paymentId, user) => {
  const payment = await prisma.payment.findUnique({
    where: { id: paymentId },
    include: { emergencyRequest: { include: { caller: true } } }
  });
  if (!payment) throw new AppError(import_http_status21.default.NOT_FOUND, "Payment not found");
  if (user.role === "USER" && payment.emergencyRequest.callerId !== user.userId) {
    throw new AppError(import_http_status21.default.FORBIDDEN, "You are not allowed to view this payment");
  }
  return payment;
};
var PaymentService = {
  initiatePayment,
  executeBkashPaymentFlow,
  handleBkashFailOrCancel,
  handleSslCommerzIpn,
  handleSslCommerzFailOrCancel,
  getMyPayments,
  getAllPayments,
  getSinglePayment
};

// src/app/module/payment/payment.controller.ts
var initiatePayment2 = catchAsync(async (req, res) => {
  const result = await PaymentService.initiatePayment(req.user, req.body);
  sendResponse(res, {
    statusCode: import_http_status22.default.OK,
    success: true,
    message: "Payment session initiated",
    data: result
  });
});
var bkashExecute = catchAsync(async (req, res) => {
  const result = await PaymentService.executeBkashPaymentFlow(req.body);
  sendResponse(res, {
    statusCode: import_http_status22.default.OK,
    success: true,
    message: "bKash payment completed successfully",
    data: result
  });
});
var bkashCallback = catchAsync(async (req, res) => {
  const callbackData = {
    ...req.query,
    ...req.body
  };
  const { paymentID, status, statusMessage } = callbackData;
  if (status !== "success" || !paymentID) {
    const normalizedStatus = status?.toLowerCase();
    const paymentStatus = normalizedStatus === "cancel" || normalizedStatus === "cancelled" ? "CANCELLED" : "FAILED";
    const failureReason = statusMessage || status || "bKash payment was cancelled";
    if (paymentID) {
      await PaymentService.handleBkashFailOrCancel(
        paymentID,
        paymentStatus,
        failureReason
      );
    }
    const reason = encodeURIComponent(failureReason);
    return res.redirect(
      `${config_default.frontend_url}/payment/failed?reason=${reason}`
    );
  }
  try {
    await PaymentService.executeBkashPaymentFlow({ paymentID });
    return res.redirect(`${config_default.frontend_url}/payment/success`);
  } catch (error) {
    const reason = error instanceof Error ? error.message : "bKash payment execution failed";
    console.error(`bKash callback execution failed for ${paymentID}:`, error);
    return res.redirect(`${config_default.frontend_url}/payment/failed?reason=${encodeURIComponent(reason)}`);
  }
});
var sslCommerzSuccess = catchAsync(async (req, res) => {
  await PaymentService.handleSslCommerzIpn(req.body);
  res.redirect(`${config_default.frontend_url}/payment/success`);
});
var sslCommerzIpn = catchAsync(async (req, res) => {
  await PaymentService.handleSslCommerzIpn(req.body);
  res.status(import_http_status22.default.OK).json({ success: true });
});
var sslCommerzFail = catchAsync(async (req, res) => {
  await PaymentService.handleSslCommerzFailOrCancel(req.body.tran_id, "FAILED");
  res.redirect(`${config_default.frontend_url}/payment/failed`);
});
var sslCommerzCancel = catchAsync(async (req, res) => {
  await PaymentService.handleSslCommerzFailOrCancel(req.body.tran_id, "CANCELLED");
  res.redirect(`${config_default.frontend_url}/payment/cancelled`);
});
var getMyPayments2 = catchAsync(async (req, res) => {
  const result = await PaymentService.getMyPayments(req.user, req.query);
  sendResponse(res, {
    statusCode: import_http_status22.default.OK,
    success: true,
    message: "My payments fetched successfully",
    data: result.data,
    meta: result.meta
  });
});
var getAllPayments2 = catchAsync(async (req, res) => {
  const result = await PaymentService.getAllPayments(req.query);
  sendResponse(res, {
    statusCode: import_http_status22.default.OK,
    success: true,
    message: "All payments fetched successfully",
    data: result.data,
    meta: result.meta
  });
});
var getSinglePayment2 = catchAsync(async (req, res) => {
  const paymentId = Array.isArray(req.params.paymentId) ? req.params.paymentId[0] : req.params.paymentId;
  if (!paymentId) {
    return sendResponse(res, {
      statusCode: import_http_status22.default.BAD_REQUEST,
      success: false,
      message: "Payment id is required",
      data: void 0
    });
  }
  const result = await PaymentService.getSinglePayment(paymentId, req.user);
  sendResponse(res, {
    statusCode: import_http_status22.default.OK,
    success: true,
    message: "Payment fetched successfully",
    data: result
  });
});
var PaymentController = {
  initiatePayment: initiatePayment2,
  bkashExecute,
  bkashCallback,
  sslCommerzSuccess,
  sslCommerzIpn,
  sslCommerzFail,
  sslCommerzCancel,
  getMyPayments: getMyPayments2,
  getAllPayments: getAllPayments2,
  getSinglePayment: getSinglePayment2
};

// src/app/module/payment/payment.validation.ts
var import_zod7 = require("zod");
var InitiatePaymentZodSchema = import_zod7.z.object({
  emergencyRequestId: import_zod7.z.string().uuid(),
  gateway: import_zod7.z.enum(["BKASH", "SSLCOMMERZ"])
});
var BkashExecuteZodSchema = import_zod7.z.object({
  paymentID: import_zod7.z.string().min(1)
});
var PaymentValidation = {
  InitiatePaymentZodSchema,
  BkashExecuteZodSchema
};

// src/app/module/payment/payment.route.ts
var router8 = (0, import_express8.Router)();
router8.post(
  "/initiate",
  auth(Role.USER),
  validateRequest(PaymentValidation.InitiatePaymentZodSchema),
  PaymentController.initiatePayment
);
router8.post(
  "/bkash/execute",
  auth(Role.USER),
  validateRequest(PaymentValidation.BkashExecuteZodSchema),
  PaymentController.bkashExecute
);
router8.get("/bkash/callback", PaymentController.bkashCallback);
router8.post("/bkash/callback", PaymentController.bkashCallback);
router8.post("/sslcommerz/success", PaymentController.sslCommerzSuccess);
router8.post("/sslcommerz/fail", PaymentController.sslCommerzFail);
router8.post("/sslcommerz/cancel", PaymentController.sslCommerzCancel);
router8.post("/sslcommerz/ipn", PaymentController.sslCommerzIpn);
router8.get("/my-payments", auth(Role.USER), PaymentController.getMyPayments);
router8.get("/all-payments", auth(Role.ADMIN), PaymentController.getAllPayments);
router8.get("/:paymentId", auth(Role.USER, Role.ADMIN), PaymentController.getSinglePayment);
var PaymentRoutes = router8;

// src/app/module/user/user.route.ts
var import_express9 = require("express");

// src/app/module/user/user.controller.ts
var import_http_status24 = __toESM(require("http-status"), 1);

// src/app/module/user/user.service.ts
var import_http_status23 = __toESM(require("http-status"), 1);
var updateMyProfile = async (userId, payload) => {
  const user = await prisma.user.update({
    where: { id: userId },
    data: payload,
    omit: { password: true }
  });
  return user;
};
var getMyNotifications3 = async (userId) => {
  return prisma.notification.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take: 50
  });
};
var markNotificationRead = async (userId, notificationId) => {
  const notification = await prisma.notification.findUnique({ where: { id: notificationId } });
  if (!notification || notification.userId !== userId) {
    throw new AppError(import_http_status23.default.NOT_FOUND, "Notification not found");
  }
  return prisma.notification.update({
    where: { id: notificationId },
    data: { isRead: true }
  });
};
var updateMyAvatar = async (userId, file) => {
  if (!file) {
    throw new AppError(import_http_status23.default.BAD_REQUEST, "No image file was uploaded");
  }
  const existingUser = await prisma.user.findUnique({ where: { id: userId } });
  if (!existingUser) {
    throw new AppError(import_http_status23.default.NOT_FOUND, "User not found");
  }
  const uploadResult = await uploadBufferToCloudinary(file.buffer, {
    folder: "ambulance-dispatch/avatars",
    publicId: userId
  });
  const existingProfileImage = existingUser.profileImage;
  if (existingProfileImage) {
    const oldPublicId = extractPublicIdFromUrl(existingProfileImage);
    if (oldPublicId && oldPublicId !== uploadResult.public_id) {
      await deleteFromCloudinary(oldPublicId);
    }
  }
  return prisma.user.update({
    where: { id: userId },
    data: { profileImage: uploadResult.secure_url },
    omit: { password: true }
  });
};
var UserService = {
  updateMyProfile,
  updateMyAvatar,
  getMyNotifications: getMyNotifications3,
  markNotificationRead
};

// src/app/module/user/user.controller.ts
var updateMyProfile2 = catchAsync(async (req, res) => {
  const user = req.user;
  const result = await UserService.updateMyProfile(user.userId, req.body);
  sendResponse(res, {
    statusCode: import_http_status24.default.OK,
    success: true,
    message: "Profile updated successfully",
    data: result
  });
});
var getMyNotifications4 = catchAsync(async (req, res) => {
  const user = req.user;
  const result = await UserService.getMyNotifications(user.userId);
  sendResponse(res, {
    statusCode: import_http_status24.default.OK,
    success: true,
    message: "Notifications fetched successfully",
    data: result
  });
});
var markNotificationRead2 = catchAsync(async (req, res) => {
  const user = req.user;
  const notificationId = Array.isArray(req.params.notificationId) ? req.params.notificationId[0] ?? "" : req.params.notificationId ?? "";
  const result = await UserService.markNotificationRead(user.userId, notificationId);
  sendResponse(res, {
    statusCode: import_http_status24.default.OK,
    success: true,
    message: "Notification marked as read",
    data: result
  });
});
var updateMyAvatar2 = catchAsync(async (req, res) => {
  const user = req.user;
  const result = await UserService.updateMyAvatar(user.userId, req.file);
  sendResponse(res, {
    statusCode: import_http_status24.default.OK,
    success: true,
    message: "Avatar updated successfully",
    data: result
  });
});
var UserController = {
  updateMyProfile: updateMyProfile2,
  updateMyAvatar: updateMyAvatar2,
  getMyNotifications: getMyNotifications4,
  markNotificationRead: markNotificationRead2
};

// src/app/module/user/user.validation.ts
var import_zod8 = require("zod");
var UpdateProfileZodSchema = import_zod8.z.object({
  name: import_zod8.z.string().min(2).optional(),
  phone: import_zod8.z.string().optional()
});
var UserValidation = {
  UpdateProfileZodSchema
};

// src/app/module/user/user.route.ts
var router9 = (0, import_express9.Router)();
router9.patch(
  "/me",
  auth(Role.USER, Role.DRIVER, Role.ADMIN),
  validateRequest(UserValidation.UpdateProfileZodSchema),
  UserController.updateMyProfile
);
router9.get(
  "/me/notifications",
  auth(Role.USER, Role.DRIVER, Role.ADMIN),
  UserController.getMyNotifications
);
router9.patch(
  "/me/notifications/:notificationId/read",
  auth(Role.USER, Role.DRIVER, Role.ADMIN),
  UserController.markNotificationRead
);
router9.patch(
  "/me/avatar",
  auth(Role.USER, Role.DRIVER, Role.ADMIN),
  upload.single("avatar"),
  UserController.updateMyProfile
);
var UserRoutes = router9;

// src/app.ts
var app = (0, import_express10.default)();
app.use((0, import_helmet.default)());
app.use(
  (0, import_cors.default)({
    origin: config_default.frontend_url,
    credentials: true
  })
);
app.use(import_express10.default.urlencoded({ extended: true }));
app.use(import_express10.default.json());
app.use((0, import_cookie_parser.default)());
app.use(globalRateLimiter);
app.use("/api/v1/auth", AuthRoutes);
app.use("/api/v1/users", UserRoutes);
app.use("/api/v1/drivers", DriverRoutes);
app.use("/api/v1/ambulances", AmbulanceRoutes);
app.use("/api/v1/hospitals", HospitalRoutes);
app.use("/api/v1/emergency-requests", EmergencyRequestRoutes);
app.use("/api/v1/payments", PaymentRoutes);
app.use("/api/v1/notifications", NotificationRoutes);
app.use("/api/v1/admin", AdminRoutes);
app.get("/", (_req, res) => {
  res.status(import_http_status25.default.OK).json({
    success: true,
    message: "Emergency Ambulance Dispatch System API is running",
    data: null
  });
});
app.use(notFound);
app.use(globalErrorHandler);
var app_default = app;

// src/app/utils/seed.ts
var import_bcryptjs3 = __toESM(require("bcryptjs"), 1);
var seedSuperAdmin = async () => {
  if (!config_default.super_admin_email || !config_default.super_admin_password) {
    console.warn("\u26A0\uFE0F  SUPER_ADMIN_EMAIL / SUPER_ADMIN_PASSWORD not set, skipping admin seed");
    return;
  }
  const existing = await prisma.user.findUnique({
    where: { email: config_default.super_admin_email }
  });
  if (existing) return;
  const hashedPassword = await import_bcryptjs3.default.hash(
    config_default.super_admin_password,
    Number(config_default.bcrypt_salt_rounds)
  );
  await prisma.user.create({
    data: {
      name: config_default.super_admin_name || "Super Admin",
      email: config_default.super_admin_email,
      password: hashedPassword,
      role: Role.ADMIN,
      status: UserStatus.ACTIVE,
      authProvider: AuthProvider.CREDENTIAL,
      emailVerified: true
    }
  });
  console.log(`\u2705 Seeded admin account: ${config_default.super_admin_email}`);
};
var isDirectRun = process.argv[1]?.includes("seed");
if (isDirectRun) {
  seedSuperAdmin().then(() => process.exit(0)).catch((error) => {
    console.error(error);
    process.exit(1);
  });
}

// src/server.ts
var PORT = Number(config_default.port) || 5e3;
var main = async () => {
  try {
    await prisma.$connect();
    console.log("Connected to PostgreSQL via Prisma");
    await redisClient.connect().then(
      () => console.log("Connected to Redis"),
      (err) => {
        console.warn(
          "Could not connect to Redis (server will still start):",
          err.message
        );
      }
    );
    try {
      await transporter.verify();
      console.log("Nodemailer SMTP connection verified");
    } catch (mailError) {
      console.warn(
        "Nodemailer could not verify SMTP connection (emails will fail until fixed):",
        mailError.message
      );
    }
    await seedSuperAdmin();
    app_default.listen(PORT, () => {
      console.log(`Emergency Ambulance Dispatch API running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    await prisma.$disconnect();
    process.exit(1);
  }
};
main();
//# sourceMappingURL=server.cjs.map