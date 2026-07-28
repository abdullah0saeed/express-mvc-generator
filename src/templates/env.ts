export const envTemplate = (
  orm: 'prisma' | 'drizzle' | 'mongoose' | 'none',
  db: 'sqlite' | 'postgres' | 'mysql' = 'sqlite'
): string => {
  if (orm === 'prisma') {
    if (db === 'postgres') {
      return `DATABASE_URL="postgresql://postgres:postgres@localhost:5432/postgres?schema=public"
`;
    }
    if (db === 'mysql') {
      return `DATABASE_URL="mysql://root:password@localhost:3306/mydb"
`;
    }
    return `DATABASE_URL="file:./dev.db"
`;
  }
  if (orm === 'drizzle') {
    if (db === 'postgres') {
      return `DATABASE_URL="postgresql://postgres:postgres@localhost:5432/postgres"
`;
    }
    if (db === 'mysql') {
      return `DATABASE_URL="mysql://root:password@localhost:3306/mydb"
`;
    }
    return `DATABASE_URL="file:local.db"
`;
  }
  if (orm === 'mongoose') {
    return `MONGODB_URI="mongodb://localhost:27017/express_mvc"
`;
  }
  return '';
};
