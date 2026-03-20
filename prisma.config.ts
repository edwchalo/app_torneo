import { defineConfig } from "prisma/config";

// Prisma v7: la URL de conexión se mueve desde `schema.prisma` a este archivo.
export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    url: "file:./dev.db",
  },
});

