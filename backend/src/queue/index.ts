import { Queue } from "bullmq";

export const queue = new Queue("website-monitoring", {
  connection: {
    host: "localhost",
    port: 6379
  }
});
