import * as fs from 'fs';
import * as path from 'path';
import { execSync } from 'child_process';
import {
  packageJsonTemplate,
  tsconfigTemplate,
  middlewaresTemplate,
  serverTemplate,
  exampleModelTemplate,
  exampleControllerTemplate,
  exampleRoutesTemplate,
  prismaSchemaTemplate,
  drizzleConfigTemplate,
  drizzleSchemaTemplate,
  drizzleClientTemplate,
  envTemplate,
  homeRoutesTemplate,
  homeControllerTemplate,
  viewsIndexTemplate,
  loggerTemplate,
  customErrorTemplate,
  jestConfigTemplate,
  eslintTemplate,
  exampleTestTemplate,
  responseTemplate,
  swaggerDocumentTemplate,
  gitignoreTemplate,
  swaggerUiTemplate,
  authMiddlewareTemplate,
  authRoutesTemplate,
  authControllerTemplate,
  userModelTemplate,
  validationMiddlewareTemplate
} from './templates';

const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  cyan: '\x1b[36m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  magenta: '\x1b[35m',
};

export async function runGenerator(
  targetDirInput: string,
  projectNameOverride?: string,
  orm: 'prisma' | 'drizzle' | 'mongoose' | 'none' = 'none',
  db: 'sqlite' | 'postgres' | 'mysql' = 'sqlite',
  auth: boolean = false
) {
  try {
    const targetDir = path.resolve(process.cwd(), targetDirInput);
    const rawProjectName = projectNameOverride || path.basename(targetDir) || 'express-mvc-app';
    let projectName = rawProjectName
      .toLowerCase()
      .trim()
      .replace(/\s+/g, '-')          // Replace spaces with hyphens
      .replace(/[^a-z0-9-_]/g, '');  // Remove characters that aren't letters, numbers, hyphens, or underscores
    if (!projectName) {
      projectName = 'express-mvc-app';
    }

    console.log(`\n${colors.cyan}${colors.bright}🚀 Generating Express MVC TypeScript Project...${colors.reset}\n`);
    console.log(`${colors.cyan}Target Directory: ${colors.reset}${targetDir}`);
    console.log(`${colors.cyan}Project Name:     ${colors.reset}${projectName}`);
    console.log(`${colors.cyan}ORM Selected:     ${colors.reset}${orm === 'none' ? 'None (In-memory)' : orm}`);
    console.log(`${colors.cyan}Auth Enabled:     ${colors.reset}${auth ? 'Yes (JWT & Security Boilerplate)' : 'No'}`);
    if (orm === 'prisma' || orm === 'drizzle') {
      console.log(`${colors.cyan}Database Selected:${colors.reset} ${db}`);
    }

    // Create target directory if it doesn't exist
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    } else {
      // Check if folder is empty or not
      const files = fs.readdirSync(targetDir);
      if (files.length > 0) {
        console.warn(`${colors.yellow}⚠️  Warning: Target directory is not empty.${colors.reset}`);
      }
    }

    // Define standard directories to create
    const dirs = [
      path.join(targetDir, 'src'),
      path.join(targetDir, 'src', 'controllers'),
      path.join(targetDir, 'src', 'models'),
      path.join(targetDir, 'src', 'routes'),
      path.join(targetDir, 'src', 'middlewares'),
      path.join(targetDir, 'src', 'views'),
      path.join(targetDir, 'src', 'lib'),
      path.join(targetDir, 'src', '__tests__'),
    ];

    if (orm === 'prisma') {
      dirs.push(path.join(targetDir, 'prisma'));
    } else if (orm === 'drizzle') {
      dirs.push(path.join(targetDir, 'src', 'db'));
    }

    console.log(`\n${colors.bright}Creating directory structure...${colors.reset}`);
    for (const dir of dirs) {
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
        console.log(`  ${colors.green}✓${colors.reset} Created ${path.relative(targetDir, dir) || '.'}`);
      }
    }

    // Write file configurations
    console.log(`\n${colors.bright}Scaffolding files...${colors.reset}`);

    const filesToWrite = [
      {
        path: path.join(targetDir, 'package.json'),
        content: packageJsonTemplate(projectName, orm, db, auth),
        label: 'package.json'
      },
      {
        path: path.join(targetDir, 'tsconfig.json'),
        content: tsconfigTemplate(),
        label: 'tsconfig.json'
      },
      {
        path: path.join(targetDir, 'jest.config.js'),
        content: jestConfigTemplate(),
        label: 'jest.config.js'
      },
      {
        path: path.join(targetDir, '.eslintrc.json'),
        content: eslintTemplate(),
        label: '.eslintrc.json'
      },
      {
        path: path.join(targetDir, 'src', 'index.ts'),
        content: serverTemplate(projectName, orm, auth),
        label: 'src/index.ts'
      },
      {
        path: path.join(targetDir, 'src', 'middlewares', 'index.ts'),
        content: middlewaresTemplate(auth),
        label: 'src/middlewares/index.ts'
      },
      {
        path: path.join(targetDir, 'src', 'middlewares', 'errors.ts'),
        content: customErrorTemplate(),
        label: 'src/middlewares/errors.ts'
      },
      {
        path: path.join(targetDir, 'src', 'middlewares', 'validation.ts'),
        content: validationMiddlewareTemplate(),
        label: 'src/middlewares/validation.ts'
      },
      {
        path: path.join(targetDir, 'src', 'lib', 'logger.ts'),
        content: loggerTemplate(),
        label: 'src/lib/logger.ts'
      },
      {
        path: path.join(targetDir, 'src', 'lib', 'response.ts'),
        content: responseTemplate(),
        label: 'src/lib/response.ts'
      },
      {
        path: path.join(targetDir, 'src', 'controllers', 'example.controller.ts'),
        content: exampleControllerTemplate(),
        label: 'src/controllers/example.controller.ts'
      },
      {
        path: path.join(targetDir, 'src', 'controllers', 'home.controller.ts'),
        content: homeControllerTemplate(),
        label: 'src/controllers/home.controller.ts'
      },
      {
        path: path.join(targetDir, 'src', 'models', 'example.model.ts'),
        content: exampleModelTemplate(orm, db),
        label: 'src/models/example.model.ts'
      },
      {
        path: path.join(targetDir, 'src', 'routes', 'example.routes.ts'),
        content: exampleRoutesTemplate(),
        label: 'src/routes/example.routes.ts'
      },
      {
        path: path.join(targetDir, 'src', 'routes', 'home.routes.ts'),
        content: homeRoutesTemplate(),
        label: 'src/routes/home.routes.ts'
      },
      {
        path: path.join(targetDir, 'src', 'views', 'index.ejs'),
        content: viewsIndexTemplate(),
        label: 'src/views/index.ejs'
      },
      {
        path: path.join(targetDir, 'src', '__tests__', 'example.test.ts'),
        content: exampleTestTemplate(),
        label: 'src/__tests__/example.test.ts'
      },
      {
        path: path.join(targetDir, 'src', 'swagger.ts'),
        content: swaggerDocumentTemplate(),
        label: 'src/swagger.ts'
      },
      {
        path: path.join(targetDir, 'src', 'swagger-ui.ts'),
        content: swaggerUiTemplate(projectName),
        label: 'src/swagger-ui.ts'
      },
      {
        path: path.join(targetDir, '.gitignore'),
        content: gitignoreTemplate(),
        label: '.gitignore'
      }
    ];

    if (orm === 'prisma') {
      filesToWrite.push({
        path: path.join(targetDir, 'prisma', 'schema.prisma'),
        content: prismaSchemaTemplate(db, auth),
        label: 'prisma/schema.prisma'
      });
    } else if (orm === 'drizzle') {
      filesToWrite.push({
        path: path.join(targetDir, 'drizzle.config.ts'),
        content: drizzleConfigTemplate(db),
        label: 'drizzle.config.ts'
      });
      filesToWrite.push({
        path: path.join(targetDir, 'src', 'db', 'schema.ts'),
        content: drizzleSchemaTemplate(db, auth),
        label: 'src/db/schema.ts'
      });
      filesToWrite.push({
        path: path.join(targetDir, 'src', 'db', 'index.ts'),
        content: drizzleClientTemplate(db),
        label: 'src/db/index.ts'
      });
    }

    if (orm !== 'none' || auth) {
      const envContent = envTemplate(orm, db, auth);
      if (envContent) {
        filesToWrite.push({
          path: path.join(targetDir, '.env'),
          content: envContent,
          label: '.env'
        });
      }
    }

    if (auth) {
      filesToWrite.push({
        path: path.join(targetDir, 'src', 'middlewares', 'auth.ts'),
        content: authMiddlewareTemplate(),
        label: 'src/middlewares/auth.ts'
      });
      filesToWrite.push({
        path: path.join(targetDir, 'src', 'controllers', 'auth.controller.ts'),
        content: authControllerTemplate(),
        label: 'src/controllers/auth.controller.ts'
      });
      filesToWrite.push({
        path: path.join(targetDir, 'src', 'routes', 'auth.routes.ts'),
        content: authRoutesTemplate(),
        label: 'src/routes/auth.routes.ts'
      });
      filesToWrite.push({
        path: path.join(targetDir, 'src', 'models', 'user.model.ts'),
        content: userModelTemplate(orm, db),
        label: 'src/models/user.model.ts'
      });
    }

    for (const f of filesToWrite) {
      fs.writeFileSync(f.path, f.content, 'utf8');
      console.log(`  ${colors.green}✓${colors.reset} Created ${f.label}`);
    }

    // Initialize Git repository
    try {
      execSync('git init', { cwd: targetDir, stdio: 'ignore' });
      console.log(`  ${colors.green}✓${colors.reset} Initialized Git repository`);
    } catch (e) {
      // Ignore if git is not installed locally
    }

    // Run npm install
    console.log(`\n${colors.cyan}${colors.bright}Installing dependencies (this may take a few moments)...${colors.reset}`);
    try {
      execSync('npm install', { cwd: targetDir, stdio: 'inherit' });
      console.log(`\n  ${colors.green}✓${colors.reset} Dependencies installed successfully!`);

      // Post-install steps for ORM
      if (orm === 'prisma') {
        console.log(`\n${colors.cyan}Generating Prisma Client...${colors.reset}`);
        execSync('npx prisma generate', { cwd: targetDir, stdio: 'inherit' });
        console.log(`  ${colors.green}✓${colors.reset} Prisma client generated!`);
      }
    } catch (npmError: any) {
      console.error(`\n${colors.red}❌ Error occurred while installing dependencies. Please run 'npm install' manually inside the directory.${colors.reset}`);
      console.error(npmError.message || npmError);
    }

    // Print welcome / success instructions
    console.log(`\n${colors.green}${colors.bright}✨ Project scaffolded successfully! ✨${colors.reset}\n`);
    console.log(`${colors.bright}To get started, run the following commands:${colors.reset}`);
    
    // Suggest instructions based on input directory
    if (targetDirInput !== '.' && targetDirInput !== './') {
      console.log(`  ${colors.cyan}cd ${targetDirInput}${colors.reset}`);
    }

    if (orm !== 'none') {
      console.log(`  ${colors.cyan}npm run db:push${colors.reset}   # Setup database schemas directly`);
    }

    console.log(`  ${colors.cyan}npm run dev${colors.reset}     # Starts the development server with hot-reload`);
    console.log(`  ${colors.cyan}npm run build${colors.reset}   # Compiles TypeScript files into the dist folder`);
    console.log(`  ${colors.cyan}npm start${colors.reset}       # Runs the compiled production code`);
    console.log();

  } catch (err: any) {
    console.error(`\n${colors.red}❌ Scaffolding failed:${colors.reset}`);
    console.error(err.message || err);
    process.exit(1);
  }
}

