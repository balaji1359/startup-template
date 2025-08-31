import 'react-native-gesture-handler';

import { setupErrorHandling } from '@/utils/errorHandler';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import i18n from 'i18next';
import React, { useEffect, useState } from 'react';
import { I18nextProvider } from 'react-i18next';
import { ActivityIndicator, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { enableScreens } from 'react-native-screens';
import Toast from 'react-native-toast-message';

import { useAuthStore } from '@/hooks/domain/user/useAuthStore';
import ApplicationNavigator from '@/navigation/Application';
import { navigationRef } from '@/navigation/paths';
import { ThemeProvider } from '@/theme';
import { initializeI18n } from '@/translations';

import { ErrorBoundary } from '@/components/organisms';

// Enable Reanimated layout animations
import { UIManager } from 'react-native';
if (UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

// Set up error handling
setupErrorHandling();

// Enable screens optimization
enableScreens();

// Create query client with optimized config for faster startup
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      gcTime: 30 * 60 * 1000, // 30 minutes - keep data longer
      placeholderData: (previousData: unknown) => previousData || [],
      retry: 1, // Reduce retries for faster failure handling
      select: (data) => data || [],
      staleTime: 5 * 60 * 1000, // 5 minutes
      // Enable background refetch for better UX
      refetchOnMount: 'always',
      refetchOnWindowFocus: false,
    },
  },
});

// Component that uses QueryClient hooks - must be inside QueryClientProvider
function App() {
  const [isI18nInitialized, setIsI18nInitialized] = useState(false);

  useEffect(() => {
    // Initialize i18n in background, don't block UI
    setIsI18nInitialized(true); // Show UI immediately
    
    // Initialize i18n asynchronously
    initializeI18n().catch(error => {
      console.error('Failed to initialize i18n:', error);
      // Translations might not work but app will still function
    });
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ErrorBoundary>
        <ThemeProvider>
          <QueryClientProvider client={queryClient}>
            <I18nextProvider i18n={i18n}>
              <ApplicationNavigator />
              <Toast />
            </I18nextProvider>
          </QueryClientProvider>
        </ThemeProvider>
      </ErrorBoundary>
    </GestureHandlerRootView>
  );
}

export default App;
