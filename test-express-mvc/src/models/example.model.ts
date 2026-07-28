import mongoose, { Schema, Document, Model } from 'mongoose';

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

export async function getAll(): Promise<ExampleItem[]> {
  const items = await ExampleMongoModel.find().exec();
  return items.map(item => item.toJSON() as ExampleItem);
}

export async function getById(id: string): Promise<ExampleItem | null> {
  const item = await ExampleMongoModel.findById(id).exec();
  return item ? (item.toJSON() as ExampleItem) : null;
}

export async function create(name: string, description: string): Promise<ExampleItem> {
  const newItem = new ExampleMongoModel({ name, description });
  await newItem.save();
  return newItem.toJSON() as ExampleItem;
}
