import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { useAuthStore } from '@/hooks/domain/user/useAuthStore';
import { useTheme } from '@/theme';

import { Landing, SignIn, SignUp } from '@/screens';
import { TabNavigator } from './TabNavigator';

import { navigationRef as navigationReference, Paths } from './paths';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

function Application() {
  const { colors, isDark } = useTheme();
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);

  const navigationTheme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: colors.background.primary,
      border: colors.border.primary,
      card: colors.background.secondary,
      notification: colors.error,
      primary: colors.accent.primary,
      text: colors.text.primary,
    },
    dark: isDark,
  };

  return (
    <SafeAreaProvider>
      <NavigationContainer ref={navigationReference} theme={navigationTheme}>
        <Stack.Navigator 
          screenOptions={{ 
            animation: 'fade',
            animationDuration: 200,
            headerShown: false,
          }}
        >
          {isAuthenticated ? (
            <Stack.Screen 
              component={TabNavigator}
              name={Paths.Dashboard}
              options={{
                animation: 'fade',
                animationDuration: 300,
              }}
            />
          ) : (
            <>
              <Stack.Screen 
                component={Landing}
                name={Paths.Landing}
                options={{
                  animation: 'fade',
                }}
              />
              <Stack.Screen 
                component={SignIn}
                name={Paths.SignIn}
                options={{
                  animation: 'slide_from_left',
                }}
              />
              <Stack.Screen 
                component={SignUp} 
                name={Paths.SignUp}
                options={{
                  animation: 'slide_from_right',
                }}
              />
            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default Application;
