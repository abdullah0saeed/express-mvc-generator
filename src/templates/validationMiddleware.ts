export const validationMiddlewareTemplate = (): string => `import { Request, Response, NextFunction } from 'express';
import { AnyZodObject, ZodError } from 'zod';
import { ResponseHelper } from '../lib/response.js';

export const validateRequest = (schema: AnyZodObject) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        ResponseHelper.error(
          res,
          'Validation Error',
          400,
          error.errors.map((e) => ({
            field: e.path.slice(1).join('.'),
            message: e.message,
          }))
        );
        return;
      }
      next(error);
    }
  };
};
`;
