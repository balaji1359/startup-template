#!/bin/bash

# BeeKeeper Complete Startup Script
# This script launches all three tiers: Backend, Web, and Mobile

set -e  # Exit on any error

echo "🚀 BeeKeeper Complete Startup System"
echo "===================================="
echo ""
echo "This script will help you launch all three tiers of your startup:"
echo "1. 🎯 Backend API (FastAPI + PostgreSQL)"
echo "2. 🌐 Web Application (Next.js + Firebase)"
echo "3. 📱 Mobile Application (React Native)"
echo ""

# Function to check if a port is in use
check_port() {
    local port=$1
    if lsof -Pi :$port -sTCP:LISTEN -t >/dev/null ; then
        return 0  # Port is in use
    else
        return 1  # Port is free
    fi
}

# Function to start backend
start_backend() {
    echo "🎯 Starting Backend API..."
    echo "   Port: 8000"
    echo "   API Docs: http://localhost:8000/api/docs"
    echo ""
    
    if check_port 8000; then
        echo "⚠️  Port 8000 is already in use"
        echo "   Backend may already be running"
    fi
    
    cd backend
    ./start_backend.sh
}

# Function to start web frontend
start_web() {
    echo "🌐 Starting Web Application..."
    echo "   Port: 3000"
    echo "   Web App: http://localhost:3000"
    echo ""
    
    if check_port 3000; then
        echo "⚠️  Port 3000 is already in use"
        echo "   Web app may already be running"
    fi
    
    cd web
    ./start_web.sh
}

# Function to start mobile app
start_mobile() {
    echo "📱 Starting Mobile Application..."
    echo "   This will open iOS Simulator or Android Emulator"
    echo ""
    
    cd mobile
    ./start_mobile.sh
}

# Function to start all services
start_all() {
    echo "🚀 Starting all services..."
    echo ""
    
    # Start backend in background
    echo "🎯 Starting Backend API in background..."
    cd backend
    nohup ./start_backend.sh > ../backend.log 2>&1 &
    BACKEND_PID=$!
    echo "   Backend started with PID: $BACKEND_PID"
    cd ..
    
    # Wait a bit for backend to start
    echo "   Waiting for backend to initialize..."
    sleep 5
    
    # Start web frontend in background
    echo "🌐 Starting Web Application in background..."
    cd frontend
    nohup ./start_web.sh > ../web.log 2>&1 &
    WEB_PID=$!
    echo "   Web app started with PID: $WEB_PID"
    cd ..
    
    # Wait a bit for web to start
    echo "   Waiting for web app to initialize..."
    sleep 5
    
    # Start mobile app
    echo "📱 Starting Mobile Application..."
    cd mobile
    ./start_mobile.sh
    cd ..
    
    echo ""
    echo "🎉 All services started!"
    echo "===================================="
    echo "🎯 Backend API: http://localhost:8000/api/docs (PID: $BACKEND_PID)"
    echo "🌐 Web App: http://localhost:3000 (PID: $WEB_PID)"
    echo "📱 Mobile: Check your simulator/emulator"
    echo ""
    echo "📋 Logs:"
    echo "   Backend: tail -f backend.log"
    echo "   Web: tail -f web.log"
    echo ""
    echo "🛑 To stop all services:"
    echo "   kill $BACKEND_PID $WEB_PID"
}

# Main menu
echo "Choose an option:"
echo ""
echo "1. 🎯 Start Backend API only"
echo "2. 🌐 Start Web Application only"
echo "3. 📱 Start Mobile Application only"
echo "4. 🚀 Start ALL services"
echo "5. 📋 Check service status"
echo "6. ❌ Exit"
echo ""

read -p "Enter your choice (1-6): " choice

case $choice in
    1)
        start_backend
        ;;
    2)
        start_web
        ;;
    3)
        start_mobile
        ;;
    4)
        start_all
        ;;
    5)
        echo "📋 Service Status:"
        echo "=================="
        if check_port 8000; then
            echo "✅ Backend API: Running on port 8000"
        else
            echo "❌ Backend API: Not running"
        fi
        
        if check_port 3000; then
            echo "✅ Web App: Running on port 3000"
        else
            echo "❌ Web App: Not running"
        fi
        
        echo "📱 Mobile App: Check simulator/emulator"
        ;;
    6)
        echo "👋 Goodbye!"
        exit 0
        ;;
    *)
        echo "❌ Invalid choice. Please run the script again."
        exit 1
        ;;
esac
