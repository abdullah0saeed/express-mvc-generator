export const drizzleSchemaTemplate = (db: 'sqlite' | 'postgres' | 'mysql'): string => {
  if (db === 'postgres') {
    return `import { pgTable, text, timestamp } from 'drizzle-orm/pg-core';

export const examples = pgTable('examples', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
`;
  }

  if (db === 'mysql') {
    return `import { mysqlTable, varchar, text, timestamp } from 'drizzle-orm/mysql-core';

export const examples = mysqlTable('examples', {
  id: varchar('id', { length: 255 }).primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  description: text('description').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
`;
  }

  // SQLite Default
  return `import { sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const examples = sqliteTable('examples', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description').notNull(),
  createdAt: text('created_at').notNull(),
});
`;
};
