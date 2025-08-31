import type { User } from '@/hooks/domain/user/schema';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { authApiService } from '@/services/auth-api.service';
import { signInWithGoogle } from '@/services/auth/googleAuth';
import { storageService } from '@/services/storage';
import { safeErrorLog } from '@/utils/errorHandler';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Alert, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Image } from 'react-native';

import { useAuthStore } from '@/hooks/domain/user/useAuthStore';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/theme';

import { IconByVariant } from '@/components/atoms';
import { SafeScreen } from '@/components/templates';
import { Button, Container, Input, Text } from '@/components/ui';

export function SignIn() {
  const { t } = useTranslation();
  const { login } = useAuth();
  const { socialAuth } = useAuthStore();
  const { colors, layout } = useTheme();
  const navigation = useNavigation();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = React.useState(false);
  const [rememberMe, setRememberMe] = React.useState(false);
  const [showPassword, setShowPassword] = React.useState(false);
  const [authTransition, setAuthTransition] = React.useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    try {
      setIsLoading(true);
      
      // CRITICAL: Clear logout flag BEFORE login to ensure tokens can be stored
      await AsyncStorage.removeItem('@has_logged_out');
      console.log('🔓 Cleared logout flag before login attempt');
      
      console.log('🔐 Attempting login with:', { email, password: '***hidden***' });
      await login({ password, username: email });
      console.log('✅ Login successful');
    } catch (error: any) {
      safeErrorLog('Login failed', error);
      console.error('❌ Login error details:', error);
      Alert.alert('Login Failed', error?.message || 'Please check your credentials and try again');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignUp = () => {
    navigation.navigate('SignUp');
  };

  const handleGoogleSignIn = async () => {
    try {
      console.log('🔵 Starting Google Sign-In process...');
      setIsGoogleLoading(true);
      setAuthTransition(true);
      
      // CRITICAL: Clear logout flag BEFORE Google sign-in
      await AsyncStorage.removeItem('@has_logged_out');
      console.log('🔓 Cleared logout flag before Google sign-in');
      
      // Add a small delay to ensure the loading state is visible
      await new Promise(resolve => setTimeout(resolve, 300));
      
      console.log('🔵 Calling signInWithGoogle...');
      const googleResult = await signInWithGoogle();
      console.log('🔵 Google Sign-In successful, result:', { 
        email: googleResult.email, 
        hasToken: !!googleResult.token 
      });
      
      console.log('🔵 Calling auth store socialAuth...');
      await socialAuth({
        email: googleResult.email,
        name: googleResult.name,
        provider: 'google',
        token: googleResult.token,
      });
      console.log('🔵 Auth store socialAuth completed successfully');

      // Keep the loading state for a smooth transition
      await new Promise(resolve => setTimeout(resolve, 500));
      console.log('🔵 Google Sign-In process completed successfully');
      
    } catch (error) {
      console.error('🔴 Google Sign-In failed:', error);
      
      // Handle cancellation gracefully - don't show error for user cancellation
      if (error instanceof Error && error.message.includes('cancelled')) {
        console.log('ℹ️ Google Sign-In was cancelled by user');
        setAuthTransition(false);
        return;
      }
      
      // Handle other errors more gracefully
      let errorMessage = 'Something went wrong. Please try again.';
      if (error instanceof Error && error.message) {
        if (error.message.includes('network') || error.message.includes('connection')) {
          errorMessage = 'Network error. Please check your connection and try again.';
        } else if (error.message.includes('timeout')) {
          errorMessage = 'Request timed out. Please try again.';
        }
      }
      
      Alert.alert('Sign-In Issue', errorMessage);
      setAuthTransition(false);
    } finally {
      setIsGoogleLoading(false);
    }
  };



  // Render loading overlay during auth transition
  if (authTransition) {
    return (
      <SafeScreen>
        <View style={[styles.loadingOverlay, { backgroundColor: colors.background.primary }]}>
          <View style={styles.loadingContent}>
            <ActivityIndicator 
              color={colors.accent.primary} 
              size="large"
              style={styles.loadingSpinner}
            />
            <Text style={[styles.loadingText, { color: colors.text.primary }]}>
              Signing you in...
            </Text>
          </View>
        </View>
      </SafeScreen>
    );
  }

  return (
    <SafeScreen>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        style={[styles.container, { backgroundColor: colors.background.primary }]}
      >
        <View style={styles.content}>
          {/* Logo */}
          <View style={styles.logoContainer}>
            <Text style={[styles.logo, { color: '#c09b33', fontSize: 48 }]}>🐝</Text>
          </View>

          {/* Title */}
          <Text style={[styles.title, { color: '#63512b' }]}>
            Welcome back!
          </Text>
          <Text style={[styles.subtitle, { color: '#8d887e' }]}>
            Sign in to continue
          </Text>

          {/* Form */}
          <View style={styles.form}>
            {/* Email */}
            <View style={styles.fieldContainer}>
              <Text style={[styles.label, { color: '#63512b' }]}>Email Address</Text>
              <View style={styles.inputContainer}>
                <IconByVariant color="#8d887e" name="mail" size={20} style={styles.inputIcon} />
                <Input
                  autoCapitalize="none"
                  keyboardType="email-address"
                  onChangeText={setEmail}
                  placeholder="Enter your email"
                  placeholderTextColor="#8d887e"
                  style={[styles.textInput, { 
                    backgroundColor: '#ffffff',
                    borderColor: '#b7c4c9',
                    color: '#63512b'
                  }]}
                  value={email}
                />
              </View>
            </View>

            {/* Password */}
            <View style={styles.fieldContainer}>
              <Text style={[styles.label, { color: '#63512b' }]}>Password</Text>
              <View style={styles.inputContainer}>
                <IconByVariant color="#8d887e" name="lock" size={20} style={styles.inputIcon} />
                <Input
                  autoCapitalize="none"
                  autoCorrect={false}
                  onChangeText={setPassword}
                  placeholder="Enter your password"
                  placeholderTextColor="#8d887e"
                  secureTextEntry={!showPassword}
                  style={[styles.textInput, { 
                    backgroundColor: '#ffffff',
                    borderColor: '#b7c4c9',
                    color: '#63512b'
                  }]}
                  value={password}
                />
                <TouchableOpacity 
                  onPress={() => { setShowPassword(!showPassword); }}
                  style={styles.eyeIcon}
                >
                  <IconByVariant color="#8d887e" name="eye" size={20} />
                </TouchableOpacity>
              </View>
            </View>

            {/* Remember Me & Forgot Password */}
            <View style={styles.optionsRow}>
              <TouchableOpacity 
                onPress={() => { setRememberMe(!rememberMe); }}
                style={styles.checkboxRow}
              >
                <View style={[
                  styles.checkbox,
                  { borderColor: '#b7c4c9' },
                  rememberMe && { backgroundColor: '#c09b33', borderColor: '#c09b33' }
                ]}>
                  {rememberMe ? <IconByVariant color="#ffffff" name="check" size={12} /> : null}
                </View>
                <Text style={[styles.checkboxLabel, { color: '#63512b' }]}>
                  Remember me
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity>
                <Text style={[styles.forgotLink, { color: '#c09b33' }]}>
                  Forgot password?
                </Text>
              </TouchableOpacity>
            </View>

            {/* Sign In Button */}
            <TouchableOpacity
              disabled={isLoading}
              onPress={handleLogin}
              style={[
                styles.signInButton,
                { backgroundColor: '#c09b33' },
                isLoading && { opacity: 0.7 }
              ]}
            >
              {isLoading ? (
                <ActivityIndicator color="#ffffff" size="small" />
              ) : (
                <Text style={[styles.signInButtonText, { color: '#ffffff' }]}>
                  Sign In
                </Text>
              )}
            </TouchableOpacity>

            {/* Divider */}
            <View style={styles.divider}>
              <View style={[styles.dividerLine, { backgroundColor: '#b7c4c9' }]} />
              <Text style={[styles.dividerText, { color: '#63512b' }]}>Or continue with</Text>
              <View style={[styles.dividerLine, { backgroundColor: '#b7c4c9' }]} />
            </View>

            {/* Social Buttons */}
            <TouchableOpacity
              disabled={isGoogleLoading}
              onPress={handleGoogleSignIn}
              style={[styles.socialButton, { 
                backgroundColor: '#ffffff',
                borderColor: '#b7c4c9',
                marginBottom: 12
              }]}
            >
              {isGoogleLoading ? (
                <ActivityIndicator color="#4285F4" size="small" />
              ) : (
                <>
                  <IconByVariant name="google" size={20} />
                  <Text style={[styles.socialButtonText, { color: '#63512b' }]}>
                    Google
                  </Text>
                </>
              )}
            </TouchableOpacity>



            {/* Sign Up Link */}
            <View style={styles.signUpRow}>
              <Text style={[styles.signUpText, { color: '#8d887e' }]}>
                Don't have an account?{' '}
              </Text>
              <TouchableOpacity onPress={handleSignUp}>
                <Text style={[styles.signUpLink, { color: '#c09b33' }]}>
                  Sign up
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  checkbox: {
    alignItems: 'center',
    borderRadius: 4,
    borderWidth: 2,
    height: 20,
    justifyContent: 'center',
    marginRight: 8,
    width: 20,
  },
  checkboxLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  checkboxRow: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  container: {
    flex: 1,
  },
  content: {
    alignSelf: 'center',
    maxWidth: 400,
    width: '100%',
  },
  divider: {
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    fontSize: 14,
    fontWeight: '500',
    paddingHorizontal: 16,
  },
  eyeIcon: {
    position: 'absolute',
    right: 16,
    top: 14,
    zIndex: 1,
  },
  fieldContainer: {
    marginBottom: 16,
  },
  forgotLink: {
    fontSize: 14,
    fontWeight: '600',
  },
  form: {
    width: '100%',
  },
  inputContainer: {
    position: 'relative',
  },
  inputIcon: {
    left: 16,
    position: 'absolute',
    top: 14,
    zIndex: 1,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  loadingContent: {
    alignItems: 'center',
  },
  loadingOverlay: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  loadingSpinner: {
    marginBottom: 16,
  },
  loadingText: {
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
  logo: {
    fontSize: 48,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 56,
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    paddingVertical: 8,
    minHeight: 64,
  },
  logoWrapper: {
    alignItems: 'center',
    borderRadius: 16,
    height: 64,
    justifyContent: 'center',
    width: 64,
  },
  optionsRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  signInButton: {
    alignItems: 'center',
    borderRadius: 12,
    height: 48,
    justifyContent: 'center',
    marginBottom: 20,
  },
  signInButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  signUpLink: {
    fontSize: 14,
    fontWeight: '600',
  },
  signUpRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    paddingBottom: 20,
  },
  signUpText: {
    fontSize: 14,
  },
  socialButton: {
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 8,
    height: 48,
    justifyContent: 'center',
    marginBottom: 24,
  },
  socialButtonText: {
    fontSize: 16,
    fontWeight: '500',
  },
  statusBar: {
    alignItems: 'center',
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 24,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  statusDot: {
    borderRadius: 4,
    height: 8,
    marginRight: 8,
    width: 8,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '500',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
  },
  textInput: {
    borderRadius: 12,
    borderWidth: 1,
    fontSize: 16,
    height: 48,
    paddingLeft: 48,
    paddingRight: 48,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 6,
    textAlign: 'center',
  },
});