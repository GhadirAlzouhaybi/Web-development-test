require("dotenv").config();
const express = require('express')
const app = express()
const cors = require("cors");
app.use(cors());
const db = require('./DB/db');
const routes = require("./Route/api");
const requestHandler=require("./Middleware/requestLogger");
app.use(requestHandler);
const errorHandler=require("./Middleware/errorHandler");
const healthRoute=require("./Route/health");
app.use("/", healthRoute);
const PORT = process.env.PORT || 3001;
app.use(express.json());
app.use("/api",routes);
app.use(errorHandler);
db();

app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`);
});

module.exports=app;