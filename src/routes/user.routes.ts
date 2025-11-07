import { Router, Request, Response, NextFunction } from 'express';
import { TypedRequest } from '../types/express.types';
import { UserRegistrationRequest } from '../types/user.types';
import {
  registrationValidationRules,
  handleValidationErrors,
} from '../middleware/validation.middleware';
import { AppError } from '../middleware/error.middleware';
import { hashPassword } from '../utils/password.util';
import { userStorage } from '../utils/userStorage.util';
import logger from '../config/logger';

const router = Router();

/**
 * POST /api/users/register
 * Register a new user
 */
router.post(
  '/register',
  registrationValidationRules,
  handleValidationErrors,
  async (
    req: TypedRequest<UserRegistrationRequest>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { email, password, username } = req.body;

      logger.info('User registration attempt', {
        email,
        username,
        ip: req.ip,
      });

      // Check if user with this email already exists
      if (userStorage.emailExists(email)) {
        logger.warn('Registration failed: Email already exists', { email });
        throw new AppError(409, 'A user with this email already exists');
      }

      // Hash the password
      const hashedPassword = await hashPassword(password);

      // Create the user
      const user = userStorage.createUser(email, hashedPassword, username);

      // Convert to response format (exclude password)
      const userResponse = userStorage.toUserResponse(user);

      logger.info('User registered successfully', {
        userId: user.id,
        email: user.email,
        username: user.username,
      });

      // Return 201 Created with user data
      res.status(201).json({
        message: 'User registered successfully',
        user: userResponse,
      });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
