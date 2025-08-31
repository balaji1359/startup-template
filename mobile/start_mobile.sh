#!/bin/bash

# BeeKeeper Mobile App Startup Script
# This script sets up and runs the React Native mobile app

set -e  # Exit on any error

echo "📱 Starting BeeKeeper Mobile App Setup..."
echo "========================================"

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: Please run this script from the mobile directory"
    echo "   cd user-auth/mobile"
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Error: Node.js is required but not installed"
    echo "   Please install Node.js 18+ and try again"
    echo "   https://nodejs.org/"
    exit 1
fi

NODE_VERSION=$(node --version)
echo "✅ Node.js $NODE_VERSION detected"

# Check if npm is available
if ! command -v npm &> /dev/null; then
    echo "❌ Error: npm is required but not installed"
    echo "   Please install npm and try again"
    exit 1
fi

# Check if React Native CLI is installed
if ! command -v npx &> /dev/null; then
    echo "❌ Error: npx is required but not installed"
    echo "   Please install npx and try again"
    exit 1
fi

# Check if app has been initialized
if [ ! -f "app.json" ] || ! grep -q "BeeKeeper" app.json; then
    echo "📝 Initializing new mobile app..."
    echo ""
    echo "Please provide the following information:"
    echo ""
    
    read -p "Bundle ID (e.g., com.yourcompany.yourapp): " BUNDLE_ID
    read -p "App Name (e.g., yourapp_mobile): " APP_NAME
    read -p "Display Name (e.g., Your App): " DISPLAY_NAME
    
    if [ -z "$BUNDLE_ID" ] || [ -z "$APP_NAME" ] || [ -z "$DISPLAY_NAME" ]; then
        echo "❌ Error: All fields are required"
        exit 1
    fi
    
    echo ""
    echo "🚀 Initializing app with:"
    echo "   Bundle ID: $BUNDLE_ID"
    echo "   App Name: $APP_NAME"
    echo "   Display Name: $DISPLAY_NAME"
    echo ""
    
    # Run the initialization script
    if [ -f "scripts/init-new-app.sh" ]; then
        chmod +x scripts/init-new-app.sh
        ./scripts/init-new-app.sh \
            --bundle-id "$BUNDLE_ID" \
            --app-name "$APP_NAME" \
            --display-name "$DISPLAY_NAME"
        echo "✅ App initialization completed"
    else
        echo "❌ Error: init-new-app.sh script not found"
        exit 1
    fi
else
    echo "✅ App already initialized"
fi

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo "✅ Dependencies installed"
else
    echo "✅ Dependencies already installed"
fi

# Check if Metro bundler is available
if ! npx react-native --version &> /dev/null; then
    echo "📦 Installing React Native CLI..."
    npm install -g @react-native-community/cli
    echo "✅ React Native CLI installed"
fi

# Check platform-specific requirements
echo "🔍 Checking platform requirements..."

# Check iOS requirements (macOS only)
if [[ "$OSTYPE" == "darwin"* ]]; then
    echo "🍎 macOS detected - checking iOS requirements..."
    
    if ! command -v xcodebuild &> /dev/null; then
        echo "⚠️  Warning: Xcode not found. iOS development will not work."
        echo "   Please install Xcode from the App Store"
    else
        echo "✅ Xcode found"
    fi
    
    if ! command -v pod &> /dev/null; then
        echo "📦 Installing CocoaPods..."
        sudo gem install cocoapods
        echo "✅ CocoaPods installed"
    else
        echo "✅ CocoaPods found"
    fi
    
    # Install iOS dependencies
    if [ -d "ios" ]; then
        echo "📱 Installing iOS dependencies..."
        cd ios && pod install && cd ..
        echo "✅ iOS dependencies installed"
    fi
else
    echo "⚠️  macOS not detected - iOS development not available"
fi

# Check Android requirements
if command -v adb &> /dev/null; then
    echo "🤖 Android SDK found"
else
    echo "⚠️  Warning: Android SDK not found. Android development may not work."
    echo "   Please install Android Studio and Android SDK"
fi

# Start the app
echo ""
echo "🎉 Mobile app setup complete!"
echo "========================================"
echo "📱 Choose your platform:"
echo ""
echo "1. iOS Simulator (macOS only)"
echo "2. Android Emulator"
echo "3. Physical Device"
echo "4. Exit"
echo ""
read -p "Enter your choice (1-4): " choice

case $choice in
    1)
        if [[ "$OSTYPE" == "darwin"* ]]; then
            echo "🚀 Starting iOS Simulator..."
            npx react-native run-ios
        else
            echo "❌ iOS development is only available on macOS"
        fi
        ;;
    2)
        echo "🚀 Starting Android Emulator..."
        npx react-native run-android
        ;;
    3)
        echo "📱 Please connect your device and enable USB debugging"
        echo "🚀 Starting on physical device..."
        npx react-native run-android
        ;;
    4)
        echo "👋 Setup complete! Run 'npx react-native run-ios' or 'npx react-native run-android' when ready"
        ;;
    *)
        echo "❌ Invalid choice. Please run the script again."
        ;;
esac
