/**
 * User registration request body interface
 */
export interface UserRegistrationRequest {
  email: string;
  password: string;
  username: string;
}

/**
 * User model interface (stored in database)
 */
export interface User {
  id: string;
  email: string;
  password: string;
  username: string;
  createdAt: Date;
}

/**
 * User response interface (excludes sensitive data)
 */
export interface UserResponse {
  id: string;
  email: string;
  username: string;
  createdAt: Date;
}

/**
 * API error response interface
 */
export interface ApiError {
  status: number;
  message: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
}
