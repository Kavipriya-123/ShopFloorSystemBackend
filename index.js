const express = require("express");
const cors = require("cors");
const app = express();
const db = require("./ORM/models/index");
const workOrderRoutes = require("./Routes/WorkOrderRoutes");

app.use(cors());
app.use(express.json());

app.use("/api/workorders", workOrderRoutes);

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
