#!/usr/bin/env bash
set -e

# Root files
cat > .gitignore << 'EOF'
node_modules/
dist/
.env
*.log
.DS_Store
EOF

# Backend
mkdir -p backend/src/data
cd backend

cat > package.json << 'EOF'
{
  "name": "bangalore-pincode-backend",
  "version": "1.0.0",
  "type": "module",
  "scripts": { "start": "node src/index.js", "dev": "nodemon src/index.js" },
  "dependencies": { "cors": "^2.8.5", "dotenv": "^16.4.5", "express": "^4.19.2" },
  "devDependencies": { "nodemon": "^3.1.4" }
}
EOF

cat > .env.example << 'EOF'
PORT=3001
FRONTEND_URL=http://localhost:5173
EOF

cp .env.example .env

# (Paste backend/src/index.js and backend/src/data/pincodes.json here)

npm install
cd ..

# Frontend
mkdir -p frontend/src/{components,hooks,data}

# (Paste all frontend files here)

cd frontend && npm install && cd ..

echo "✅ Done! Run: cd backend && npm run dev  |  cd frontend && npm run dev"