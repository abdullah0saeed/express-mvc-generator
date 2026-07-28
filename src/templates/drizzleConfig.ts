export const drizzleConfigTemplate = (db: 'sqlite' | 'postgres' | 'mysql'): string => {
  let dialect = 'sqlite';
  let defaultUrl = 'file:local.db';

  if (db === 'postgres') {
    dialect = 'postgresql';
    defaultUrl = 'postgresql://postgres:postgres@localhost:5432/postgres';
  } else if (db === 'mysql') {
    dialect = 'mysql';
    defaultUrl = 'mysql://root:password@localhost:3306/mydb';
  }

  return `import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  schema: './src/db/schema.ts',
  out: './drizzle',
  dialect: '${dialect}',
  dbCredentials: {
    url: process.env.DATABASE_URL || '${defaultUrl}',
  },
});
`;
};
