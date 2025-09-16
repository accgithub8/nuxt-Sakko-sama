const express = require("express");
const errorHandler = require("./middleware/errorHandler");
const connectDb = require("./config/dbConnection");
const dotenv = require("dotenv").config();

connectDb();
// const cors = require('cors');
const app = express();
// app.use(express.json());
// app.use(cors());
// app.get("/api/contacts", (req, res) => {
//     // res.send("Get all contacts");
//     // res.json({message: "Get all contacts" });
//     res.status(200).json({message: "Get all contacts" });
// });
// app.use("/api/contacts", require("./routes/contactRoutes"));
// app.use(errorHandler);

const port = process.env.PORT || 5000;
app.listen(port, () => {
    console.log(`Sever running on port ${port}`);
});

// const express = require("express");
// const errorHandler = require("./middleware/errorHandler");
// const connectDb = require("./config/dbConnection");
// const dotenv = require("dotenv").config();

// connectDb();
// const cors = require('cors');
// const app = express();
// app.use(express.json());
// app.use(cors());
// // app.get("/api/contacts", (req, res) => {
// //     // res.send("Get all contacts");
// //     // res.json({message: "Get all contacts" });
// //     res.status(200).json({message: "Get all contacts" });
// // });
// app.use("/api/contacts", require("./routes/contactRoutes"));
// app.use(errorHandler);

// const port = process.env.PORT || 5000;
// app.listen(port, () => {
//     console.log(`Sever running on port ${port}`);
// });