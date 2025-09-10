const express = require("express");
const cors = require("cors");
const app = express();
const db = require("./ORM/models/index");
const departmentRouter = require("./Routes/DepartmentRouter");
const authRouter = require("./Routes/AuthRouter");
const customerRouter = require("./Routes/CustomerRouter");
const enquiryRouter = require("./Routes/EnquiryRouter");
const quotationRouter = require("./Routes/QuotationRouter");
const itemRouter = require("./Routes/ItemRouter");


const workOrderRouter = require("./Routes/WorkOrderRouter");


const assemblyBOMRouter = require("./Routes/AssemblyBOMRouter");
const mbomRouter = require("./Routes/MbomRoutes");

const roleRouter = require("./Routes/RoleRouter");
const employeeRouter = require("./Routes/EmployeeRouter");
const productRouter = require("./Routes/ProductRouter");
const supplierRouter = require("./Routes/SupplierRouter");
const purchaseRequestRouter = require("./Routes/PurchaseRequestRouter");
const purchaseOrderRouter = require("./Routes/PurchaseOrderRouter");
const purchaseOrderFromCustomerRouter = require("./Routes/PurchaseOrderFromCustomerRouter");
const taxRouter = require("./Routes/TaxRouter");
const processValues = require("./ORM/Data/Process");

const WorkOrderFromCustomerRouter = require("./Routes/WorkOrderFromCustomerRouter");

const ProcessRouter = require("./Routes/ProcessRouter");
const GrnRouter = require("./Routes/GrnRouter");

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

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
/*----------------------Quotation API------------------------ */
app.use("/quotations", quotationRouter);
/*----------------------Item API------------------------ */
app.use("/items", itemRouter);

app.use("/workorders", workOrderRouter);

/*----------------------Role API------------------------ */
app.use("/role", roleRouter);
/*----------------------Employee API------------------------ */
app.use("/employee", employeeRouter);
app.use("/assemblyboms", assemblyBOMRouter);
app.use("/api/mbom", mbomRouter);
app.use("/products", productRouter);

app.use("/supplier", supplierRouter);
app.use("/purchaserequests", purchaseRequestRouter);

app.use("/purchaseorders", purchaseOrderRouter);

app.use("/purchaseordersfromcustomer", purchaseOrderFromCustomerRouter);
/*----------------------Tax API------------------------ */
app.use("/tax", taxRouter);

app.use("/workordersfromcustomer", WorkOrderFromCustomerRouter);

app.use("/processes", ProcessRouter);

app.use("/grn", GrnRouter);



//Sequelize synchronization
db.sequelize
  .sync()
  .then(async () => {
    app.listen(8090, () => {
      console.log("✅ Server listening on port 8090");
      console.log("✅ Database synced successfully");
    });
    try {
      await processValues();
      console.log("✅ Process values inserted (if needed)");
    } catch (e) {
      console.log("❌ Error inserting process values:", e.message);
    }
  })
  .catch((e) => {
    console.log("❌ Error : ", e.message);
  });