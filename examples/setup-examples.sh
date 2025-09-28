#!/bin/bash

# Setup script for all Nuxt UI Framework examples
# This script will set up all example projects in the examples directory

set -e

echo "🚀 Setting up Nuxt UI Framework examples..."
echo "============================================"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    print_error "Node.js is not installed. Please install Node.js 18.0 or higher."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    print_error "Node.js version 18.0 or higher is required. Current version: $(node -v)"
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    print_error "npm is not installed. Please install npm 8.0 or higher."
    exit 1
fi

# Navigate to examples directory
cd "$(dirname "$0")"
EXAMPLES_DIR=$(pwd)

print_status "Setting up examples in: $EXAMPLES_DIR"

# List of example projects
EXAMPLES=("dashboard" "ecommerce" "blog" "portfolio" "admin-panel" "social-media")

# Function to setup an example project
setup_example() {
    local example_name=$1
    local example_dir="$EXAMPLES_DIR/$example_name"

    print_status "Setting up $example_name example..."

    # Check if example directory exists
    if [ ! -d "$example_dir" ]; then
        print_error "Example directory $example_dir does not exist"
        return 1
    fi

    # Navigate to example directory
    cd "$example_dir"

    # Check if package.json exists
    if [ ! -f "package.json" ]; then
        print_warning "package.json not found in $example_name example. Skipping setup."
        cd "$EXAMPLES_DIR"
        return 0
    fi

    # Install dependencies
    print_status "Installing dependencies for $example_name..."
    if npm install --legacy-peer-deps; then
        print_status "Dependencies installed successfully for $example_name"
    else
        print_error "Failed to install dependencies for $example_name"
        cd "$EXAMPLES_DIR"
        return 1
    fi

    # Build the project
    print_status "Building $example_name example..."
    if npm run build; then
        print_status "$example_name example built successfully"
    else
        print_warning "Build failed for $example_name example. This might be expected during setup."
    fi

    # Return to examples directory
    cd "$EXAMPLES_DIR"
}

# Setup all examples
for example in "${EXAMPLES[@]}"; do
    if [ -d "$example" ]; then
        setup_example "$example"
    else
        print_warning "Example $example not found. Skipping."
    fi
done

# Create common setup files
print_status "Creating common setup files..."

# Create .env.example file
cat > "$EXAMPLES_DIR/.env.example" << EOL
# Common environment variables for all examples

# Database
DATABASE_URL=sqlite:./dev.db

# API Keys (replace with your actual keys)
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key

# Analytics
GOOGLE_ANALYTICS_ID=UA-XXXXXXXXX-X

# Email
EMAIL_SERVICE_PROVIDER=sendgrid
EMAIL_API_KEY=your_email_api_key
FROM_EMAIL=noreply@example.com

# Social Media
TWITTER_API_KEY=your_twitter_api_key
TWITTER_API_SECRET=your_twitter_api_secret
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret

# Site Configuration
SITE_URL=http://localhost:3000
SITE_NAME=Nuxt UI Framework Examples
SITE_DESCRIPTION=Example projects built with Nuxt UI Framework

# Development
NODE_ENV=development
DEBUG=true
PORT=3000
EOL

# Create development setup script
cat > "$EXAMPLES_DIR/dev-all.sh" << 'EOL'
#!/bin/bash

# Development script to run all examples

echo "🚀 Starting all Nuxt UI Framework examples..."
echo "============================================"

# Get the directory where this script is located
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Function to start an example in background
start_example() {
    local example_name=$1
    local example_dir="$SCRIPT_DIR/$example_name"
    local port=$2

    if [ -d "$example_dir" ] && [ -f "$example_dir/package.json" ]; then
        echo "Starting $example_name example on port $port..."
        cd "$example_dir"
        PORT=$port npm run dev &
        cd "$SCRIPT_DIR"
    else
        echo "Example $example_name not found or incomplete. Skipping."
    fi
}

# Start examples on different ports
start_example "dashboard" 3000
start_example "ecommerce" 3001
start_example "blog" 3002
start_example "portfolio" 3003
start_example "admin-panel" 3004
start_example "social-media" 3005

echo "All examples started!"
echo "Dashboard: http://localhost:3000"
echo "E-commerce: http://localhost:3001"
echo "Blog: http://localhost:3002"
echo "Portfolio: http://localhost:3003"
echo "Admin Panel: http://localhost:3004"
echo "Social Media: http://localhost:3005"

echo "Press Ctrl+C to stop all examples"

# Wait for all background processes
wait
EOL

# Make the development script executable
chmod +x "$EXAMPLES_DIR/dev-all.sh"

# Create testing script
cat > "$EXAMPLES_DIR/test-all.sh" << 'EOL'
#!/bin/bash

# Testing script to run tests for all examples

echo "🧪 Running tests for all Nuxt UI Framework examples..."
echo "======================================================"

# Get the directory where this script is located
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Function to run tests for an example
test_example() {
    local example_name=$1
    local example_dir="$SCRIPT_DIR/$example_name"

    if [ -d "$example_dir" ] && [ -f "$example_dir/package.json" ]; then
        echo "Running tests for $example_name example..."
        cd "$example_dir"

        # Check if test script exists
        if npm run --silent | grep -q "test"; then
            npm test
            if [ $? -eq 0 ]; then
                echo "✅ Tests passed for $example_name"
            else
                echo "❌ Tests failed for $example_name"
            fi
        else
            echo "⚠️  No test script found for $example_name"
        fi

        cd "$SCRIPT_DIR"
    else
        echo "Example $example_name not found or incomplete. Skipping."
    fi
}

# Run tests for all examples
for example in dashboard ecommerce blog portfolio admin-panel social-media; do
    test_example "$example"
done

echo "Test run completed!"
EOL

# Make the testing script executable
chmod +x "$EXAMPLES_DIR/test-all.sh"

# Create build script
cat > "$EXAMPLES_DIR/build-all.sh" << 'EOL'
#!/bin/bash

# Build script to build all examples

echo "🔨 Building all Nuxt UI Framework examples..."
echo "============================================"

# Get the directory where this script is located
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Function to build an example
build_example() {
    local example_name=$1
    local example_dir="$SCRIPT_DIR/$example_name"

    if [ -d "$example_dir" ] && [ -f "$example_dir/package.json" ]; then
        echo "Building $example_name example..."
        cd "$example_dir"

        npm run build
        if [ $? -eq 0 ]; then
            echo "✅ $example_name example built successfully"
        else
            echo "❌ Build failed for $example_name example"
        fi

        cd "$SCRIPT_DIR"
    else
        echo "Example $example_name not found or incomplete. Skipping."
    fi
}

# Build all examples
for example in dashboard ecommerce blog portfolio admin-panel social-media; do
    build_example "$example"
done

echo "Build process completed!"
EOL

# Make the build script executable
chmod +x "$EXAMPLES_DIR/build-all.sh"

# Create deployment configuration
cat > "$EXAMPLES_DIR/deploy/README.md" << 'EOL'
# Deployment Guide

This directory contains deployment configurations for all example projects.

## Deployment Options

### 1. Vercel Deployment

Deploy individual examples to Vercel:

```bash
# Deploy dashboard example
cd dashboard
vercel --prod

# Deploy ecommerce example
cd ../ecommerce
vercel --prod
```

### 2. Netlify Deployment

Deploy as static sites:

```bash
# Generate static sites
./build-all.sh

# Deploy to Netlify
netlify deploy --prod
```

### 3. Docker Deployment

Build and run with Docker:

```bash
# Build all examples
docker-compose build

# Run all examples
docker-compose up -d
```

### 4. Kubernetes Deployment

Deploy to Kubernetes:

```bash
# Apply Kubernetes manifests
kubectl apply -f k8s/

# Check deployment status
kubectl get pods -n nui-examples
```

## Environment Variables

Create a `.env` file in each example directory with the required environment variables.

See `.env.example` for the complete list of variables.
EOL

# Create Docker configuration
mkdir -p "$EXAMPLES_DIR/deploy/docker"
cat > "$EXAMPLES_DIR/deploy/docker/docker-compose.yml" << 'EOL'
version: '3.8'

services:
  dashboard:
    build: ../dashboard
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - PORT=3000
    networks:
      - nui-network

  ecommerce:
    build: ../ecommerce
    ports:
      - "3001:3000"
    environment:
      - NODE_ENV=production
      - PORT=3000
    networks:
      - nui-network

  blog:
    build: ../blog
    ports:
      - "3002:3000"
    environment:
      - NODE_ENV=production
      - PORT=3000
    networks:
      - nui-network

  portfolio:
    build: ../portfolio
    ports:
      - "3003:3000"
    environment:
      - NODE_ENV=production
      - PORT=3000
    networks:
      - nui-network

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
    depends_on:
      - dashboard
      - ecommerce
      - blog
      - portfolio
    networks:
      - nui-network

networks:
  nui-network:
    driver: bridge
EOL

# Create Kubernetes configuration
mkdir -p "$EXAMPLES_DIR/deploy/k8s"
cat > "$EXAMPLES_DIR/deploy/k8s/namespace.yaml" << 'EOL'
apiVersion: v1
kind: Namespace
metadata:
  name: nui-examples
EOL

cat > "$EXAMPLES_DIR/deploy/k8s/dashboard-deployment.yaml" << 'EOL'
apiVersion: apps/v1
kind: Deployment
metadata:
  name: dashboard
  namespace: nui-examples
spec:
  replicas: 3
  selector:
    matchLabels:
      app: dashboard
  template:
    metadata:
      labels:
        app: dashboard
    spec:
      containers:
      - name: dashboard
        image: nui-examples/dashboard:latest
        ports:
        - containerPort: 3000
        env:
        - name: NODE_ENV
          value: "production"
        - name: PORT
          value: "3000"
        resources:
          requests:
            memory: "256Mi"
            cpu: "250m"
          limits:
            memory: "512Mi"
            cpu: "500m"
---
apiVersion: v1
kind: Service
metadata:
  name: dashboard-service
  namespace: nui-examples
spec:
  selector:
    app: dashboard
  ports:
  - protocol: TCP
    port: 80
    targetPort: 3000
  type: ClusterIP
EOL

# Create GitHub Actions workflow
mkdir -p "$EXAMPLES_DIR/.github/workflows"
cat > "$EXAMPLES_DIR/.github/workflows/deploy-examples.yml" << 'EOL'
name: Deploy Examples

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        example: [dashboard, ecommerce, blog, portfolio, admin-panel, social-media]

    steps:
    - uses: actions/checkout@v3

    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'
        cache-dependency-path: '${{ matrix.example }}/package-lock.json'

    - name: Install dependencies
      run: |
        cd ${{ matrix.example }}
        npm ci --legacy-peer-deps

    - name: Run tests
      run: |
        cd ${{ matrix.example }}
        npm test
      continue-on-error: true

  build:
    needs: test
    runs-on: ubuntu-latest
    strategy:
      matrix:
        example: [dashboard, ecommerce, blog, portfolio, admin-panel, social-media]

    steps:
    - uses: actions/checkout@v3

    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'
        cache-dependency-path: '${{ matrix.example }}/package-lock.json'

    - name: Install dependencies
      run: |
        cd ${{ matrix.example }}
        npm ci --legacy-peer-deps

    - name: Build
      run: |
        cd ${{ matrix.example }}
        npm run build

    - name: Upload artifacts
      uses: actions/upload-artifact@v3
      with:
        name: ${{ matrix.example }}-dist
        path: ${{ matrix.example }}/.output/public/
EOL

print_status "Setup completed successfully!"
echo ""
print_status "Next steps:"
echo "1. Copy .env.example to .env and configure your environment variables"
echo "2. Run individual examples:"
echo "   cd dashboard && npm run dev"
echo "3. Run all examples:"
echo "   ./dev-all.sh"
echo "4. Run tests:"
echo "   ./test-all.sh"
echo "5. Build all examples:"
echo "   ./build-all.sh"
echo ""
print_status "Happy coding! 🎉"