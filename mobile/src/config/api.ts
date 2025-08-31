// For React Native, we'll use a simple configuration
// In development, use 10.0.2.2 for Android emulator (localhost for iOS simulator)
const isDevelopment = __DEV__;

// Development URL - use 10.0.2.2 for Android emulator to access host machine
const DEFAULT_DEV_URL = 'http://10.0.2.2:8000/api/v1';
const DEFAULT_PROD_URL = 'https://api.beekeeper.ai/api/v1';

// Use 10.0.2.2 for development (Android emulator), production URL for production
export const API_URL = isDevelopment 
  ? DEFAULT_DEV_URL
  : DEFAULT_PROD_URL;

export const API_ENDPOINTS = {
  auth: {
    login: `/auth/signin`,
    logout: `/auth/signout`,
    refreshToken: `/auth/refresh`,
    register: `/auth/signup`,
    requestPasswordReset: `/auth/request-password-reset`,
    resetPassword: `/auth/reset-password`,
  },
  user: {
    me: `/users/me`,
    updateProfile: `/users/me`,
  },
};

export const API_BASE_URL = API_URL; 