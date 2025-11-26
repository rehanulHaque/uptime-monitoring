import { Worker } from "bullmq";
import prisma from "../utils/prisma.js";
import { checkWebsite } from "../utils/monitor.js";

const worker = new Worker(
  "website-monitoring",
  async (job) => {
    if (job.name === "monitor-all-websites") {
      console.log("🔄 Running automatic website check job...");

      const websites = await prisma.website.findMany();
      for (const site of websites) {
        await checkWebsite(site);
      }

      console.log("✔ Automatic check finished");
      return;
    }
    if (job.name === "cleanup-status-logs") {
      console.log("🧼 Running weekly cleanup job...");

      const thirtyDaysAgo = new Date(Date.now() - 30 * 86400 * 1000);

      const deleted = await prisma.statusLog.deleteMany({
        where: {
          checkedAt: { lt: thirtyDaysAgo }
        }
      });

      console.log(`🗑️ Deleted ${deleted.count} old logs (older than 30 days).`);
      return;
    }
  },
  {
    concurrency: 100,
    connection: {
      host: process.env.VALKEY_HOST || "valkey",
      port: Number(process.env.VALKEY_PORT) || 6379
    }
  }
);

worker.on("completed", (job) => {
  console.log("Job completed:", job.id);
});

worker.on("failed", (job, err) => {
  console.log("Job failed:", job?.id, err);
});
