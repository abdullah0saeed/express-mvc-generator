export const exampleTestTemplate = (): string => `import request from 'supertest';
import express from 'express';
import { jsonParser, urlEncodedParser, errorHandler } from '../middlewares/index.js';
import exampleRoutes from '../routes/example.routes.js';
import homeRoutes from '../routes/home.routes.js';

// Setup temporary test server
const app = express();
app.use(jsonParser);
app.use(urlEncodedParser);

// Set view engine for home render tests
app.set('view engine', 'ejs');
app.set('views', 'src/views'); // point to views folder

app.use('/', homeRoutes);
app.use('/api/examples', exampleRoutes);
app.use(errorHandler);

describe('Express MVC App Endpoints', () => {
  it('GET / should render the home dashboard HTML page', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toEqual(200);
    expect(res.headers['content-type']).toContain('text/html');
  });

  it('GET /api/examples should return list of items', async () => {
    const res = await request(app).get('/api/examples');
    expect(res.statusCode).toEqual(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  it('POST /api/examples should fail with status 400 if validation fields are missing', async () => {
    const res = await request(app)
      .post('/api/examples')
      .send({ name: 'Test' }); // missing description
    expect(res.statusCode).toEqual(400);
    expect(res.body.success).toBe(false);
  });
});
`;
