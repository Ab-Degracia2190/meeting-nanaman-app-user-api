#!/bin/bash

echo "Building user-api for Lambda deployment..."

# Clean up previous builds
rm -rf .lambda-build
mkdir -p .lambda-build

echo "Copying necessary files..."

# Copy package.json and lock files
cp package.json package-lock.json .lambda-build/

# Copy dist folder
cp -r dist .lambda-build/

# Copy node_modules (include all production dependencies)
mkdir -p .lambda-build/node_modules

# Copy all dependencies but exclude only dev-specific files
rsync -av --progress \
  node_modules/ .lambda-build/node_modules/ \
  --exclude '*.md' \
  --exclude 'LICENSE' \
  --exclude '.github' \
  --exclude 'bin' \
  --exclude 'man' \
  --exclude '.nycrc' \
  --exclude '.editorconfig' \
  --exclude '.npmignore'

echo "Creating deployment package..."

# Create zip file
cd .lambda-build
zip -r ../user-api-lambda-deployment.zip .
cd ..

echo "✓ Deployment package created: user-api-lambda-deployment.zip"
echo ""
echo "Upload this file to AWS Lambda:"
echo "1. Go to Lambda console"
echo "2. Select 'meeting-nanaman-app-user-api'"
echo "3. Upload from .zip file"
echo "4. Upload user-api-lambda-deployment.zip"
echo ""
echo "Then configure:"
echo "- Runtime: Node.js 24.x"
echo "- Handler: dist/index.handler"
echo "- Environment variables: Copy from .env file"
echo "- Timeout: 30 seconds or more"
echo "- Memory: 512MB or more"
