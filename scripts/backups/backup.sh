#!/bin/bash
# ============================================================
# TekAgility Platform — MongoDB Backup Script
# Add to crontab: 0 2 * * * /opt/tekagility/scripts/backup.sh
# ============================================================

set -e

TIMESTAMP=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/opt/backups/tekagility"
BACKUP_FILE="${BACKUP_DIR}/mongodb_${TIMESTAMP}.gz"
RETENTION_DAYS=30

mkdir -p "$BACKUP_DIR"

echo "📦 Starting MongoDB backup — ${TIMESTAMP}"

# Dump MongoDB
docker-compose exec -T mongodb mongodump \
  --username "${MONGO_USER:-tekadmin}" \
  --password "${MONGO_PASS:-tekpassword2024}" \
  --authenticationDatabase admin \
  --db tekagility \
  --archive \
  --gzip > "$BACKUP_FILE"

echo "✅ Backup saved: ${BACKUP_FILE} ($(du -h "$BACKUP_FILE" | cut -f1))"

# Upload to S3 if configured
if [ -n "$AWS_S3_BUCKET" ]; then
  aws s3 cp "$BACKUP_FILE" "s3://${AWS_S3_BUCKET}/backups/mongodb_${TIMESTAMP}.gz"
  echo "☁️  Uploaded to S3: s3://${AWS_S3_BUCKET}/backups/"
fi

# Remove old backups
find "$BACKUP_DIR" -name "mongodb_*.gz" -mtime "+${RETENTION_DAYS}" -delete
echo "🗑️  Removed backups older than ${RETENTION_DAYS} days"

echo "✅ Backup complete"
