export const serverTemplate = (
  projectName: string,
  orm: 'prisma' | 'drizzle' | 'mongoose' | 'none',
  auth: boolean = false
): string => {
  const isMongoose = orm === 'mongoose';
  const helmetImport = auth ? `, helmetMiddleware, rateLimitMiddleware` : '';
  const authRoutesImport = auth ? `\nimport authRoutes from './routes/auth.routes.js';` : '';
  const authRoutesMount = auth ? `\napp.use('/api/auth', authRoutes);` : '';

  const swaggerCustomCss = `
    .swagger-ui {
      background-color: #0f172a !important;
      color: #f1f5f9 !important;
      padding-bottom: 80px;
    }
    .swagger-ui .info .title {
      color: #38bdf8 !important;
      font-family: sans-serif;
    }
    .swagger-ui .info p, .swagger-ui .info li, .swagger-ui .info td, .swagger-ui .info a {
      color: #94a3b8 !important;
    }
    .swagger-ui .topbar {
      background-color: #1e293b !important;
      border-bottom: 2px solid #0ea5e9 !important;
    }
    .swagger-ui .scheme-container {
      background-color: #1e293b !important;
      box-shadow: none !important;
      border: 1px solid #334155 !important;
    }
    .swagger-ui select {
      background-color: #334155 !important;
      color: #f1f5f9 !important;
      border: 1px solid #475569 !important;
    }
    .swagger-ui .opblock {
      border-radius: 8px !important;
    }
    .swagger-ui .opblock.opblock-get {
      background: rgba(14, 165, 233, 0.08) !important;
      border-color: #0ea5e9 !important;
    }
    .swagger-ui .opblock.opblock-get .opblock-summary-method {
      background: #0ea5e9 !important;
    }
    .swagger-ui .opblock.opblock-post {
      background: rgba(16, 185, 129, 0.08) !important;
      border-color: #10b981 !important;
    }
    .swagger-ui .opblock.opblock-post .opblock-summary-method {
      background: #10b981 !important;
    }
    .swagger-ui .opblock.opblock-delete {
      background: rgba(239, 68, 68, 0.08) !important;
      border-color: #ef4444 !important;
    }
    .swagger-ui .opblock.opblock-delete .opblock-summary-method {
      background: #ef4444 !important;
    }
    .swagger-ui .opblock.opblock-put {
      background: rgba(245, 158, 11, 0.08) !important;
      border-color: #f59e0b !important;
    }
    .swagger-ui .opblock.opblock-put .opblock-summary-method {
      background: #f59e0b !important;
    }
    .swagger-ui .opblock .opblock-summary-method {
      border-radius: 6px !important;
      font-weight: bold !important;
      color: #ffffff !important;
    }
    .swagger-ui .btn.authorize {
      background-color: #0ea5e9 !important;
      color: white !important;
      border-color: #0ea5e9 !important;
      border-radius: 6px !important;
    }
    .swagger-ui .btn.authorize svg {
      fill: white !important;
    }
    .swagger-ui .dialog-ux .modal-ux {
      background-color: #1e293b !important;
      border: 1px solid #334155 !important;
    }
    .swagger-ui .dialog-ux .modal-ux-header h3 {
      color: #38bdf8 !important;
    }
    .swagger-ui .dialog-ux .modal-ux-content {
      color: #f1f5f9 !important;
    }
    .swagger-ui .dialog-ux .modal-ux-content h4 {
      color: #38bdf8 !important;
    }
    .swagger-ui .parameter__name {
      color: #38bdf8 !important;
    }
    .swagger-ui .parameter__type {
      color: #94a3b8 !important;
    }
    .swagger-ui table thead tr td, .swagger-ui table thead tr th {
      color: #f1f5f9 !important;
      border-bottom: 1px solid #334155 !important;
    }
    .swagger-ui .response-col_status {
      color: #38bdf8 !important;
    }
    .swagger-ui .tabli button.active {
      color: #38bdf8 !important;
    }
    .swagger-ui .model-box {
      background: #1e293b !important;
    }
    .swagger-ui .model-title {
      color: #38bdf8 !important;
    }
    .swagger-ui section.models {
      border: 1px solid #334155 !important;
      border-radius: 8px !important;
    }
    .swagger-ui section.models .model-container {
      background: #1e293b !important;
    }
  `;

  return `import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import swaggerUi from 'swagger-ui-express';
import { jsonParser, urlEncodedParser, corsMiddleware, errorHandler${helmetImport} } from './middlewares/index.js';
import exampleRoutes from './routes/example.routes.js';
import homeRoutes from './routes/home.routes.js';${authRoutesImport}
import { ResponseHelper } from './lib/response.js';
import { swaggerDocument } from './swagger.js';${isMongoose ? `\nimport mongoose from 'mongoose';` : ''}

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

const swaggerOptions = {
  customSiteTitle: "${projectName} API Documentation",
  customCss: \`${swaggerCustomCss.replace(/`/g, '\\`').replace(/\$/g, '\\$')}\`
};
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
