export const authControllerTemplate = (): string => `import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import * as UserModel from '../models/user.model.js';
import { CustomError } from '../middlewares/errors.js';
import { ResponseHelper } from '../lib/response.js';
import { AuthenticatedRequest } from '../middlewares/auth.js';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-for-dev-only';

export async function register(req: Request, res: Response): Promise<void> {
  const { email, password } = req.body;

  if (!email || !password) {
    throw CustomError(400, 'Email and password are required');
  }

  const existingUser = await UserModel.findByEmail(email);
  if (existingUser) {
    throw CustomError(409, 'User with this email already exists');
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await UserModel.create(email, passwordHash);

  const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '1d' });

  ResponseHelper.success(res, {
    user: { id: user.id, email: user.email },
    token
  }, 201, 'User registered successfully');
}

export async function login(req: Request, res: Response): Promise<void> {
  const { email, password } = req.body;

  if (!email || !password) {
    throw CustomError(400, 'Email and password are required');
  }

  const user = await UserModel.findByEmail(email);
  if (!user || !user.password) {
    throw CustomError(401, 'Invalid email or password');
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw CustomError(401, 'Invalid email or password');
  }

  const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '1d' });

  ResponseHelper.success(res, {
    user: { id: user.id, email: user.email },
    token
  }, 200, 'Login successful');
}

export async function me(req: AuthenticatedRequest, res: Response): Promise<void> {
  if (!req.user) {
    throw CustomError(401, 'Unauthorized');
  }

  const user = await UserModel.findById(req.user.id);
  if (!user) {
    throw CustomError(404, 'User not found');
  }

  ResponseHelper.success(res, {
    id: user.id,
    email: user.email,
    createdAt: user.createdAt
  });
}
`;
