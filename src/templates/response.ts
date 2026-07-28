export const responseTemplate = (): string => `import { Response } from 'express';

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: {
    message: string;
    details?: any;
  };
  timestamp: string;
}

export class ResponseHelper {
  static success<T>(res: Response, data: T, statusCode: number = 200, message?: string): Response {
    const response: ApiResponse<T> = {
      success: true,
      message,
      data,
      timestamp: new Date().toISOString(),
    };
    return res.status(statusCode).json(response);
  }

  static error(res: Response, message: string, statusCode: number = 500, details?: any): Response {
    const response: ApiResponse = {
      success: false,
      error: {
        message,
        details,
      },
      timestamp: new Date().toISOString(),
    };
    return res.status(statusCode).json(response);
  }
}
`;
