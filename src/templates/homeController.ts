export const homeControllerTemplate = (): string => `import { Request, Response, NextFunction } from 'express';
import { ExampleModel } from '../models/example.model.js';

export class HomeController {
  static async renderHome(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const items = await ExampleModel.getAll();
      res.render('index', { items, title: 'Express MVC App' });
    } catch (error) {
      next(error);
    }
  }
}
`;
