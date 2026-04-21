export const HttpStatusFlags = {
    SUCCESS: 'SUCCESS',
    FAILED: 'FAILED',
    VALIDATION: 'VALIDATION',
    NOT_FOUND: 'NOT_FOUND',
    CONFLICT: 'CONFLICT',
    UNAUTHORIZED: 'UNAUTHORIZED',
    FORBIDDEN: 'FORBIDDEN',
    UPSTREAM: 'UPSTREAM',
} as const;

export type HttpStatusFlag = (typeof HttpStatusFlags)[keyof typeof HttpStatusFlags];

export class HttpException extends Error {
    readonly status: number;
    readonly statusFlag: HttpStatusFlag;

    constructor(status: number, statusFlag: HttpStatusFlag, message: string) {
        super(message);
        this.name = 'HttpException';
        this.status = status;
        this.statusFlag = statusFlag;
    }
}
