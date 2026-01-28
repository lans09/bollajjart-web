npx dotenv -e .env -- npx prisma db push --schema=prisma/schema.prisma
npx dotenv -e .env -- npx prisma generate --schema=prisma/schema.prisma
