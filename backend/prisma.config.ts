import 'dotenv/config';
import { defineConfig } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    // generate는 DB 없이 동작해야 하므로 env() 대신 process.env 사용
    url: process.env.DATABASE_URL ?? '',
  },
});
