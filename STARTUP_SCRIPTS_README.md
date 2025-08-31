# 🚀 BeeKeeper Startup Scripts

*Launch your complete startup platform in minutes with these automated setup scripts*

---

## 🎯 What You Get

**Complete 3-Tier Startup Platform:**
- **Backend API** - FastAPI + PostgreSQL + Authentication
- **Web Application** - Next.js 15 + Firebase + Beautiful UI
- **Mobile Application** - React Native + Cross-platform + Native performance

**Total Setup Time: 10 minutes**
**Total Cost: $0**
**Result: Production-ready startup system**

---

## 📁 Script Locations

```
user-auth/
├── start_all.sh           # Master script - launches all tiers
├── backend/
│   └── start_backend.sh   # Backend API setup & launch
├── web/
│   └── start_web.sh       # Web app setup & launch
└── mobile/
    └── start_mobile.sh    # Mobile app setup & launch
```

---

## 🚀 Quick Start

### Option 1: Launch Everything at Once (Recommended)

```bash
# From the root directory
./start_all.sh

# Choose option 4: "Start ALL services"
```

This will:
1. ✅ Start Backend API on port 8000
2. ✅ Start Web App on port 3000  
3. ✅ Launch Mobile App simulator/emulator
4. ✅ Show you all the URLs and PIDs

### Option 2: Launch Individual Tiers

```bash
# Backend only
cd backend
./start_backend.sh

# Web app only  
cd web
./start_web.sh

# Mobile app only
cd mobile
./start_mobile.sh
```

---

## 📋 What Each Script Does

### 🎯 `start_backend.sh`
- ✅ Checks Python 3.9+ installation
- ✅ Installs uv package manager
- ✅ Creates virtual environment
- ✅ Installs dependencies
- ✅ Sets up .env file
- ✅ Runs database migrations
- ✅ Starts FastAPI server
- ✅ Opens API documentation

### 🌐 `start_web.sh`
- ✅ Checks Node.js 18+ installation
- ✅ Creates .env.local file
- ✅ Installs npm dependencies
- ✅ Builds Next.js application
- ✅ Starts development server
- ✅ Opens web application

### 📱 `start_mobile.sh`
- ✅ Checks Node.js installation
- ✅ Initializes new mobile app
- ✅ Installs dependencies
- ✅ Checks platform requirements (iOS/Android)
- ✅ Installs platform-specific dependencies
- ✅ Launches simulator/emulator

---

## 🔧 Prerequisites

### For Backend
- **Python 3.9+**
- **PostgreSQL 12+** (or Supabase)
- **uv package manager** (auto-installed)

### For Web App
- **Node.js 18+**
- **npm** (comes with Node.js)
- **Firebase project** (for authentication)

### For Mobile App
- **Node.js 18+**
- **npm**
- **iOS**: Xcode (macOS only)
- **Android**: Android Studio + SDK

---

## 🚀 Usage Examples

### Example 1: First Time Setup
```bash
# Clone the repository
git clone https://github.com/yourusername/user-auth
cd user-auth

# Launch everything
./start_all.sh

# Choose option 4: "Start ALL services"
```

### Example 2: Development Workflow
```bash
# Start backend for API development
cd backend
./start_backend.sh

# In another terminal, start web app
cd web  
./start_web.sh

# In another terminal, start mobile app
cd mobile
./start_mobile.sh
```

### Example 3: Check Status
```bash
./start_all.sh

# Choose option 5: "Check service status"
```

---

## 🔍 What You'll See

### Backend (Port 8000)
- **API Documentation**: http://localhost:8000/api/docs
- **Health Check**: http://localhost:8000/api/v1/health
- **Interactive API explorer** with Swagger UI

### Web App (Port 3000)
- **Landing Page**: http://localhost:3000
- **Sign Up/Login**: http://localhost:3000/signup
- **Dashboard**: http://localhost:3000/dashboard
- **Beautiful UI** with dark/light themes

### Mobile App
- **iOS Simulator** (macOS only)
- **Android Emulator**
- **Physical device** support
- **Native performance** and animations

---

## 🛠️ Troubleshooting

### Port Already in Use
```bash
# Check what's using the port
lsof -i :8000  # Backend
lsof -i :3000  # Web app

# Kill the process
kill -9 <PID>
```

### Database Connection Issues
```bash
# Check PostgreSQL is running
brew services list | grep postgresql

# Start PostgreSQL
brew services start postgresql
```

### Mobile App Issues
```bash
# iOS: Check Xcode installation
xcode-select --install

# Android: Check Android Studio
# Install from: https://developer.android.com/studio
```

---

## 📱 Mobile App Customization

### Change App Details
```bash
cd mobile
./start_mobile.sh

# The script will prompt you for:
# - Bundle ID (e.g., com.yourcompany.yourapp)
# - App Name (e.g., yourapp_mobile)  
# - Display Name (e.g., "Your App")
```

### Platform-Specific Setup
- **iOS**: Automatically installs CocoaPods
- **Android**: Checks for Android SDK
- **Cross-platform**: Works on both simultaneously

---

## 🚀 Production Deployment

### Backend
```bash
# Build Docker image
docker build -t beekeeper-backend .

# Run in production
docker run -p 8000:8000 beekeeper-backend
```

### Web App
```bash
# Build for production
npm run build

# Deploy to Vercel
vercel --prod
```

### Mobile App
```bash
# iOS App Store
cd ios
xcodebuild -workspace YourApp.xcworkspace -scheme YourApp archive

# Google Play Store
cd android
./gradlew bundleRelease
```

---

## 💡 Pro Tips

1. **Use the master script** (`start_all.sh`) for first-time setup
2. **Individual scripts** for development work
3. **Check service status** before starting new services
4. **Keep logs open** in separate terminals for debugging
5. **Use different ports** if you have conflicts

---

## 🎯 Next Steps

After running the scripts:

1. **Customize branding** - Colors, logos, app names
2. **Add your features** - Business logic, pages, components
3. **Connect databases** - Update environment variables
4. **Deploy to production** - Use the deployment guides
5. **Scale your startup** - Add more users, features, integrations

---

## 🆘 Need Help?

- 📖 Check the troubleshooting section above
- 🐛 Open an issue on GitHub
- 💬 Contact the development team
- 📚 Read the full documentation

---

**🚀 Ready to launch your startup?**

```bash
./start_all.sh
```

**Choose option 4 and watch your complete platform come to life in minutes!**

---

*Built with ❤️ using FastAPI, Next.js, and React Native*
