export const customErrorTemplate = (): string => `export class CustomErrorInstance extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'CustomError';
    Object.setPrototypeOf(this, CustomErrorInstance.prototype);
  }
}

export function CustomError(status: number, message: string): CustomErrorInstance {
  return new CustomErrorInstance(status, message);
}
`;
