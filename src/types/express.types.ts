import { Request, Response, NextFunction } from 'express';

/**
 * Custom Express request with typed body
 */
export interface TypedRequest<T> extends Request {
  body: T;
}

/**
 * Express async handler type
 */
export type AsyncHandler = (
  req: Request,
  res: Response,
  next: NextFunction
) => Promise<void | Response>;
