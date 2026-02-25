// Common type definitions
export interface User {
  id: string;
  username: string;
  email: string;
  fullName?: string;
  avatar?: string;
}

export interface ApiError {
  message: string;
  code?: string;
  status?: number;
}

export interface TestState {
    username?: string;
    age?: number | undefined;
    email?: string;
    user?: User | null;
}
