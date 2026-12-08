const db = require("../models");

const connectDatabase = async () => {
  await db.sequelize.authenticate();
  await db.sequelize.sync();
  console.log("Database connected and synced.");
};

module.exports = connectDatabase;
