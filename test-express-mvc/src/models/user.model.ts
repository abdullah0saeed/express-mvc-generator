import mongoose, { Schema, Document, Model } from 'mongoose';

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
