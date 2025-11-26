import { Queue } from "bullmq";

export const queue = new Queue("website-monitoring", {
  connection: {
    host: process.env.VALKEY_HOST || "valkey",
    port: Number(process.env.VALKEY_PORT) || 6379
  }
});
