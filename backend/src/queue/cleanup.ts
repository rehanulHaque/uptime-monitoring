import { queue } from "./index.js";

(async () => {
  await queue.add(
    "cleanup-status-logs",
    {},
    {
      repeat: {
        pattern: "0 0 * * 0" // every Sunday at midnight
      }
    }
  );

  console.log("🧹 Weekly status log cleanup scheduled!");
})();
