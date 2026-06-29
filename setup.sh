#!/bin/bash
# Setup script to initialize the SPA project

set -e

echo "🚀 Setting up SPA Baseplate..."
echo ""

# Install root dependencies
echo "📦 Installing root dependencies..."
npm install

# Install server dependencies
echo "📦 Installing server dependencies..."
cd server
npm install
cd ..

# Install client dependencies
echo "📦 Installing client dependencies..."
cd client
npm install
cd ..

# Create .env if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cp .env.example .env
    echo "   ✓ .env created (edit as needed)"
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "📖 Next steps:"
echo "   1. Edit .env file with your configuration"
echo "   2. Run: npm run dev"
echo "   3. Open: http://localhost:5173"
echo ""
echo "📚 For more info, see README.md"
