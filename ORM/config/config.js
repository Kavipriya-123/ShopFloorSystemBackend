require("dotenv").config();
module.exports = {
  development: {
    username: process.env.DB_username,
    password: process.env.DB_password,
    database: process.env.DB_database,
    host: process.env.DB_host,
    dialect: "mysql",
     timezone: "+05:30",   // ✅ Force Sequelize to write dates in IST
     dialectOptions: {
      useUTC: false,      // ✅ Prevent Sequelize from converting to UTC
      dateStrings: true,  // ✅ Return dates as strings in the same timezone
      typeCast: true
    },
  },
  test: {
    username: process.env.DB_username,
    password: process.env.DB_password,
    database: process.env.DB_database,
    host: process.env.DB_host,
    dialect: "mysql",
     timezone: "+05:30",   // ✅ Force Sequelize to write dates in IST
     dialectOptions: {
      useUTC: false,      // ✅ Prevent Sequelize from converting to UTC
      dateStrings: true,  // ✅ Return dates as strings in the same timezone
      typeCast: true
    },
  },
  production: {
    username: process.env.DB_username,
    password: process.env.DB_password,
    database: process.env.DB_database,
    host: process.env.DB_host,
    dialect: "mysql",
     timezone: "+05:30",   // ✅ Force Sequelize to write dates in IST
      dialectOptions: {
      useUTC: false,      // ✅ Prevent Sequelize from converting to UTC
      dateStrings: true,  // ✅ Return dates as strings in the same timezone
      typeCast: true
    },
  },
};
