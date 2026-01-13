
import { sequelize } from "./database.js";

 const initialiseConfig = async () => {

    try {
        await sequelize.authenticate();
        console.log("Database connected successfully.");
    } catch (error) {
        console.log("Unable to connect to the database:", error);
    }
  
}

export default initialiseConfig;