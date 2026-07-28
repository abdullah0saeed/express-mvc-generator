export const userModelTemplate = (
  orm: 'prisma' | 'drizzle' | 'mongoose' | 'none',
  db: 'sqlite' | 'postgres' | 'mysql' = 'sqlite'
): string => {
  if (orm === 'prisma') {
    return `import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export interface UserItem {
  id: string;
  email: string;
  password?: string;
  createdAt: Date;
}

export async function findByEmail(email: string): Promise<UserItem | null> {
  return prisma.user.findUnique({
    where: { email }
  });
}

export async function create(email: string, passwordHash: string): Promise<UserItem> {
  return prisma.user.create({
    data: {
      email,
      password: passwordHash
    }
  });
}

export async function findById(id: string): Promise<UserItem | null> {
  return prisma.user.findUnique({
    where: { id }
  });
}
`;
  }
  if (orm === 'drizzle') {
    const isSQLite = db === 'sqlite';
    const createdAtValue = isSQLite ? 'new Date().toISOString()' : 'new Date()';
    const createdAtType = isSQLite ? 'string' : 'Date';

    return `import { db } from '../db/index.js';
import { users } from '../db/schema.js';
import { eq } from 'drizzle-orm';

export interface UserItem {
  id: string;
  email: string;
  password?: string;
  createdAt: ${createdAtType};
}

export async function findByEmail(email: string): Promise<UserItem | undefined> {
  const results = await db.select().from(users).where(eq(users.email, email));
  return results[0];
}

export async function create(email: string, passwordHash: string): Promise<UserItem> {
  const newUser = {
    id: Math.random().toString(36).substring(2, 9),
    email,
    password: passwordHash,
    createdAt: ${createdAtValue},
  };
  await db.insert(users).values(newUser as any);
  return newUser;
}

export async function findById(id: string): Promise<UserItem | undefined> {
  const results = await db.select().from(users).where(eq(users.id, id));
  return results[0];
}
`;
  }
  if (orm === 'mongoose') {
    return `import mongoose, { Schema, Document, Model } from 'mongoose';

export interface UserItem {
  id: string;
  email: string;
  password?: string;
  createdAt: Date;
}

interface IUser extends Document {
  email: string;
  password?: string;
  createdAt: Date;
}

const UserSchema: Schema = new Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

UserSchema.set('toJSON', {
  transform: (doc, ret) => {
    const r = ret as Record<string, any>;
    r.id = String(r._id || '');
    delete r._id;
    delete r.__v;
  }
});

const UserMongoModel: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);

export async function findByEmail(email: string): Promise<UserItem | null> {
  const item = await UserMongoModel.findOne({ email }).exec();
  return item ? (item.toJSON() as UserItem) : null;
}

export async function create(email: string, passwordHash: string): Promise<UserItem> {
  const newUser = new UserMongoModel({ email, password: passwordHash });
  await newUser.save();
  return newUser.toJSON() as UserItem;
}

export async function findById(id: string): Promise<UserItem | null> {
  const item = await UserMongoModel.findById(id).exec();
  return item ? (item.toJSON() as UserItem) : null;
}
`;
  }

  // default/none
  return `export interface UserItem {
  id: string;
  email: string;
  password?: string;
  createdAt: Date;
}

const usersDatabase: UserItem[] = [];

export async function findByEmail(email: string): Promise<UserItem | undefined> {
  return usersDatabase.find(user => user.email === email);
}

export async function create(email: string, passwordHash: string): Promise<UserItem> {
  const newUser: UserItem = {
    id: String(usersDatabase.length + 1),
    email,
    password: passwordHash,
    createdAt: new Date()
  };
  usersDatabase.push(newUser);
  return newUser;
}

export async function findById(id: string): Promise<UserItem | undefined> {
  return usersDatabase.find(user => user.id === id);
}
`;
};
