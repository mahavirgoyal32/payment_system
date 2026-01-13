import { Sequelize } from "sequelize";

export const sequelize = new Sequelize(
  "payment_db",        // DB name
  "mahavir",           // username
  "",           // password
  {
    host: "localhost",
    dialect: "postgres",
    logging: false,     // set true for SQL logs
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  }
);


