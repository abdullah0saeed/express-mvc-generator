export const homeControllerTemplate = (): string => `import { Request, Response, NextFunction } from 'express';
import * as ExampleModel from '../models/example.model.js';

export async function renderHome(req: Request, res: Response, next: NextFunction): Promise<void> {
  const items = await ExampleModel.getAll();
  res.render('index', { items, title: 'Express MVC App' });
}
`;
