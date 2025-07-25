const express = require("express");
const cors = require("cors");
const app = express();
const db = require("./ORM/models/index");

app.use(cors());

app.get("/", (req, res) => {
  res.json({
    message: "Backend for SFCS Jigani",
    status: "Running",
    timestamp: new Date().toISOString(),
  });
});

db.sequelize.sync().then(() => {
  app.listen(8090, () => {
    console.log("✅ Server listening on port 8090");
    console.log("✅ Database synced successfully");
  });
});
