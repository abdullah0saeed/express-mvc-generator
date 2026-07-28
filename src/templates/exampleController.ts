export const exampleControllerTemplate = (): string => `import { Request, Response, NextFunction } from 'express';
import { ExampleModel } from '../models/example.model.js';
import { HttpError } from '../middlewares/errors.js';
import { ResponseHelper } from '../lib/response.js';

export class ExampleController {
  static async getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const items = await ExampleModel.getAll();
      ResponseHelper.success(res, items);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const item = await ExampleModel.getById(id);
      
      if (!item) {
        return next(new HttpError(404, \`Item with ID \${id} not found\`));
      }

      ResponseHelper.success(res, item);
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { name, description } = req.body;
      
      if (!name || !description) {
        return next(new HttpError(400, 'Missing required fields: name, description'));
      }

      const newItem = await ExampleModel.create(name, description);
      ResponseHelper.success(res, newItem, 201, 'Item created successfully');
    } catch (error) {
      next(error);
    }
  }
}
`;
