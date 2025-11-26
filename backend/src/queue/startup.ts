import { queue } from "./index.js";

(async () => {
  await queue.add(
    "monitor-all-websites",
    {},
    {
      repeat: {
        every: 6 * 1 * 60 * 1000, // 5 minutes in ms
      }
    }
  );

  console.log("⏱️ Website monitoring cron scheduled every 5 minutes");
})();
