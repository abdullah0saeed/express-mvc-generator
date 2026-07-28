export const exampleRoutesTemplate = (): string => `import { Router } from 'express';
import { ExampleController } from '../controllers/example.controller.js';

const router = Router();

router.get('/', ExampleController.getAll);
router.get('/:id', ExampleController.getById);
router.post('/', ExampleController.create);

export default router;
`;
