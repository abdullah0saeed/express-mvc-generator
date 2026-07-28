import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { logger } from '../lib/logger.js';
import { ResponseHelper } from '../lib/response.js';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';

// Export standard express middlewares
export const jsonParser = express.json();
export const urlEncodedParser = express.urlencoded({ extended: true });
export const corsMiddleware = cors();
export const helmetMiddleware = helmet();
export const rateLimitMiddleware = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 100, // Limit each IP to 100 requests per windowMs
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: 'Too many requests from this IP, please try again after 15 minutes',
});

// Export a global error handling middleware
export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  _next: NextFunction
): void => {
  const statusCode = err.status || err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  // Log error using winston daily rotate logger
  logger.error(`[Error] ${statusCode} - ${message}`, {
    url: req.originalUrl,
    method: req.method,
    stack: err.stack,
  });

  ResponseHelper.error(
    res,
    message,
    statusCode,
    process.env.NODE_ENV === 'development' ? err.stack : undefined
  );
};
