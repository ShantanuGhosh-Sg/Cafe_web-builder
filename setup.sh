#!/bin/bash

# ☕ CafeWeb Builder — First-time Setup Script
# Run this once after cloning: bash setup.sh

set -e

GREEN='\033[0;32m'
AMBER='\033[0;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo ""
echo "☕ ─────────────────────────────────────────"
echo "   CafeWeb Builder — Setup Script"
echo "───────────────────────────────────────────"
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed.${NC}"
    echo "   Download from: https://nodejs.org (v18 or higher)"
    exit 1
fi

NODE_VER=$(node -v)
echo -e "${GREEN}✅ Node.js found: $NODE_VER${NC}"

# Check npm
if ! command -v npm &> /dev/null; then
    echo -e "${RED}❌ npm is not installed.${NC}"
    exit 1
fi

echo ""
echo -e "${AMBER}📦 Installing root dependencies...${NC}"
npm install

echo ""
echo -e "${AMBER}📦 Installing backend dependencies...${NC}"
cd backend && npm install && cd ..

echo ""
echo -e "${AMBER}📦 Installing frontend dependencies...${NC}"
cd frontend && npm install && cd ..

echo ""
echo -e "${AMBER}📋 Creating .env files from examples...${NC}"

if [ ! -f "backend/.env" ]; then
    cp backend/.env.example backend/.env
    echo -e "${GREEN}✅ Created backend/.env${NC}"
    echo -e "${AMBER}⚠️  Edit backend/.env with your MongoDB URI, JWT secret, and Cloudinary keys!${NC}"
else
    echo "   backend/.env already exists — skipping"
fi

if [ ! -f "frontend/.env" ]; then
    cp frontend/.env.example frontend/.env
    echo -e "${GREEN}✅ Created frontend/.env${NC}"
else
    echo "   frontend/.env already exists — skipping"
fi

echo ""
echo "───────────────────────────────────────────"
echo -e "${GREEN}✅ Setup complete!${NC}"
echo ""
echo "Next steps:"
echo "  1. Edit ${AMBER}backend/.env${NC} with your credentials"
echo "  2. Run ${AMBER}npm run dev${NC} to start both servers"
echo "  3. Open ${AMBER}http://localhost:3000${NC} in your browser"
echo ""
echo "Servers will start at:"
echo "  🔧 Backend  → http://localhost:5000"
echo "  ⚛️  Frontend → http://localhost:3000"
echo "───────────────────────────────────────────"
echo ""
