# express-mvc

A lightweight, zero-dependency CLI tool to instantly scaffold a production-ready **Express.js MVC TypeScript** boilerplate.

## Features

- **TypeScript Native**: Pre-configured TypeScript build pipeline and runtime environment (`ts-node`, `nodemon`).
- **MVC Architecture**: Scaffolded with standard Model-View-Controller design patterns (`controllers/`, `models/`, `routes/`).
- **Standard Middlewares**: Pre-configured JSON, URL-encoded, CORS parsers, and a centralized global error-handling middleware.
- **Zero Runtime Dependencies**: The CLI engine uses pure Node.js APIs (`fs`, `path`, `child_process`) for generating files, maintaining a tiny package footprint.

---

## Generated Directory Structure

```text
src/
├── controllers/
│   └── example.controller.ts
├── models/
│   └── example.model.ts
├── routes/
│   └── example.routes.ts
├── middlewares/
│   └── index.ts
└── index.ts
```

---

## Local Development & Testing

Follow these steps to build and test this package locally before publishing it to npm.

### 1. Build the Package
First, install the CLI project's devDependencies (TypeScript build tools) and build the source:
```bash
# Inside the express-mvc-generator folder
npm install
npm run build
```
This compiles the TypeScript code from `src/` into the `dist/` directory.

### 2. Test Locally via Node
You can test the compiler CLI directly without linking by running the generated build file:
```bash
node ./dist/bin/index.js my-test-app
```
This scaffolds a project inside `my-test-app` and installs all dependencies automatically.

### 3. Link Globally (Optional)
To test the command globally as it would behave once published and installed:
```bash
# Inside the express-mvc-generator folder
npm link
```
Now, you can execute the CLI tool from any directory on your machine using the binary name:
```bash
express-mvc my-cool-api
```

To unlink the package when done:
```bash
npm unlink -g express-mvc
```

---

## Running the Scaffolded Express App

Once the project is generated, navigate to the target directory and run:

```bash
# 1. Start development server (hot-reloads on file changes)
npm run dev

# 2. Build the project for production
npm run build

# 3. Start production server
npm start
```

### API Endpoints
- **Health Check**: `GET http://localhost:3000/health`
- **Get Items**: `GET http://localhost:3000/api/examples`
- **Get Item by ID**: `GET http://localhost:3000/api/examples/1`
- **Create Item**: `POST http://localhost:3000/api/examples` (JSON body: `{"name": "Item Name", "description": "Item Details"}`)

---

## Publishing to npm

When you're ready to publish, make sure you compile the code, then run:

```bash
npm publish
```
*(The `prepublishOnly` script will automatically execute `npm run build` before publishing to ensure your latest TypeScript code is compiled).*
