export const drizzleClientTemplate = (db: 'sqlite' | 'postgres' | 'mysql'): string => {
  if (db === 'postgres') {
    return `import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema.js';

const queryClient = postgres(process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/postgres');
export const db = drizzle(queryClient, { schema });
`;
  }

  if (db === 'mysql') {
    return `import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import * as schema from './schema.js';

const poolConnection = mysql.createPool(process.env.DATABASE_URL || 'mysql://root:password@localhost:3306/mydb');
export const db = drizzle(poolConnection, { schema });
`;
  }

  // SQLite Default
  return `import { drizzle } from 'drizzle-orm/libsql';
import { createClient } from '@libsql/client';
import * as schema from './schema.js';

const client = createClient({
  url: process.env.DATABASE_URL || 'file:local.db',
});

export const db = drizzle(client, { schema });
`;
};
