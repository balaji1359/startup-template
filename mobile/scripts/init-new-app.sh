#!/bin/bash

# Android App Initialization Script
# This script replaces app identifiers, names, and Firebase configurations for a new app

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Default values (current app)
OLD_BUNDLE_ID="beekeeper.starter"
OLD_APP_NAME="beekeeper_mobile"
OLD_DISPLAY_NAME="Beekeeper"
OLD_PACKAGE_PATH="com/beekeeper/starter"

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Function to show usage
show_usage() {
    echo "Usage: $0 [OPTIONS]"
    echo ""
    echo "Options:"
    echo "  -b, --bundle-id        New bundle ID (e.g., com.newcompany.newapp)"
    echo "  -n, --app-name         New app name (e.g., newapp_mobile)"  
    echo "  -d, --display-name     New display name (e.g., NewApp)"
    echo "  -g, --google-services  Path to new google-services.json file"
    echo "  -h, --help             Show this help message"
    echo ""
    echo "Example:"
    echo "  $0 -b com.mycompany.myapp -n myapp_mobile -d 'My App' -g /path/to/google-services.json"
    echo ""
    echo "Current app configuration:"
    echo "  Bundle ID: $OLD_BUNDLE_ID"
    echo "  App Name: $OLD_APP_NAME"
    echo "  Display Name: $OLD_DISPLAY_NAME"
}

# Parse command line arguments
NEW_BUNDLE_ID=""
NEW_APP_NAME=""
NEW_DISPLAY_NAME=""
GOOGLE_SERVICES_PATH=""

while [[ $# -gt 0 ]]; do
    case $1 in
        -b|--bundle-id)
            NEW_BUNDLE_ID="$2"
            shift 2
            ;;
        -n|--app-name)
            NEW_APP_NAME="$2"
            shift 2
            ;;
        -d|--display-name)
            NEW_DISPLAY_NAME="$2"
            shift 2
            ;;
        -g|--google-services)
            GOOGLE_SERVICES_PATH="$2"
            shift 2
            ;;
        -h|--help)
            show_usage
            exit 0
            ;;
        *)
            print_error "Unknown option: $1"
            show_usage
            exit 1
            ;;
    esac
done

# Validate required parameters
if [[ -z "$NEW_BUNDLE_ID" || -z "$NEW_APP_NAME" || -z "$NEW_DISPLAY_NAME" ]]; then
    print_error "Missing required parameters!"
    show_usage
    exit 1
fi

# Validate bundle ID format
if [[ ! "$NEW_BUNDLE_ID" =~ ^[a-zA-Z][a-zA-Z0-9]*(\.[a-zA-Z][a-zA-Z0-9]*){2,}$ ]]; then
    print_error "Invalid bundle ID format. Use format like: com.company.appname"
    exit 1
fi

# Check if we're in the mobile directory
if [[ ! -f "package.json" || ! -d "android" ]]; then
    print_error "Please run this script from the mobile app root directory"
    exit 1
fi

# Create new package path
NEW_PACKAGE_PATH=$(echo "$NEW_BUNDLE_ID" | tr '.' '/')

print_status "Starting app initialization..."
print_status "Old Bundle ID: $OLD_BUNDLE_ID"
print_status "New Bundle ID: $NEW_BUNDLE_ID"
print_status "Old App Name: $OLD_APP_NAME"
print_status "New App Name: $NEW_APP_NAME"
print_status "Old Display Name: $OLD_DISPLAY_NAME"
print_status "New Display Name: $NEW_DISPLAY_NAME"

# Backup original files
print_status "Creating backup..."
mkdir -p .backup/$(date +%Y%m%d_%H%M%S)
BACKUP_DIR=".backup/$(date +%Y%m%d_%H%M%S)"
cp -r android "$BACKUP_DIR/"
cp package.json "$BACKUP_DIR/"
cp app.json "$BACKUP_DIR/"

# 1. Update package.json
print_status "Updating package.json..."
sed -i.bak "s/\"name\": \"$OLD_APP_NAME\"/\"name\": \"$NEW_APP_NAME\"/" package.json
rm package.json.bak

# 2. Update app.json
print_status "Updating app.json..."
sed -i.bak "s/\"name\": \"$OLD_DISPLAY_NAME\"/\"name\": \"$NEW_DISPLAY_NAME\"/" app.json
sed -i.bak "s/\"displayName\": \"$OLD_DISPLAY_NAME\"/\"displayName\": \"$NEW_DISPLAY_NAME\"/" app.json
rm app.json.bak

# 3. Update Android Manifest
print_status "Updating Android Manifest..."
sed -i.bak "s/package=\"$OLD_BUNDLE_ID\"/package=\"$NEW_BUNDLE_ID\"/" android/app/src/main/AndroidManifest.xml
rm android/app/src/main/AndroidManifest.xml.bak

# 4. Update build.gradle (app level)
print_status "Updating app build.gradle..."
sed -i.bak "s/applicationId \"$OLD_BUNDLE_ID\"/applicationId \"$NEW_BUNDLE_ID\"/" android/app/build.gradle
rm android/app/build.gradle.bak

# 5. Create new package directory structure
print_status "Creating new package directory structure..."
OLD_PACKAGE_DIR="android/app/src/main/java/$OLD_PACKAGE_PATH"
NEW_PACKAGE_DIR="android/app/src/main/java/$NEW_PACKAGE_PATH"

# Create new directory structure
mkdir -p "$NEW_PACKAGE_DIR"

# 6. Update and move Java/Kotlin files
print_status "Updating Java/Kotlin files..."

# Find all Java/Kotlin files in the old package directory
find "$OLD_PACKAGE_DIR" -name "*.java" -o -name "*.kt" | while read -r file; do
    filename=$(basename "$file")
    new_file="$NEW_PACKAGE_DIR/$filename"
    
    # Update package declaration in file
    sed "s/package $OLD_BUNDLE_ID;/package $NEW_BUNDLE_ID;/" "$file" | \
    sed "s/package $OLD_BUNDLE_ID/package $NEW_BUNDLE_ID/" > "$new_file"
    
    print_status "Updated and moved: $filename"
done

# 7. Remove old package directory
print_status "Removing old package directory..."
rm -rf "$OLD_PACKAGE_DIR"

# Clean up empty directories
find android/app/src/main/java -type d -empty -delete 2>/dev/null || true

# 8. Update strings.xml
print_status "Updating app name in strings.xml..."
if [[ -f "android/app/src/main/res/values/strings.xml" ]]; then
    sed -i.bak "s/<string name=\"app_name\">$OLD_DISPLAY_NAME<\/string>/<string name=\"app_name\">$NEW_DISPLAY_NAME<\/string>/" android/app/src/main/res/values/strings.xml
    rm android/app/src/main/res/values/strings.xml.bak
fi

# 9. Update storage.ts (if it contains old app name)
if [[ -f "src/services/storage.ts" ]]; then
    print_status "Updating storage.ts..."
    sed -i.bak "s/$OLD_APP_NAME/$NEW_APP_NAME/g" src/services/storage.ts
    rm src/services/storage.ts.bak
fi

# 10. Replace Google Services JSON
if [[ -n "$GOOGLE_SERVICES_PATH" ]]; then
    if [[ -f "$GOOGLE_SERVICES_PATH" ]]; then
        print_status "Replacing google-services.json..."
        cp "$GOOGLE_SERVICES_PATH" android/app/google-services.json
        print_success "Google services file updated"
    else
        print_warning "Google services file not found at: $GOOGLE_SERVICES_PATH"
    fi
else
    print_warning "No Google services file provided. You'll need to update android/app/google-services.json manually"
fi

# 11. Clean build cache
print_status "Cleaning build cache..."
rm -rf android/app/build/
rm -rf android/build/
rm -rf node_modules/.cache/ 2>/dev/null || true

# 12. Update any remaining references in gradle files
print_status "Updating remaining references..."

# Update settings.gradle if it has app name references
if [[ -f "android/settings.gradle" ]]; then
    sed -i.bak "s/$OLD_APP_NAME/$NEW_APP_NAME/g" android/settings.gradle 2>/dev/null || true
    rm -f android/settings.gradle.bak
fi

# 13. Generate summary
print_success "App initialization completed!"
echo ""
echo "=== SUMMARY ==="
echo "Bundle ID: $OLD_BUNDLE_ID → $NEW_BUNDLE_ID"
echo "App Name: $OLD_APP_NAME → $NEW_APP_NAME"  
echo "Display Name: $OLD_DISPLAY_NAME → $NEW_DISPLAY_NAME"
echo "Package Path: $OLD_PACKAGE_PATH → $NEW_PACKAGE_PATH"
echo ""

# 14. Next steps
print_status "Next steps:"
echo "1. Update your Firebase project configuration"
echo "2. Update any API endpoints or configurations"
echo "3. Clean and rebuild: npm run android"
echo "4. Test the app thoroughly"
echo "5. Update any CI/CD configurations"
echo ""

print_status "Files backed up to: $BACKUP_DIR"
print_success "Ready to build your new app!"

# Optional: Show what to do next
echo ""
echo "To build and run your new app:"
echo "  npm install --legacy-peer-deps"
echo "  npm run android"