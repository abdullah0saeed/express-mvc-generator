export const middlewaresTemplate = (auth: boolean = false): string => {
  let imports = `import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { logger } from '../lib/logger.js';
import { ResponseHelper } from '../lib/response.js';`;

  let middlewares = `export const jsonParser = express.json();
export const urlEncodedParser = express.urlencoded({ extended: true });
export const corsMiddleware = cors();`;

  if (auth) {
    imports += `
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';`;
    middlewares += `
export const helmetMiddleware = helmet();
export const rateLimitMiddleware = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 100, // Limit each IP to 100 requests per windowMs
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: 'Too many requests from this IP, please try again after 15 minutes',
});`;
  }

  return `${imports}

// Export standard express middlewares
${middlewares}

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
  logger.error(\`[Error] \${statusCode} - \${message}\`, {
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
`;
};
