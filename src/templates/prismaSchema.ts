export const prismaSchemaTemplate = (db: 'sqlite' | 'postgres' | 'mysql'): string => {
  let provider = 'sqlite';
  if (db === 'postgres') provider = 'postgresql';
  if (db === 'mysql') provider = 'mysql';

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
`;
};
