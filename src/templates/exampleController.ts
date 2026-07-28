export const exampleControllerTemplate = (): string => `import { Request, Response, NextFunction } from 'express';
import * as ExampleModel from '../models/example.model.js';
import { CustomError } from '../middlewares/errors.js';
import { ResponseHelper } from '../lib/response.js';

export async function getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
  const items = await ExampleModel.getAll();
  ResponseHelper.success(res, items);
}

export async function getById(req: Request, res: Response, next: NextFunction): Promise<void> {
  const { id } = req.params;
  const item = await ExampleModel.getById(id);
  
  if (!item) {
    throw CustomError(404, \`Item with ID \${id} not found\`);
  }

  ResponseHelper.success(res, item);
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  const { name, description } = req.body;
  
  if (!name || !description) {
    throw CustomError(400, 'Missing required fields: name, description');
  }

  const newItem = await ExampleModel.create(name, description);
  ResponseHelper.success(res, newItem, 201, 'Item created successfully');
}
`;
