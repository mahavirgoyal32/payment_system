import {sequelize} from "./database.js";
import Account from "../db/models/account.js";
import Transaction from "../db/models/transaction.js";

(async () => {
  try {
    await sequelize.sync({ alter: true }); // ⚠️ dev only
    console.log("📦 Database synced");
  } catch (err) {
    console.log("❌ Sync failed:", err);
   
    process.exit(1);
  }
})();
