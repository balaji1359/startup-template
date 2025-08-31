# BeeKeeper Mobile App

A simplified React Native mobile app for BeeKeeper - Your Link Hive Management.

## Features

- **Authentication**: Sign Up, Sign In, and Sign Out
- **Dashboard**: Simple dashboard with user info and mock data
- **Clean Architecture**: Simplified structure matching the web frontend

## Screens

- `Landing`: Welcome screen
- `Login`: User authentication
- `Register`: User registration  
- `Dashboard`: Main app screen with mock data

## Setup

1. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

2. Run the app:
   ```bash
   # iOS
   npm run ios
   
   # Android
   npm run android
   ```

## API Configuration

The app is configured to work with the BeeKeeper backend:
- Development: `http://localhost:8000/api/v1`
- Production: `https://api.beekeeper.ai/api/v1`

## Structure

- `/src/screens`: App screens (Landing, Login, Register, Dashboard)
- `/src/services`: API services for authentication
- `/src/navigation`: Navigation configuration
- `/src/hooks`: Custom hooks including auth store
- `/src/components`: Reusable UI components
