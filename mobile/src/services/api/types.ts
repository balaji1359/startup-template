export type ApiError = {
  code?: string;
  message: string;
  status?: number;
}

export type AuthResponse = {
  access_token: string;
  access_token_expires_at: number;
  access_token_expires_in: number;
  is_revoked: boolean;
  message?: string;
  refresh_token: string;
  refresh_token_expires_at: number;
  refresh_token_expires_in: number;
  token_type: string;
  user: User;
}

export type LoginRequest = {
  password: string;
  username: string;
}

export type RegisterRequest = {
  email: string;
  full_name: string;
  password: string;
}

export type User = {
  id: number;
  email: string;
  full_name: string | null;
  is_active: boolean;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
} 