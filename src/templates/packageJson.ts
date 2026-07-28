export const packageJsonTemplate = (
  projectName: string, 
  orm: 'prisma' | 'drizzle' | 'mongoose' | 'none',
  db: 'sqlite' | 'postgres' | 'mysql' = 'sqlite',
  auth: boolean = false
): string => {
  const dependencies: Record<string, string> = {
    "express": "^5.0.0",
    "cors": "^2.8.5",
    "ejs": "^3.1.10",
    "winston": "^3.13.0",
    "winston-daily-rotate-file": "^5.0.0",
    "swagger-ui-express": "^5.0.0",
    "zod": "^3.23.8"
  };

  const devDependencies: Record<string, string> = {
    "typescript": "^5.4.5",
    "@types/express": "^4.17.21",
    "@types/cors": "^2.8.17",
    "tsx": "^4.19.0",
    "jest": "^29.7.0",
    "ts-jest": "^29.1.2",
    "supertest": "^7.0.0",
    "@types/jest": "^29.5.12",
    "@types/supertest": "^6.0.2",
    "eslint": "^8.57.0",
    "@typescript-eslint/parser": "^7.1.1",
    "@typescript-eslint/eslint-plugin": "^7.1.1",
    "@types/swagger-ui-express": "^4.1.6"
  };

  if (auth) {
    dependencies["jsonwebtoken"] = "^9.0.2";
    dependencies["bcryptjs"] = "^2.4.3";
    dependencies["helmet"] = "^7.1.0";
    dependencies["express-rate-limit"] = "^7.2.0";
    devDependencies["@types/jsonwebtoken"] = "^9.0.6";
    devDependencies["@types/bcryptjs"] = "^2.4.6";
  }

  const scripts: Record<string, string> = {
    "build": "tsc",
    "start": "node dist/index.js",
    "dev": "tsx watch src/index.ts",
    "test": "node --experimental-vm-modules ./node_modules/jest/bin/jest.js",
    "lint": "eslint src/**/*.ts"
  };

  if (orm === 'prisma') {
    dependencies["@prisma/client"] = "^5.14.0";
    devDependencies["prisma"] = "^5.14.0";
    scripts["db:generate"] = "prisma generate";
    scripts["db:migrate"] = "prisma migrate dev";
    scripts["db:push"] = "prisma db push";
    scripts["db:studio"] = "prisma studio";
  } else if (orm === 'drizzle') {
    dependencies["drizzle-orm"] = "^0.30.10";
    devDependencies["drizzle-kit"] = "^0.21.4";
    scripts["db:generate"] = "drizzle-kit generate";
    scripts["db:migrate"] = "drizzle-kit migrate";
    scripts["db:push"] = "drizzle-kit push";
    scripts["db:studio"] = "drizzle-kit studio";

    if (db === 'sqlite') {
      dependencies["@libsql/client"] = "^0.6.0";
    } else if (db === 'postgres') {
      dependencies["postgres"] = "^3.4.4";
    } else if (db === 'mysql') {
      dependencies["mysql2"] = "^3.9.7";
    }
  } else if (orm === 'mongoose') {
    dependencies["mongoose"] = "^8.4.0";
  }

  return JSON.stringify({
    name: projectName,
    version: "1.0.0",
    description: "TypeScript Express MVC Boilerplate",
    main: "dist/index.js",
    type: "module",
    scripts,
    dependencies,
    devDependencies,
    keywords: [],
    author: "",
    license: "ISC"
  }, null, 2);
};
