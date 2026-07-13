import { Request, Response, NextFunction } from 'express'

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  // Placeholder middleware - implement JWT auth later.
  next()
}
