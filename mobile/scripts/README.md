# App Initialization Scripts

This directory contains scripts to initialize a new Android app from the existing Beekeeper codebase.

## Quick Start

```bash
# Navigate to mobile app root directory
cd /path/to/your/mobile/app

# Run the initialization script
./scripts/init-new-app.sh \
  --bundle-id com.mycompany.myapp \
  --app-name myapp_mobile \
  --display-name "My App" \
  --google-services /path/to/google-services.json
```

## Files Modified

The script will automatically update:

### Core App Files
- `package.json` - App name
- `app.json` - Display name
- `android/app/src/main/AndroidManifest.xml` - Bundle ID
- `android/app/build.gradle` - Application ID
- `android/app/src/main/res/values/strings.xml` - App name

### Java/Kotlin Files
- `android/app/src/main/java/com/*/MainActivity.kt` - Package declaration
- `android/app/src/main/java/com/*/MainApplication.kt` - Package declaration
- Creates new package directory structure
- Removes old package directories

### Configuration Files
- `src/services/storage.ts` - App name references
- `android/app/google-services.json` - Firebase configuration (if provided)
- `android/settings.gradle` - Any app name references

## Usage Examples

### Basic Usage
```bash
./scripts/init-new-app.sh \
  -b com.acme.todoapp \
  -n todoapp_mobile \
  -d "Todo App"
```

### With Google Services
```bash
./scripts/init-new-app.sh \
  -b com.startup.socialapp \
  -n socialapp_mobile \
  -d "Social App" \
  -g ./new-google-services.json
```

## Options

| Option | Short | Description | Required |
|--------|-------|-------------|----------|
| `--bundle-id` | `-b` | New bundle identifier (e.g., com.company.app) | ✅ |
| `--app-name` | `-n` | New app name for package.json (e.g., myapp_mobile) | ✅ |
| `--display-name` | `-d` | New display name (e.g., "My App") | ✅ |
| `--google-services` | `-g` | Path to new google-services.json | ❌ |
| `--help` | `-h` | Show help message | ❌ |

## What Happens

1. **Backup Creation** - Original files backed up to `.backup/YYYYMMDD_HHMMSS/`
2. **File Updates** - All references to old identifiers replaced
3. **Package Structure** - Java package directories restructured
4. **Build Cache Cleanup** - Android build cache cleared
5. **Summary Report** - Shows all changes made

## After Running

1. Install dependencies: `npm install --legacy-peer-deps`
2. Clean build: `npm run android`
3. Test the app thoroughly
4. Update any additional configurations (API endpoints, etc.)

## Bundle ID Format

Bundle IDs must follow the pattern: `com.company.appname`
- Must start with a letter
- Can contain letters and numbers
- Must have at least 3 parts separated by dots
- Example: ✅ `com.mycompany.myapp` ❌ `myapp`

## Firebase Setup

If you provide a Google Services file:
- The script replaces `android/app/google-services.json`
- Make sure the bundle ID in the JSON matches your new bundle ID
- Update Firebase project settings to match new package name

## Troubleshooting

### Common Issues

1. **"Invalid bundle ID format"**
   - Ensure format is like: `com.company.appname`

2. **"Please run from mobile app root directory"**
   - Make sure you're in the directory with `package.json` and `android/` folder

3. **Build failures after initialization**
   - Run `npm run clean:build` to clear all caches
   - Delete `node_modules` and run `npm install --legacy-peer-deps`

### Recovery

If something goes wrong:
- Restore from backup: `cp -r .backup/YYYYMMDD_HHMMSS/* ./`
- Or use git to revert changes: `git checkout .`

## Files Backed Up

The script automatically backs up:
- Complete `android/` directory
- `package.json`
- `app.json`

Backups are stored in `.backup/YYYYMMDD_HHMMSS/`