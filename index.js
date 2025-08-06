const express = require("express");
const cors = require("cors");
const app = express();
const db = require("./ORM/models/index");
const departmentRouter = require("./Routes/DepartmentRouter");
const authRouter = require("./Routes/AuthRouter");
const customerRouter = require("./Routes/CustomerRouter");
const enquiryRouter = require("./Routes/EnquiryRouter");
const assemblyBOMRouter = require("./Routes/AssemblyBOMRouter");
// const employeeRouter = require("./Routes/EmployeeRouter");

const roleRouter = require("./Routes/RoleRouter");
const employeeRouter = require("./Routes/EmployeeRouter");
const productRouter = require("./Routes/ProductRouter");

// const workOrderRoutes = require("./Routes/WorkOrderRoutes");

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// app.use("/api/workorders", workOrderRoutes);

//Add all the initial routes here
/*------------------Server Health Check------------- */
app.get("/", (req, res) => {
  res.json({
    message: "Backend for SFCS Jigani",
    status: "Running",
    timestamp: new Date().toISOString(),
  });
});
/*----------------------Authentication API-------------------- */
app.use("/auth", authRouter);
/*----------------------Department API-------------------- */
app.use("/department", departmentRouter);
app.use("/customers", customerRouter);
/*----------------------Enquiry API------------------------ */
app.use("/enquiries", enquiryRouter);

/*----------------------Role API------------------------ */
app.use("/role", roleRouter);
/*----------------------Employee API------------------------ */
app.use("/employee", employeeRouter);
app.use("/assemblyboms", assemblyBOMRouter);
app.use("/products", productRouter);

//Sequelize synchronization
db.sequelize
  .sync()
  .then(() => {
    app.listen(8090, () => {
      console.log("✅ Server listening on port 8090");
      console.log("✅ Database synced successfully");
    });
  })
  .catch(() => {
    console.log("❌ Error syncing sequelize with database");
  });
