export const homeRoutesTemplate = (): string => `import { Router } from 'express';
import { HomeController } from '../controllers/home.controller.js';

const router = Router();

router.get('/', HomeController.renderHome);

export default router;
`;
