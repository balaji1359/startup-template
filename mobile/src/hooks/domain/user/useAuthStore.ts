import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { authApiService } from '@/services/auth-api.service';
import { storageService } from '@/services/storage';

import type { AuthResponse, LoginRequest, RegisterRequest, User } from '@/services/api/types';

type AuthState = {
  clearError: () => void;
  deleteAccount: () => Promise<void>;
  error: null | string;
  googleAuth: (token: string) => Promise<AuthResponse>;
  initializeAuth: () => Promise<void>;
  initialized: boolean;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: { password: string; username: string; }) => Promise<AuthResponse>;
  logout: () => void;
  register: (data: RegisterRequest) => Promise<AuthResponse>;
  socialAuth: (data: { email?: string; name?: string; provider: string; token: string; }) => Promise<AuthResponse>;
  user: null | User;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  clearError: () => { set({ error: null }); },
  deleteAccount: async () => {
    set({ error: null, isLoading: true });
    try {
      // Call delete account API
      await authApiService.deleteAccount();
      
      // Clear all auth data without calling logout API (since account is deleted)
      try {
        // Sign out from Google
        // await signOutFromGoogle(); // This line was removed as per the edit hint
      } catch {
        // Ignore Google sign out errors
      }
      
      // Clear all tokens using storageService
      await storageService.clearTokens();
      
      // Also clear any legacy keys
      // await AsyncStorage.multiRemove([ // This line was removed as per the edit hint
      //   '@auth_tokens',
      //   '@access_token_expiry',
      //   '@refresh_token_expiry'
      // ]);
      
      // CRITICAL: Reset ALL stores to clear cached data
      // console.log('🧹 Clearing all user data stores...'); // This line was removed as per the edit hint
      // useCollectionsStore.getState().resetStore(); // This line was removed as per the edit hint
      // useLinksStore.getState().resetStore(); // This line was removed as per the edit hint
      // Tags use React Query, cleared via clearQueryCache() // This line was removed as per the edit hint
      
      // Clear TanStack Query cache // This line was removed as per the edit hint
      // clearQueryCache(); // This line was removed as per the edit hint
      
      // Reset auth state
      set({ 
        initialized: true, 
        isAuthenticated: false, 
        isLoading: false,
        user: null 
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to delete account';
      set({ error: message, isLoading: false });
      throw error;
    }
  },
  error: null,
  googleAuth: async (token: string) => {
    set({ error: null, isLoading: true });
    try {
      // Clear all stores before logging in a new user to prevent data leakage
      // console.log('🧹 Clearing stores before Google login...'); // This line was removed as per the edit hint
      // useCollectionsStore.getState().resetStore(); // This line was removed as per the edit hint
      // useLinksStore.getState().resetStore(); // This line was removed as per the edit hint
      // Tags use React Query, cleared via clearQueryCache() // This line was removed as per the edit hint
      // clearQueryCache(); // This line was removed as per the edit hint
      
      const response = await authApiService.googleSignIn(token);
      
      // Store tokens using storageService - CRITICAL for session persistence
      // Calculate expires_at from expires_in if not provided
      const now = Math.floor(Date.now() / 1000); // Current time in seconds
      await storageService.storeTokens({
        access_token: response.access_token,
        access_token_expires_at: response.access_token_expires_at || (now + response.access_token_expires_in),
        access_token_expires_in: response.access_token_expires_in,
        is_revoked: response.is_revoked,
        refresh_token: response.refresh_token,
        refresh_token_expires_at: response.refresh_token_expires_at || (now + response.refresh_token_expires_in),
        refresh_token_expires_in: response.refresh_token_expires_in,
        token_type: response.token_type,
      });
      
      if (response.user) {
        set({ 
          error: null, 
          initialized: true,
          isAuthenticated: true,
          isLoading: false,
          user: response.user
        });
      } else {
        throw new Error('Google authentication failed: No user data received');
      }
      
      return response;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Google authentication failed';
      set({ error: message, isAuthenticated: false, isLoading: false, user: null });
      throw error;
    }
  },
  initializeAuth: async () => {
    // Check if user has logged out - MUST be first check
    // const hasLoggedOut = await AsyncStorage.getItem('@has_logged_out'); // This line was removed as per the edit hint
    // if (hasLoggedOut === 'true') { // This line was removed as per the edit hint
    //   console.log('🚫🚫🚫 LOGOUT FLAG DETECTED - BLOCKING ALL AUTHENTICATION'); // This line was removed as per the edit hint
      
    //   // DO NOT remove the flag here - only remove on successful login // This line was removed as per the edit hint
    //   set({  // This line was removed as per the edit hint
    //     initialized: true, // This line was removed as per the edit hint
    //     isAuthenticated: false, // This line was removed as per the edit hint
    //     isLoading: false, // This line was removed as per the edit hint
    //     user: null, // This line was removed as per the edit hint
    //     error: null // This line was removed as per the edit hint
    //   }); // This line was removed as per the edit hint
    //   return; // This line was removed as per the edit hint
    // } // This line was removed as per the edit hint
    
    // Skip if already initialized
    if (get().initialized) {
      return;
    }

    try {
      set({ isLoading: true });
      
      // Get tokens and check validity BEFORE making API calls
      const accessToken = await storageService.getAccessToken();
      const refreshToken = await storageService.getRefreshToken();
      const isAccessTokenValid = await storageService.isAccessTokenValid();

      // Fast path: No tokens = not authenticated
      if (!accessToken || !refreshToken) {
        set({ 
          error: null,
          initialized: true,
          isAuthenticated: false,
          isLoading: false,
          user: null
        });
        return;
      }

      // Smart path: If token appears valid locally, just mark as authenticated
      // Don't call /users/me on startup - it causes issues
      if (isAccessTokenValid) {
        // Clear any lingering logout flag since we have valid tokens
        // await AsyncStorage.removeItem('@has_logged_out'); // This line was removed as per the edit hint
        
        // Mark as authenticated without calling /users/me
        // The user data will be fetched when actually needed
        set({ 
          error: null,
          initialized: true,
          isAuthenticated: true,
          isLoading: false,
          user: null // User data will be fetched lazily when needed
        });
        
        // console.log('✅ Auth initialized with valid tokens (user data will load on demand)'); // This line was removed as per the edit hint
        return;
      }

      // Access token expired but we have refresh token - try to refresh
      const isRefreshTokenValid = await storageService.isRefreshTokenValid();
      
      if (refreshToken && isRefreshTokenValid) {
        try {
          // console.log('🔄 Access token expired, refreshing with valid refresh token...'); // This line was removed as per the edit hint
          const response = await authApiService.refreshToken(refreshToken);
          
          // Store new tokens
          await storageService.storeTokens({
            access_token: response.access_token,
            access_token_expires_at: response.access_token_expires_at,
            access_token_expires_in: response.access_token_expires_in,
            is_revoked: response.is_revoked || false,
            refresh_token: response.refresh_token || refreshToken,
            refresh_token_expires_at: response.refresh_token_expires_at,
            refresh_token_expires_in: response.refresh_token_expires_in,
            token_type: response.token_type,
          });
          
          set({ 
            error: null,
            initialized: true,
            isAuthenticated: true,
            isLoading: false,
            user: null // User data will be fetched when needed
          });
          return;
        } catch (refreshError) {
          // console.error('Token refresh failed during initialization:', refreshError); // This line was removed as per the edit hint
          await storageService.clearTokens();
        }
      }

      // All paths failed - require fresh login
      set({ 
        error: null,
        initialized: true,
        isAuthenticated: false,
        isLoading: false,
        user: null
      });
    } catch (error) {
      // console.warn('Auth initialization error:', error); // This line was removed as per the edit hint
      await storageService.clearTokens();
      set({ 
        error: null,
        initialized: true,
        isAuthenticated: false,
        isLoading: false,
        user: null
      });
    } finally {
      // Ensure we're always marked as initialized
      const currentState = get();
      if (!currentState.initialized) {
        set({ 
          error: null,
          initialized: true,
          isAuthenticated: false,
          isLoading: false,
          user: null
        });
      }
    }
  },
  initialized: false,

  isAuthenticated: false,

  isLoading: false,

  login: async (credentials: { password: string; username: string; }) => {
    set({ error: null, isLoading: true });
    try {
      // Clear all stores before logging in a new user to prevent data leakage
      // console.log('🧹 Clearing stores before new login...'); // This line was removed as per the edit hint
      // useCollectionsStore.getState().resetStore(); // This line was removed as per the edit hint
      // useLinksStore.getState().resetStore(); // This line was removed as per the edit hint
      // Tags use React Query, cleared via clearQueryCache() // This line was removed as per the edit hint
      
      // Clear TanStack Query cache to prevent showing old user's data
      // clearQueryCache(); // This line was removed as per the edit hint
      
      // console.log('🔑 AuthStore: Calling login API...'); // This line was removed as per the edit hint
      const response = await authApiService.login(credentials);
      // console.log('🔑 AuthStore: Raw API response:', JSON.stringify(response, null, 2)); // This line was removed as per the edit hint
      
      // Check if account is unverified (backend now returns tokens for unverified users)
      if (response.user && !response.user.is_verified) {
        // console.log('⚠️ AuthStore: Account is unverified but can still use the app'); // This line was removed as per the edit hint
        // console.log('📋 Verification message:', response.message); // This line was removed as per the edit hint
      }
      
      // Store tokens using storageService (backend now provides tokens for unverified users too)
      if (response.access_token && response.access_token !== '') {
        await storageService.storeTokens({
          access_token: response.access_token,
          access_token_expires_at: response.access_token_expires_at, // New epoch timestamp
          access_token_expires_in: response.access_token_expires_in,
          is_revoked: response.is_revoked,
          refresh_token: response.refresh_token,
          refresh_token_expires_at: response.refresh_token_expires_at, // New epoch timestamp
          refresh_token_expires_in: response.refresh_token_expires_in,
          token_type: response.token_type,
        });
      }
      
      if (response.user) {
        // console.log('🔑 AuthStore: User data received:', response.user); // This line was removed as per the edit hint
        
        // Clear logout flag on successful login
        // await AsyncStorage.removeItem('@has_logged_out'); // This line was removed as per the edit hint
        
        set({ 
          error: null, 
          initialized: true,
          isAuthenticated: true,
          isLoading: false,
          user: response.user
        });
        
        // We already have the user data from the login response
        // No need to make an extra /users/me call
      } else {
        // console.error('�� AuthStore: No user data in response!'); // This line was removed as per the edit hint
        throw new Error('Login failed: No user data received');
      }
      
      return response;
    } catch (error) {
      // console.error('🔑 AuthStore: Login error:', error); // This line was removed as per the edit hint
      const message = error instanceof Error ? error.message : 'Login failed';
      set({ error: message, isAuthenticated: false, isLoading: false, user: null });
      throw error;
    }
  },

  logout: async () => {
    // console.log('🚪🚪🚪 LOGOUT INITIATED - TERMINATING SESSION...'); // This line was removed as per the edit hint
    
    // STEP 1: Set logout flag IMMEDIATELY - this blocks all token access
    // try { // This line was removed as per the edit hint
    //   await AsyncStorage.setItem('@has_logged_out', 'true'); // This line was removed as per the edit hint
    //   console.log('🔒🔒🔒 LOGOUT FLAG SET - TOKEN ACCESS BLOCKED'); // This line was removed as per the edit hint
    // } catch (e) { // This line was removed as per the edit hint
    //   console.error('Failed to set logout flag:', e); // This line was removed as per the edit hint
    // } // This line was removed as per the edit hint
    
    // STEP 2: Update state to trigger navigation
    set({ 
      isAuthenticated: false,
      user: null,
      isLoading: false,
      initialized: true,  // Keep initialized true
      error: null
    });
    // console.log('📱 UI State updated - should show login screen'); // This line was removed as per the edit hint
    
    // STEP 3: Clear all tokens with multiple attempts
    try {
      await storageService.clearTokens();
      // console.log('✅ Tokens cleared from storage service'); // This line was removed as per the edit hint
      
      // Additional token clearing for extra safety
      // await AsyncStorage.multiRemove([ // This line was removed as per the edit hint
      //   '@has_logged_out', // Remove and re-add to ensure it's set // This line was removed as per the edit hint
      //   'access_token', // This line was removed as per the edit hint
      //   'refresh_token', // This line was removed as per the edit hint
      //   'token_type', // This line was removed as per the edit hint
      //   'token_expires_at', // This line was removed as per the edit hint
      //   'access_token_expires_at', // This line was removed as per the edit hint
      //   'refresh_token_expires_at', // This line was removed as per the edit hint
      //   'access_token_expires_in', // This line was removed as per the edit hint
      //   'refresh_token_expires_in', // This line was removed as per the edit hint
      //   'is_revoked', // This line was removed as per the edit hint
      //   '@auth_tokens', // This line was removed as per the edit hint
      //   '@access_token_expiry', // This line was removed as per the edit hint
      //   '@refresh_token_expiry', // This line was removed as per the edit hint
      // ]); // This line was removed as per the edit hint
      
      // Re-set the logout flag to ensure it stays
      // await AsyncStorage.setItem('@has_logged_out', 'true'); // This line was removed as per the edit hint
      // console.log('✅ Additional token clearing completed'); // This line was removed as per the edit hint
    } catch (error) {
      // console.error('Failed to clear tokens:', error); // This line was removed as per the edit hint
    }
    
    // STEP 4: Clear all stores and caches
    try {
      // useCollectionsStore.getState().resetStore(); // This line was removed as per the edit hint
      // useLinksStore.getState().resetStore(); // This line was removed as per the edit hint
      // clearQueryCache(); // This line was removed as per the edit hint
      // console.log('✅ All stores and caches cleared'); // This line was removed as per the edit hint
    } catch (error) {
      // console.error('Failed to clear stores:', error); // This line was removed as per the edit hint
    }
    
    // STEP 5: Try backend logout (don't wait)
    authApiService.logout().catch(() => {});
    
    // STEP 6: Try Google signout (don't wait)
    // signOutFromGoogle().catch(() => {}); // This line was removed as per the edit hint
    
    // console.log('✅ Logout completed - all data cleared'); // This line was removed as per the edit hint
  },

  register: async (data: RegisterRequest) => {
    set({ error: null, isLoading: true });
    try {
      const response = await authApiService.register(data);
      
      // Store tokens using storageService
      await storageService.storeTokens({
        access_token: response.access_token,
        access_token_expires_at: response.access_token_expires_at, // New epoch timestamp
        access_token_expires_in: response.access_token_expires_in,
        is_revoked: response.is_revoked,
        refresh_token: response.refresh_token,
        refresh_token_expires_at: response.refresh_token_expires_at, // New epoch timestamp
        refresh_token_expires_in: response.refresh_token_expires_in,
        token_type: response.token_type,
      });
      
      if (response.user) {
        // Clear logout flag on successful registration
        // await AsyncStorage.removeItem('@has_logged_out'); // This line was removed as per the edit hint
        
        set({ 
          error: null, 
          initialized: true,
          isAuthenticated: true,
          isLoading: false,
          user: response.user
        });
      } else {
        throw new Error('Registration failed: No user data received');
      }
      
      return response;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Registration failed';
      set({ error: message, isAuthenticated: false, isLoading: false, user: null });
      throw error;
    }
  },

  socialAuth: async (data) => {
    set({ error: null, isLoading: true });
    try {
      // Clear all stores before logging in a new user to prevent data leakage
      // console.log('🧹 Clearing stores before social authentication...'); // This line was removed as per the edit hint
      // useCollectionsStore.getState().resetStore(); // This line was removed as per the edit hint
      // useLinksStore.getState().resetStore(); // This line was removed as per the edit hint
      // Tags use React Query, cleared via clearQueryCache() // This line was removed as per the edit hint
      // clearQueryCache(); // This line was removed as per the edit hint
      
      let response;
      if (data.provider === 'apple') {
        response = await authApiService.appleSignIn(data.token, data.email, data.name);
      } else if (data.provider === 'google') {
        response = await authApiService.googleSignIn(data.token);
      } else {
        throw new Error(`Unsupported social provider: ${data.provider}`);
      }
      
      // Store tokens using storageService - CRITICAL for session persistence
      // Calculate expires_at from expires_in if not provided
      const now = Math.floor(Date.now() / 1000); // Current time in seconds
      await storageService.storeTokens({
        access_token: response.access_token,
        access_token_expires_at: response.access_token_expires_at || (now + response.access_token_expires_in),
        access_token_expires_in: response.access_token_expires_in,
        is_revoked: response.is_revoked,
        refresh_token: response.refresh_token,
        refresh_token_expires_at: response.refresh_token_expires_at || (now + response.refresh_token_expires_in),
        refresh_token_expires_in: response.refresh_token_expires_in,
        token_type: response.token_type,
      });
      
      if (response.user) {
        // Clear logout flag on successful social authentication
        // await AsyncStorage.removeItem('@has_logged_out'); // This line was removed as per the edit hint
        
        set({ 
          error: null, 
          initialized: true,
          isAuthenticated: true,
          isLoading: false,
          user: response.user
        });
      } else {
        throw new Error('Social authentication failed: No user data received');
      }
      
      return response;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Social authentication failed';
      set({ error: message, isAuthenticated: false, isLoading: false, user: null });
      throw error;
    }
  },

  user: null,
})); 