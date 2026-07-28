export const authMiddlewareTemplate = (): string => `import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { ResponseHelper } from '../lib/response.js';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-for-dev-only';

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
  };
}

export function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    ResponseHelper.error(res, 'Authorization header missing or invalid', 401);
    return;
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { id: string; email: string };
    req.user = decoded;
    next();
  } catch (error) {
    ResponseHelper.error(res, 'Unauthorized: Invalid token', 401);
  }
}
`;
