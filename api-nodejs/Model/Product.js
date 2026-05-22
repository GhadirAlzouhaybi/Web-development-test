const mongodb = require('mongoose');
const { timeStamp } = require('node:console');

const ProductSchema = new mongodb.Schema({
    name:{type:String, required:true},
    status:{type:String, enum:["draft","published","archived"],default:"draft"},
    price:{type:Number , required:true},
   },{timestamps:true});


const Product = mongodb.model("Product",ProductSchema);
module.exports=Product;

