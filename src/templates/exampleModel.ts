export const exampleModelTemplate = (
  orm: 'prisma' | 'drizzle' | 'mongoose' | 'none',
  db: 'sqlite' | 'postgres' | 'mysql' = 'sqlite'
): string => {
  if (orm === 'prisma') {
    return `import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export interface ExampleItem {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
}

export class ExampleModel {
  static async getAll(): Promise<ExampleItem[]> {
    return prisma.example.findMany();
  }

  static async getById(id: string): Promise<ExampleItem | null> {
    return prisma.example.findUnique({
      where: { id }
    });
  }

  static async create(name: string, description: string): Promise<ExampleItem> {
    return prisma.example.create({
      data: { name, description }
    });
  }
}
`;
  }

  if (orm === 'drizzle') {
    const isSQLite = db === 'sqlite';
    const createdAtValue = isSQLite ? 'new Date().toISOString()' : 'new Date()';
    const createdAtType = isSQLite ? 'string' : 'Date';

    return `import { db } from '../db/index.js';
import { examples } from '../db/schema.js';
import { eq } from 'drizzle-orm';

export interface ExampleItem {
  id: string;
  name: string;
  description: string;
  createdAt: ${createdAtType};
}

export class ExampleModel {
  static async getAll(): Promise<ExampleItem[]> {
    return db.select().from(examples);
  }

  static async getById(id: string): Promise<ExampleItem | undefined> {
    const results = await db.select().from(examples).where(eq(examples.id, id));
    return results[0];
  }

  static async create(name: string, description: string): Promise<ExampleItem> {
    const newItem = {
      id: Math.random().toString(36).substring(2, 9),
      name,
      description,
      createdAt: ${createdAtValue},
    };
    await db.insert(examples).values(newItem as any);
    return newItem;
  }
}
`;
  }

  if (orm === 'mongoose') {
    return `import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ExampleItem {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
}

interface IExample extends Document {
  name: string;
  description: string;
  createdAt: Date;
}

const ExampleSchema: Schema = new Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

// Transform MongoDB's default _id to id in queries/toJSON
ExampleSchema.set('toJSON', {
  transform: (doc, ret) => {
    const r = ret as Record<string, any>;
    r.id = String(r._id || '');
    delete r._id;
    delete r.__v;
  }
});

const ExampleMongoModel: Model<IExample> = mongoose.models.Example || mongoose.model<IExample>('Example', ExampleSchema);

export class ExampleModel {
  static async getAll(): Promise<ExampleItem[]> {
    const items = await ExampleMongoModel.find().exec();
    return items.map(item => item.toJSON() as ExampleItem);
  }

  static async getById(id: string): Promise<ExampleItem | null> {
    const item = await ExampleMongoModel.findById(id).exec();
    return item ? (item.toJSON() as ExampleItem) : null;
  }

  static async create(name: string, description: string): Promise<ExampleItem> {
    const newItem = new ExampleMongoModel({ name, description });
    await newItem.save();
    return newItem.toJSON() as ExampleItem;
  }
}
`;
  }

  return `export interface ExampleItem {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
}

const itemsDatabase: ExampleItem[] = [
  {
    id: '1',
    name: 'TypeScript Boilerplate',
    description: 'A pre-configured production ready template.',
    createdAt: new Date()
  },
  {
    id: '2',
    name: 'Express MVC',
    description: 'Classic Model-View-Controller design pattern for web APIs.',
    createdAt: new Date()
  }
];

export class ExampleModel {
  static async getAll(): Promise<ExampleItem[]> {
    return itemsDatabase;
  }

  static async getById(id: string): Promise<ExampleItem | undefined> {
    return itemsDatabase.find(item => item.id === id);
  }

  static async create(name: string, description: string): Promise<ExampleItem> {
    const newItem: ExampleItem = {
      id: String(itemsDatabase.length + 1),
      name,
      description,
      createdAt: new Date()
    };
    itemsDatabase.push(newItem);
    return newItem;
  }
}
`;
};
