const mongodb = require('mongoose');
require('dotenv').config();

async function connectDB(){
   await mongodb.connect(process.env.MongoDB_URL);
   console.log("MongoDB connected");
}

module.exports=connectDB;