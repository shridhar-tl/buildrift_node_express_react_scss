import type { NextFunction, Request, Response } from 'express';
import jwt, { type JwtPayload } from 'jsonwebtoken';

import { HttpException, HttpStatusFlags } from '../exception.ts';
import { jwtAudience, jwtIssuer, jwtSecret } from '../common/env.ts';

export interface AuthedRequest extends Request {
    userId: string;
    role: string;
    tokenPayload: Record<string, unknown>;
}

export function authMiddleware(req: Request, _res: Response, next: NextFunction): void {
    if (!jwtSecret) {
        throw new HttpException(500, HttpStatusFlags.FAILED, 'JWT_SECRET is not configured.');
    }

    const authorization = req.header('authorization');
    if (!authorization) {
        throw new HttpException(401, HttpStatusFlags.UNAUTHORIZED, 'Auth token not found.');
    }

    const [prefix, token] = authorization.split(' ');
    if (prefix !== 'Bearer' || !token) {
        throw new HttpException(400, HttpStatusFlags.VALIDATION, 'Bearer token required.');
    }

    let payload: JwtPayload;
    try {
        const verified = jwt.verify(token, jwtSecret, { issuer: jwtIssuer, audience: jwtAudience });
        if (typeof verified === 'string') {
            throw new HttpException(401, HttpStatusFlags.UNAUTHORIZED, 'Invalid token payload.');
        }
        payload = verified;
    } catch (_err) {
        throw new HttpException(401, HttpStatusFlags.UNAUTHORIZED, 'Invalid or expired token.');
    }

    const userId = typeof payload.sub === 'string' ? payload.sub : String(payload.sub ?? '');
    if (!userId) {
        throw new HttpException(401, HttpStatusFlags.UNAUTHORIZED, 'Token is missing subject.');
    }

    const authed = req as AuthedRequest;
    authed.userId = userId;
    authed.role = typeof payload.role === 'string' ? payload.role : 'user';
    authed.tokenPayload = payload as Record<string, unknown>;

    next();
}

export default authMiddleware;
