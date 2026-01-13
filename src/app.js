import express from "express";
import initialiseConfig from "./config/initialise.js";

const app = express();

async function main() {
  try {
    // ✅ Correct middleware
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));

    await initialiseConfig();

    // ❌ REMOVE this in prod (use migrations)
    await import("./config/sync.js");

    // ✅ Correct router import
    const { router } = await import("./routes/index.js");

    // ✅ Mount router ONCE
    app.use("/payment", router);

    app.listen(3000, () => {
      console.log("🚀 Server running on port 3000");
    });
  } catch (error) {
    console.error("❌ Error in starting application", error);
    process.exit(1);
  }
}

main();
