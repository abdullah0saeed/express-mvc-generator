export const drizzleSchemaTemplate = (
  db: 'sqlite' | 'postgres' | 'mysql',
  auth: boolean = false
): string => {
  if (db === 'postgres') {
    const userTable = auth ? `
export const users = pgTable('users', {
  id: text('id').primaryKey(),
  email: text('email').notNull().unique(),
  password: text('password').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
` : '';

    return `import { pgTable, text, timestamp } from 'drizzle-orm/pg-core';

export const examples = pgTable('examples', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
${userTable}`;
  }

  if (db === 'mysql') {
    const userTable = auth ? `
export const users = mysqlTable('users', {
  id: varchar('id', { length: 255 }).primaryKey(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  password: text('password').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
` : '';

    return `import { mysqlTable, varchar, text, timestamp } from 'drizzle-orm/mysql-core';

export const examples = mysqlTable('examples', {
  id: varchar('id', { length: 255 }).primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  description: text('description').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
${userTable}`;
  }

  // SQLite Default
  const userTable = auth ? `
export const users = sqliteTable('users', {
  id: text('id').primaryKey(),
  email: text('email').notNull().unique(),
  password: text('password').notNull(),
  createdAt: text('created_at').notNull(),
});
` : '';

  return `import { sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const examples = sqliteTable('examples', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description').notNull(),
  createdAt: text('created_at').notNull(),
});
${userTable}`;
};
