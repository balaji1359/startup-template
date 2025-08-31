import type { 
  AuthResponse, 
  LoginRequest, 
  RegisterRequest, 
  User 
} from './api/types';

import { API_ENDPOINTS } from '@/config/api';

import { apiClient } from './api/client';
import { storageService } from './storage';

class AuthApiService {
  private static instance: AuthApiService;

  private constructor() {}

  public static getInstance(): AuthApiService {
    if (!AuthApiService.instance) {
      AuthApiService.instance = new AuthApiService();
    }
    return AuthApiService.instance;
  }

  public async login(data: LoginRequest): Promise<AuthResponse> {
    // Create form data for OAuth2 login endpoint
    const formData = new URLSearchParams();
    formData.append('username', data.username);
    formData.append('password', data.password);
    formData.append('grant_type', 'password');
    formData.append('client_id', 'string');
    formData.append('client_secret', 'string');

    return apiClient.postForm<AuthResponse>(API_ENDPOINTS.auth.login, formData.toString());
  }

  public async logout(): Promise<void> {
    try {
      const refreshToken = await storageService.getRefreshToken();
      console.log('🔐 Logout with refresh token:', refreshToken ? `${refreshToken.slice(0, 20)}...` : 'null');
      
      if (!refreshToken) {
        console.warn('No refresh token found, skipping backend logout');
        return;
      }
      
      // Send refresh_token as query parameter
      await apiClient.post(`${API_ENDPOINTS.auth.logout}?refresh_token=${encodeURIComponent(refreshToken)}`);
    } catch (error) {
      // Don't throw error for expected scenarios like invalid/revoked tokens
      if (error instanceof Error) {
        const errorMessage = error.message.toLowerCase();
        if (errorMessage.includes('invalid') || errorMessage.includes('revoked') || errorMessage.includes('401')) {
          console.log('🔐 Token already invalid/revoked, proceeding with local logout');
          return;
        }
      }
      // For other errors, still log but don't throw
      console.error('Logout API call failed:', error);
      // Don't throw - let the logout proceed
    }
  }

  public async me(): Promise<User> {
    console.log('🔍 Making /users/me request');
    
    try {
      const result = await apiClient.get<User>(API_ENDPOINTS.user.me);
      console.log('✅ /users/me request successful');
      return result;
    } catch (error) {
      console.error('❌ /users/me request failed:', error);
      throw error;
    }
  }

  public async refreshToken(refreshToken: string): Promise<AuthResponse> {
    const endpoint = `${API_ENDPOINTS.auth.refreshToken}?refresh_token=${encodeURIComponent(refreshToken)}`;
    
    console.log('🔑 Making refresh token request to:', endpoint);

    try {
      const result = await apiClient.post<AuthResponse>(endpoint);
      console.log('✅ Refresh token request completed successfully');
      return result;
    } catch (error) {
      console.error('❌ Refresh token request failed:', error);
      throw error;
    }
  }

  public async register(data: RegisterRequest): Promise<AuthResponse> {
    return apiClient.post<AuthResponse>(API_ENDPOINTS.auth.register, data);
  }

  public async requestPasswordReset(email: string): Promise<{ message: string }> {
    return apiClient.post(API_ENDPOINTS.auth.requestPasswordReset, { email });
  }

  public async resetPassword(token: string, newPassword: string): Promise<void> {
    return apiClient.post(API_ENDPOINTS.auth.resetPassword, { token, new_password: newPassword });
  }

  public async deleteAccount(): Promise<void> {
    return apiClient.delete(API_ENDPOINTS.user.me);
  }
}

export const authApiService = AuthApiService.getInstance(); 