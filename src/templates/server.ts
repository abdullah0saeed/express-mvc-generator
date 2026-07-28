export const serverTemplate = (
  projectName: string,
  orm: 'prisma' | 'drizzle' | 'mongoose' | 'none',
  auth: boolean = false
): string => {
  const isMongoose = orm === 'mongoose';
  const helmetImport = auth ? `, helmetMiddleware, rateLimitMiddleware` : '';
  const authRoutesImport = auth ? `\nimport authRoutes from './routes/auth.routes.js';` : '';
  const authRoutesMount = auth ? `\napp.use('/api/auth', authRoutes);` : '';

  return `import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import swaggerUi from 'swagger-ui-express';
import { jsonParser, urlEncodedParser, corsMiddleware, errorHandler${helmetImport} } from './middlewares/index.js';
import exampleRoutes from './routes/example.routes.js';
import homeRoutes from './routes/home.routes.js';${authRoutesImport}
import { ResponseHelper } from './lib/response.js';
import { swaggerDocument } from './swagger.js';
import { swaggerOptions, swaggerCustomJs } from './swagger-ui.js';${isMongoose ? `\nimport mongoose from 'mongoose';` : ''}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Setup View Engine
app.set('view engine', 'ejs');
// Resolve views to src/views directory in both development and production
app.set('views', path.join(__dirname, __filename.endsWith('.ts') ? 'views' : '../src/views'));

// 1. Inject standard middlewares before mounting routes${auth ? `\napp.use(helmetMiddleware);\napp.use(rateLimitMiddleware);` : ''}
app.use(jsonParser);
app.use(urlEncodedParser);
app.use(corsMiddleware);

// 2. Mount Web, API, and Documentation Routes
app.use('/', homeRoutes);

app.get('/api-docs/custom.js', (req, res) => {
  res.setHeader('Content-Type', 'application/javascript');
  res.send(swaggerCustomJs);
});
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument, swaggerOptions));

app.use('/api/examples', exampleRoutes);${authRoutesMount}

// Health check endpoint
app.get('/health', (req, res) => {
  ResponseHelper.success(res, { status: 'OK' });
});

// Catch-all route for unmatched paths (404)
app.use((req, res) => {
  ResponseHelper.error(res, 'Resource not found', 404);
});

// 3. Mount global error handling middleware (Must be last)
app.use(errorHandler);
${isMongoose ? `
// Connect to MongoDB
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/express_mvc';
mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('🚀 Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(\`🚀 Server is running on http://localhost:\${PORT}\`);
    });
  })
  .catch(err => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
  });
` : `
app.listen(PORT, () => {
  console.log(\`🚀 Server is running on http://localhost:\${PORT}\`);
});
`}
`;
};
