#!/bin/bash
# ============================================================
# TekAgility Platform — Production Deployment Script
# Usage: ./scripts/deployment/deploy.sh [environment]
# ============================================================

set -e

ENVIRONMENT=${1:-production}
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
LOG_FILE="logs/deploy_${TIMESTAMP}.log"

echo "🚀 TekAgility Deployment — ${ENVIRONMENT} — ${TIMESTAMP}"
echo "============================================================"

# Load environment variables
if [ -f ".env.${ENVIRONMENT}" ]; then
  export $(cat ".env.${ENVIRONMENT}" | grep -v '^#' | xargs)
  echo "✅ Loaded .env.${ENVIRONMENT}"
else
  echo "⚠️  No .env.${ENVIRONMENT} found, using .env"
  export $(cat ".env" | grep -v '^#' | xargs)
fi

# Pull latest code
echo "📥 Pulling latest code..."
git pull origin main

# Build and restart containers
echo "🐳 Building Docker containers..."
docker-compose build --no-cache

echo "🔄 Restarting services..."
docker-compose down
docker-compose up -d

# Wait for health check
echo "⏳ Waiting for services to be healthy..."
sleep 15

# Check health
HEALTH=$(curl -s -o /dev/null -w "%{http_code}" http://localhost/health || echo "000")
if [ "$HEALTH" = "200" ]; then
  echo "✅ Health check passed (HTTP $HEALTH)"
else
  echo "❌ Health check failed (HTTP $HEALTH)"
  docker-compose logs --tail=50
  exit 1
fi

# Run database seeder (only on first deploy)
if [ "$RUN_SEEDER" = "true" ]; then
  echo "🌱 Running database seeder..."
  docker-compose exec backend node src/config/database/seeder.js
fi

# Cleanup old images
echo "🧹 Cleaning up old Docker images..."
docker image prune -f

echo ""
echo "============================================================"
echo "✅ Deployment complete — ${TIMESTAMP}"
echo "🌐 Website: https://tekagility.com"
echo "🔐 Admin:   https://tekagility.com/admin"
echo "🔧 API:     https://tekagility.com/api"
echo "============================================================"
