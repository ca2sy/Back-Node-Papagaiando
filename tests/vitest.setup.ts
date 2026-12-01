// Carregado antes de qualquer teste: garante as env vars que os módulos
// (ex.: utils/jwt.ts) exigem já no import, mesmo sem banco de dados real.
process.env.JWT_SECRET ??= "test-secret";
process.env.JWT_EXPIRATION ??= "3600";
process.env.DATABASE_URL ??=
  "postgresql://postgres:postgres@localhost:5432/papagaiando_test";
