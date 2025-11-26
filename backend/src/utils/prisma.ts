// prismaClient.js
import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as any// for hot reload safety (esp. in dev)

const prisma = globalForPrisma.prisma || new PrismaClient({
  log: ['query', 'info', 'warn', 'error'], // optional for debugging
})

// In dev environments (like Next.js, Express + Nodemon), reuse same client
if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma

export default prisma