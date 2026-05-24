#!/bin/bash

echo "🚀 Setting up E-Commerce Application"

# Setup Backend
echo "📦 Installing Backend Dependencies..."
cd backend
npm install

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    cp .env.example .env
    echo "✅ Created .env file"
fi

cd ..

# Setup Frontend
echo "📦 Installing Frontend Dependencies..."
cd frontend
npm install

cd ..

echo "✅ Setup Complete!"
echo ""
echo "To start the application:"
echo "1. Backend: cd backend && npm run dev"
echo "2. Frontend: cd frontend && npm start"
echo ""
echo "Make sure MongoDB is running before starting the backend!"
