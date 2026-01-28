# Run Schema Push using DIRECT_URL (Standard for migrations)
echo "Pushing DB schema..."
npx dotenv -e .env -- npx prisma db push

# Generate Client (Runtime uses DATABASE_URL)
echo "Generating Client..."
npx dotenv -e .env -- npx prisma generate

# Run Data Migration
echo "Migrating Data..."
npx tsx scripts/migrate-to-db.ts
