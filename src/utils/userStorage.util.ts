import { User, UserResponse } from '../types/user.types';
import { v4 as uuidv4 } from 'uuid';
import logger from '../config/logger';

/**
 * In-memory user storage (simulates a database)
 * In production, this would be replaced with a real database
 */
class UserStorage {
  private users: Map<string, User>;

  constructor() {
    this.users = new Map();
  }

  /**
   * Check if a user with the given email already exists
   * @param email - User email
   * @returns True if user exists, false otherwise
   */
  public emailExists(email: string): boolean {
    const exists = Array.from(this.users.values()).some(
      (user) => user.email.toLowerCase() === email.toLowerCase()
    );
    logger.debug('Email existence check', { email, exists });
    return exists;
  }

  /**
   * Create a new user
   * @param email - User email
   * @param hashedPassword - Hashed password
   * @param username - Username
   * @returns Created user
   */
  public createUser(
    email: string,
    hashedPassword: string,
    username: string
  ): User {
    const user: User = {
      id: uuidv4(),
      email,
      password: hashedPassword,
      username,
      createdAt: new Date(),
    };

    this.users.set(user.id, user);
    logger.info('User created successfully', {
      userId: user.id,
      email: user.email,
      username: user.username,
    });

    return user;
  }

  /**
   * Get user by ID
   * @param id - User ID
   * @returns User or undefined
   */
  public getUserById(id: string): User | undefined {
    return this.users.get(id);
  }

  /**
   * Convert User to UserResponse (excludes password)
   * @param user - User object
   * @returns UserResponse object
   */
  public toUserResponse(user: User): UserResponse {
    return {
      id: user.id,
      email: user.email,
      username: user.username,
      createdAt: user.createdAt,
    };
  }

  /**
   * Get all users count (for debugging)
   * @returns Number of users
   */
  public getUserCount(): number {
    return this.users.size;
  }
}

// Export singleton instance
export const userStorage = new UserStorage();
