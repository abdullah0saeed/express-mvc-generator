export const exampleRoutesTemplate = (): string => `import { Router } from 'express';
import { getAll, getById, create } from '../controllers/example.controller.js';
import { z } from 'zod';
import { validateRequest } from '../middlewares/validation.js';

const router = Router();

const createExampleSchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Name is required'),
    description: z.string().min(1, 'Description is required'),
  }),
});

router.get('/', getAll);
router.get('/:id', getById);
router.post('/', validateRequest(createExampleSchema), create);

export default router;
`;
