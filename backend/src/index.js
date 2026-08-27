const dotenv = require('dotenv');
dotenv.config()

const express = require('express');
const app = express();

const cors =require('cors');

const connectDb  = require('./connection/db.connect');

const PORT = process.env.PORT || 3000;
connectDb();

app.use(express.json());
app.use(cors());

app.use("/api/admin", require("./router/admin.route"));
app.use("/api/employees", require("./router/employee.route"));
app.use("/api/team", require("./router/employee.route")); 

app.listen(PORT, ()=>{
    console.log(`server is running on port:${PORT}`);
})

