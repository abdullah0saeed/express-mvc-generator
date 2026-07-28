export const envTemplate = (
  orm: 'prisma' | 'drizzle' | 'mongoose' | 'none',
  db: 'sqlite' | 'postgres' | 'mysql' = 'sqlite',
  auth: boolean = false
): string => {
  let dbUrl = '';
  if (orm === 'prisma') {
    if (db === 'postgres') {
      dbUrl = `DATABASE_URL="postgresql://postgres:postgres@localhost:5432/postgres?schema=public"\n`;
    } else if (db === 'mysql') {
      dbUrl = `DATABASE_URL="mysql://root:password@localhost:3306/mydb"\n`;
    } else {
      dbUrl = `DATABASE_URL="file:./dev.db"\n`;
    }
  } else if (orm === 'drizzle') {
    if (db === 'postgres') {
      dbUrl = `DATABASE_URL="postgresql://postgres:postgres@localhost:5432/postgres"\n`;
    } else if (db === 'mysql') {
      dbUrl = `DATABASE_URL="mysql://root:password@localhost:3306/mydb"\n`;
    } else {
      dbUrl = `DATABASE_URL="file:local.db"\n`;
    }
  } else if (orm === 'mongoose') {
    dbUrl = `MONGODB_URI="mongodb://localhost:27017/express_mvc"\n`;
  }

  const jwtSecret = auth ? `JWT_SECRET="your-super-secret-key-change-me"\n` : '';
  
  if (!dbUrl && !jwtSecret) {
    return '';
  }

  return `${dbUrl}${jwtSecret}`;
};
