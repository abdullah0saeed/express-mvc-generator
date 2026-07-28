export const prismaSchemaTemplate = (
  db: 'sqlite' | 'postgres' | 'mysql',
  auth: boolean = false
): string => {
  let provider = 'sqlite';
  if (db === 'postgres') provider = 'postgresql';
  if (db === 'mysql') provider = 'mysql';

  const userModel = auth ? `
model User {
  id        String   @id @default(uuid())
  email     String   @unique
  password  String
  createdAt DateTime @default(now())
}
` : '';

  return `datasource db {
  provider = "${provider}"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

model Example {
  id          String   @id @default(uuid())
  name        String
  description String
  createdAt   DateTime @default(now())
}
${userModel}`;
};
