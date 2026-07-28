export const exampleRoutesTemplate = (): string => `import { Router } from 'express';
import { getAll, getById, create } from '../controllers/example.controller.js';

const router = Router();

router.get('/', getAll);
router.get('/:id', getById);
router.post('/', create);

export default router;
`;
