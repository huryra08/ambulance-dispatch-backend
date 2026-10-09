import type { IQuery } from "../interfaces";
export declare const buildPagination: (query: IQuery) => {
    page: number;
    limit: number;
    skip: number;
    sortBy: string;
    sortOrder: string;
};
export declare const buildMeta: (page: number, limit: number, total: number) => {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
};
//# sourceMappingURL=pagination.d.ts.map