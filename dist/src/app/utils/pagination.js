"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildMeta = exports.buildPagination = void 0;
const buildPagination = (query) => {
    const page = query.page ? Number(query.page) : 1;
    const limit = query.limit ? Number(query.limit) : 10;
    const skip = (page - 1) * limit;
    const sortBy = query.sortBy || "createdAt";
    const sortOrder = query.sortOrder === "asc" ? "asc" : "desc";
    return { page, limit, skip, sortBy, sortOrder };
};
exports.buildPagination = buildPagination;
const buildMeta = (page, limit, total) => ({
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit) || 1,
});
exports.buildMeta = buildMeta;
//# sourceMappingURL=pagination.js.map